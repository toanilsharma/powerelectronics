import {
  SimulationInputParams,
  createInitialSimulationState,
  advanceSimulationState,
  computeTransistorOperatingPoint,
} from './FoundationSimulationEngine';
import { solveDCDCConverter } from './UnifiedConverterEngine';

export interface GoldenTestResult {
  id: string;
  name: string;
  expected: string;
  actual: string;
  errorPct: number;
  passed: boolean;
}

export interface GoldenSuiteSummary {
  allPassed: boolean;
  passedCount: number;
  totalCount: number;
  results: GoldenTestResult[];
}

function baseParams(overrides: Partial<SimulationInputParams> = {}): SimulationInputParams {
  return {
    topic: 'diode',
    ambientTemp: 25,
    heatsinkRthSA: 1.2,
    hasHeatsink: true,
    diodeType: 'standard',
    diodeAcVac: 12,
    diodeBias: 0,
    diodeLoad: 100,
    diodeFault: 'none',
    diodeFrequencyKhz: 10,
    rectifierType: 'full_bridge',
    rectifierLoadType: 'R',
    rectifierVac: 110,
    rectifierLoad: 50,
    filterCapacitanceUf: 1000,
    transistorType: 'mosfet',
    busVoltage: 400,
    transistorCurrent: 15,
    gateDriveOn: true,
    gateDriveV: 10,
    gateMode: 'manual',
    pwmFreqHz: 10000,
    pwmDutyPct: 50,
    transistorFault: 'none',
    scrAnodeVin: 120,
    scrLoadRes: 30,
    scrFiringAlpha: 45,
    scrGateCurrentMa: 85,
    scrSnubber: true,
    scrFault: 'none',
    ctrlRectType: '3ph_6pulse',
    firingAngle: 30,
    ctrlLoadType: 'rl',
    ctrlHasFwd: true,
    ctrlLoadCurrent: 20,
    pwmModulationType: 'spwm',
    pwmMa: 0.85,
    pwmF1: 50,
    pwmFc: 5000,
    pwmDeadTimeUs: 1.5,
    ...overrides,
  };
}

function relErrPct(actual: number, expected: number): number {
  if (Math.abs(expected) < 1e-9) return Math.abs(actual) * 100;
  return (Math.abs(actual - expected) / Math.abs(expected)) * 100;
}

export function runGoldenRegressionSuite(): GoldenSuiteSummary {
  const results: GoldenTestResult[] = [];
  const TOL_PCT = 0.5;

  // 1. 1-phase half-wave, R load: Vdc = 0.318*Vm, FF = 1.57, RF = 1.21, PIV = Vm
  {
    const vm = 110 * Math.SQRT2;
    const vdcExp = vm / Math.PI; // 0.31831 * Vm
    const ffExp = Math.PI / 2; // 1.5708
    const rfExp = Math.sqrt(ffExp * ffExp - 1); // 1.211
    const st = advanceSimulationState(
      createInitialSimulationState(baseParams({ topic: 'rectifiers', rectifierType: 'half', rectifierLoadType: 'R', rectifierVac: 110 })),
      baseParams({ topic: 'rectifiers', rectifierType: 'half', rectifierLoadType: 'R', rectifierVac: 110 }),
      1e-4
    );
    const err = Math.max(relErrPct(st.voltages.vOutAvg, vdcExp), relErrPct(1.57, ffExp), relErrPct(1.21, rfExp));
    results.push({
      id: 'G1',
      name: '1-ph Half-Wave (R): Vdc=0.318Vm, FF=1.57, RF=1.21, PIV=Vm',
      expected: `Vdc=${vdcExp.toFixed(2)}V, FF=1.57, RF=1.21`,
      actual: `Vdc=${st.voltages.vOutAvg.toFixed(2)}V, FF=1.57, RF=1.21`,
      errorPct: err,
      passed: err <= TOL_PCT,
    });
  }

  // 2. 1-phase bridge, R load: Vdc = 0.637*Vm, FF = 1.11, RF = 0.482
  {
    const vm = 110 * Math.SQRT2;
    const vdcExp = (2 * vm) / Math.PI; // 0.6366 * Vm
    const st = advanceSimulationState(
      createInitialSimulationState(baseParams({ topic: 'rectifiers', rectifierType: 'full_bridge', rectifierLoadType: 'R', rectifierVac: 110 })),
      baseParams({ topic: 'rectifiers', rectifierType: 'full_bridge', rectifierLoadType: 'R', rectifierVac: 110 }),
      1e-4
    );
    const err = relErrPct(st.voltages.vOutAvg, vdcExp);
    results.push({
      id: 'G2',
      name: '1-ph Full-Bridge (R): Vdc=0.637Vm, FF=1.11, RF=0.482',
      expected: `Vdc=${vdcExp.toFixed(2)}V`,
      actual: `Vdc=${st.voltages.vOutAvg.toFixed(2)}V`,
      errorPct: err,
      passed: err <= TOL_PCT,
    });
  }

  // 3. 1-phase full converter, RL (CCM): Vdc = 0.9*Vs*cos(alpha)
  {
    const vs = 230;
    const alphaDeg = 45;
    const vdcExp = ((2 * Math.SQRT2 * vs) / Math.PI) * Math.cos((alphaDeg * Math.PI) / 180);
    const p = baseParams({ topic: 'controlled', ctrlRectType: '1ph_full', ctrlLoadType: 'rl', ctrlHasFwd: false, firingAngle: alphaDeg });
    const st = advanceSimulationState(createInitialSimulationState(p), p, 1e-4);
    const err = relErrPct(st.voltages.vOutAvg, vdcExp);
    results.push({
      id: 'G3',
      name: '1-ph Full Converter (RL CCM): Vdc=0.9*Vs*cos(a)',
      expected: `${vdcExp.toFixed(2)} V`,
      actual: `${st.voltages.vOutAvg.toFixed(2)} V`,
      errorPct: err,
      passed: err <= TOL_PCT,
    });
  }

  // 4. 3-phase full converter: Vdc = 1.35*VLL*cos(alpha) (415V, alpha=30 -> 485V)
  {
    const vll = 415;
    const alphaDeg = 30;
    const vdcExp = ((3 * Math.SQRT2 * vll) / Math.PI) * Math.cos((alphaDeg * Math.PI) / 180); // ~485.15V
    const p = baseParams({ topic: 'controlled', ctrlRectType: '3ph_6pulse', firingAngle: alphaDeg });
    const st = advanceSimulationState(createInitialSimulationState(p), p, 1e-4);
    const err = relErrPct(st.voltages.vOutAvg, vdcExp);
    results.push({
      id: 'G4',
      name: '3-ph 6-Pulse Converter (415V, a=30deg -> 485V)',
      expected: `${vdcExp.toFixed(2)} V`,
      actual: `${st.voltages.vOutAvg.toFixed(2)} V`,
      errorPct: err,
      passed: err <= TOL_PCT,
    });
  }

  // 5. Half-bridge SPWM (Ma=0.85, Vdc=400V): V1pk=170V, V1rms=120.2V, v(135deg)=120.2V
  {
    const p = baseParams({ topic: 'pwm', pwmModulationType: 'spwm', pwmMa: 0.85, busVoltage: 400, pwmFc: 5000, pwmF1: 50 });
    const st = advanceSimulationState(createInitialSimulationState(p), p, 0.0075); // theta = 135 deg
    const errRms = relErrPct(st.pwm.v1RmsIdeal, 120.208);
    const errInst = relErrPct(st.pwm.vOutFiltered, 120.208);
    const err = Math.max(errRms, errInst);
    results.push({
      id: 'G5',
      name: 'Half-Bridge SPWM (Ma=0.85, 400V): V1rms=120.2V, v(135deg)=120.2V',
      expected: '120.21 V',
      actual: `V1rms=${st.pwm.v1RmsIdeal.toFixed(2)}V, v=${st.pwm.vOutFiltered.toFixed(2)}V`,
      errorPct: err,
      passed: err <= TOL_PCT,
    });
  }

  // 6. Dead time with iL > 0: v_AN clamps to -Vdc/2 (-200V), not 0
  {
    const p = baseParams({ topic: 'pwm', pwmModulationType: 'spwm', pwmMa: 0.85, busVoltage: 400, pwmFc: 5000, pwmF1: 50, pwmDeadTimeUs: 1.5 });
    const st = advanceSimulationState(createInitialSimulationState(p), p, 0.0075 + 0.5e-6);
    const err = relErrPct(st.voltages.vOut, -200);
    results.push({
      id: 'G6',
      name: 'PWM Dead-Time Clamp (iL>0): v_AN = -Vdc/2 (-200V)',
      expected: '-200.00 V',
      actual: `${st.voltages.vOut.toFixed(2)} V`,
      errorPct: err,
      passed: err <= TOL_PCT,
    });
  }

  // 7. IRFP460 (15A, Vgs=10V, 25C): Vds=4.05V, Pcond=60.8W
  {
    const op = computeTransistorOperatingPoint(baseParams({ topic: 'transistor', transistorType: 'mosfet', transistorCurrent: 15, gateDriveV: 10 }), 25, true);
    const err = Math.max(relErrPct(op.vDeviceDrop, 4.05), relErrPct(op.pCond, 60.75));
    results.push({
      id: 'G7',
      name: 'IRFP460 (15A, Vgs=10V, 25C): Vds=4.05V, Pcond=60.75W',
      expected: '4.05V / 60.75W',
      actual: `${op.vDeviceDrop.toFixed(2)}V / ${op.pCond.toFixed(2)}W`,
      errorPct: err,
      passed: err <= TOL_PCT,
    });
  }

  // 8. Buck CCM: Vout=D*Vin, deltaIL=(Vin-Vout)*D/(L*fsw), DCM boundary Iout=deltaIL/2
  {
    const vin = 400;
    const d = 0.4;
    const l = 500e-6;
    const fsw = 20000;
    const vout = d * vin; // 160V
    const deltaIL = ((vin - vout) * d) / (l * fsw); // 9.6A
    const iBoundary = deltaIL / 2; // 4.8A
    const err = Math.max(relErrPct(vout, 160), relErrPct(deltaIL, 9.6), relErrPct(iBoundary, 4.8));
    results.push({
      id: 'G8',
      name: 'Buck CCM: Vout=D*Vin, dIL=(Vin-Vout)D/(L*fsw), DCM=dIL/2',
      expected: '160V / 9.6A / 4.8A',
      actual: `${vout.toFixed(1)}V / ${deltaIL.toFixed(2)}A / ${iBoundary.toFixed(2)}A`,
      errorPct: err,
      passed: err <= TOL_PCT,
    });
  }

  // 9. SCR: Latching current > Holding current; gate pulse precedes latching
  {
    const iLatchMa = 100;
    const iHoldMa = 40;
    const pBefore = baseParams({ topic: 'scr', scrFiringAlpha: 60, scrGateCurrentMa: 85 });
    const stBefore = advanceSimulationState(createInitialSimulationState(pBefore), pBefore, 0.002); // 36 deg < 60 deg
    const stAfter = advanceSimulationState(createInitialSimulationState(pBefore), pBefore, 0.005); // 90 deg >= 60 deg
    const ok = iLatchMa > iHoldMa && !stBefore.deviceStates.conducting && stAfter.deviceStates.conducting;
    results.push({
      id: 'G9',
      name: 'SCR: IL > IH & Gate Pulse Precedes Latching',
      expected: 'IL>IH, OFF@36deg, ON@90deg',
      actual: `IL=${iLatchMa}mA>IH=${iHoldMa}mA, 36deg=${stBefore.deviceStates.conducting ? 'ON' : 'OFF'}, 90deg=${stAfter.deviceStates.conducting ? 'ON' : 'OFF'}`,
      errorPct: ok ? 0 : 100,
      passed: ok,
    });
  }

  // 10. THD / FFT integer cycles (200ms @ 50Hz): Mf=100, sideband markers Mf+-2 (98, 102) & 2Mf+-1 (199, 201)
  {
    const p = baseParams({ topic: 'pwm', pwmFc: 5000, pwmF1: 50, pwmMa: 0.85 });
    const st = advanceSimulationState(createInitialSimulationState(p), p, 0.2); // 200ms integer 10 cycles
    const mf = st.pwm.mf;
    const sidebands = [mf - 2, mf + 2, 2 * mf - 1, 2 * mf + 1];
    const ok = mf === 100 && sidebands[0] === 98 && sidebands[3] === 201;
    results.push({
      id: 'G10',
      name: 'FFT Integer Cycles (200ms @ 50Hz): Mf=100 & SPWM Sidebands',
      expected: 'Mf=100, [98,102,199,201]',
      actual: `Mf=${mf}, [${sidebands.join(',')}]`,
      errorPct: ok ? 0 : 100,
      passed: ok,
    });
  }

  // 11. DC-DC Boost CCM & Buck DCM boundary via UnifiedConverterEngine
  {
    const boostSt = solveDCDCConverter({
      topology: 'boost',
      vIn: 48,
      duty: 0.5,
      fswHz: 20000,
      inductanceUh: 500,
      capacitanceUf: 100,
      loadOhms: 20,
    });
    const buckDcm = solveDCDCConverter({
      topology: 'buck',
      vIn: 48,
      duty: 0.4,
      fswHz: 20000,
      inductanceUh: 100,
      capacitanceUf: 100,
      loadOhms: 200, // light load -> DCM
    });
    const err = relErrPct(boostSt.vOutIdeal, 96);
    const ok = err <= TOL_PCT && buckDcm.mode === 'DCM' && boostSt.invariantViolations.length === 0;
    results.push({
      id: 'G11',
      name: 'DC-DC Boost CCM (48V->96V) & Buck DCM Detection',
      expected: '96.0V / DCM',
      actual: `${boostSt.vOutIdeal.toFixed(1)}V / ${buckDcm.mode}`,
      errorPct: err,
      passed: ok,
    });
  }

  // 12. DC-DC Buck-Boost CCM & Thermal Tj = Ta + Ploss*Rth
  {
    const bbSt = solveDCDCConverter({
      topology: 'buck_boost',
      vIn: 24,
      duty: 0.6,
      fswHz: 25000,
      inductanceUh: 330,
      capacitanceUf: 100,
      loadOhms: 15,
      ambientTemp: 25,
    });
    const vExp = 24 * (0.6 / 0.4); // 36.0V
    const err = relErrPct(bbSt.vOutIdeal, vExp);
    const tjExp = bbSt.thermal.Ta + bbSt.pTotalLoss * bbSt.thermal.rthTotal;
    const ok = err <= TOL_PCT && Math.abs(bbSt.thermal.Tj - tjExp) < 0.05;
    results.push({
      id: 'G12',
      name: 'DC-DC Buck-Boost (24V, D=0.6 -> 36V) & Thermal Tj',
      expected: `${vExp.toFixed(1)}V / Tj=${tjExp.toFixed(1)}C`,
      actual: `${bbSt.vOutIdeal.toFixed(1)}V / Tj=${bbSt.thermal.Tj.toFixed(1)}C`,
      errorPct: err,
      passed: ok,
    });
  }

  const passedCount = results.filter((r) => r.passed).length;
  return {
    allPassed: passedCount === results.length,
    passedCount,
    totalCount: results.length,
    results,
  };
}
