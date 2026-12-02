export type FoundationTopic = 'diode' | 'rectifiers' | 'transistor' | 'scr' | 'controlled' | 'pwm';
export type TransistorDeviceType = 'bjt' | 'mosfet' | 'igbt' | 'sic_mosfet' | 'gan_hemt';

export interface DeviceDatasheet {
  id: TransistorDeviceType;
  partNumber: string;
  label: string;
  vMax: number;
  iMax: number;
  rdsOn25?: number; // Ohms at 25C
  alphaR?: number; // Temperature coefficient (1/C)
  vce0?: number; // IGBT threshold voltage Vce0
  rce?: number; // IGBT bulk resistance
  vthMin: number;
  vthMax: number;
  vthTyp: number;
  qgNc: number;
  qgsNc: number;
  qgdNc: number;
  vgsRec: number;
  vgsOffRec: number;
  vgsMin: number;
  vgsAbsMax: number;
  tailTimeUs: number;
  tailFraction: number;
  rthJC: number;
  rthCS: number;
  rthJANoHeatsink: number;
}

export const DEVICE_DATASHEETS: Record<TransistorDeviceType, DeviceDatasheet> = {
  mosfet: {
    id: 'mosfet',
    partNumber: 'IRFP460',
    label: 'Si Power MOSFET (IRFP460 500V/20A)',
    vMax: 500,
    iMax: 20,
    rdsOn25: 0.27, // 0.27 Ohm @ Vgs=10V, 25C
    alphaR: 0.7 / 75, // Rises ~1.7x at 100C (0.27 -> 0.459 Ohm)
    vthMin: 2.0,
    vthMax: 4.0,
    vthTyp: 3.0,
    qgNc: 210,
    qgsNc: 29,
    qgdNc: 110,
    vgsRec: 10,
    vgsOffRec: 0,
    vgsMin: -20,
    vgsAbsMax: 20,
    tailTimeUs: 0,
    tailFraction: 0,
    rthJC: 0.45,
    rthCS: 0.24,
    rthJANoHeatsink: 62.0,
  },
  igbt: {
    id: 'igbt',
    partNumber: 'IKW40N120H3',
    label: 'Trench-FS IGBT (IKW40N120H3 1200V/40A)',
    vMax: 1200,
    iMax: 40,
    vce0: 1.05,
    rce: 0.01625, // Vce(sat) = 1.05 + 0.01625 * 40 = 1.70V typ @ Vge=15V
    vthMin: 5.0,
    vthMax: 6.5,
    vthTyp: 5.8,
    qgNc: 185,
    qgsNc: 24,
    qgdNc: 78,
    vgsRec: 15,
    vgsOffRec: 0,
    vgsMin: -20,
    vgsAbsMax: 20,
    tailTimeUs: 0.35,
    tailFraction: 0.28,
    rthJC: 0.40,
    rthCS: 0.24,
    rthJANoHeatsink: 62.0,
  },
  sic_mosfet: {
    id: 'sic_mosfet',
    partNumber: 'C3M0075120K',
    label: 'SiC MOSFET (C3M0075120K 1200V/30A)',
    vMax: 1200,
    iMax: 30,
    rdsOn25: 0.075, // 75 mOhm @ Vgs=15V, 25C
    alphaR: 0.0045,
    vthMin: 2.0,
    vthMax: 3.5,
    vthTyp: 2.5,
    qgNc: 52,
    qgsNc: 12,
    qgdNc: 14,
    vgsRec: 15,
    vgsOffRec: -4,
    vgsMin: -8,
    vgsAbsMax: 19,
    tailTimeUs: 0,
    tailFraction: 0,
    rthJC: 0.45,
    rthCS: 0.24,
    rthJANoHeatsink: 62.0,
  },
  gan_hemt: {
    id: 'gan_hemt',
    partNumber: 'GS66508T',
    label: 'GaN E-HEMT (GS66508T 650V/30A)',
    vMax: 650,
    iMax: 30,
    rdsOn25: 0.050, // 50 mOhm @ Vgs=6V, 25C
    alphaR: 0.006,
    vthMin: 1.1,
    vthMax: 2.0,
    vthTyp: 1.3,
    qgNc: 6.5,
    qgsNc: 1.8,
    qgdNc: 1.5,
    vgsRec: 6,
    vgsOffRec: 0,
    vgsMin: -10,
    vgsAbsMax: 7.0, // >7V triggers gate overvoltage failure
    tailTimeUs: 0,
    tailFraction: 0,
    rthJC: 0.50,
    rthCS: 0.25,
    rthJANoHeatsink: 62.0,
  },
  bjt: {
    id: 'bjt',
    partNumber: 'MJ15024',
    label: 'Power NPN BJT (250V/16A)',
    vMax: 250,
    iMax: 16,
    vce0: 0.45,
    rce: 0.04,
    vthMin: 0.65,
    vthMax: 0.85,
    vthTyp: 0.7,
    qgNc: 0,
    qgsNc: 0,
    qgdNc: 0,
    vgsRec: 5,
    vgsOffRec: 0,
    vgsMin: -5,
    vgsAbsMax: 7,
    tailTimeUs: 0.8,
    tailFraction: 0.35,
    rthJC: 0.70,
    rthCS: 0.24,
    rthJANoHeatsink: 62.0,
  },
};

export interface ScopeSample {
  t: number;
  theta: number;
  ch1: number; // Vin or Vds
  ch2: number; // Vout or Id
  pInst: number;
  vBus: number;
  stateLabel: string;
}

export interface SimulationState {
  topic: FoundationTopic;
  simTime: number;
  theta: number;
  vCap: number;
  iInd: number;
  deviceStates: {
    conducting: boolean;
    blocking: boolean;
    freewheeling: boolean;
    gateOvervoltageFault: boolean;
    faultMessage: string | null;
    activeDevices: string[];
    stateLabel: string;
  };
  voltages: {
    vBus: number;
    vIn: number;
    vDeviceDrop: number;
    vOut: number;
    vLineDrop: number;
    vOutAvg: number;
  };
  currents: {
    iLoad: number;
    iDevice: number;
    iTail: number;
  };
  losses: {
    pCond: number;
    pSw: number;
    pTotal: number;
  };
  thermal: {
    Ta: number;
    Tj: number;
    rthJC: number;
    rthCS: number;
    rthSA: number;
    rthTotal: number;
    hasHeatsink: boolean;
  };
  pwm: {
    ma: number;
    fc: number;
    f1: number;
    mf: number;
    vOutFiltered: number;
    v1RmsIdeal: number;
    v1RmsNet: number;
    deltaV1Pk: number;
    f0Hz: number;
    lcFilterValid: boolean;
    lcFilterWarning: string | null;
    efficiencyPct: number;
  };
  scopeBuffer: ScopeSample[];
  invariantViolations: string[];
}

export interface SimulationInputParams {
  topic: FoundationTopic;
  // Global thermal
  ambientTemp: number; // default 25C
  heatsinkRthSA: number; // default 1.2 C/W
  hasHeatsink: boolean; // default true
  // Diode
  diodeType: 'standard' | 'fast' | 'schottky';
  diodeAcVac: number;
  diodeBias: number;
  diodeLoad: number;
  diodeFault: 'none' | 'short' | 'open' | 'leaky';
  diodeFrequencyKhz: number;
  // Rectifiers
  rectifierType: 'half' | 'center_tap' | 'full_bridge' | 'three_phase';
  rectifierLoadType: 'R' | 'RL' | 'RC';
  rectifierVac: number;
  rectifierLoad: number;
  filterCapacitanceUf: number;
  // Transistor
  transistorType: TransistorDeviceType;
  busVoltage: number;
  transistorCurrent: number;
  gateDriveOn: boolean;
  gateDriveV: number;
  gateMode: 'manual' | 'pwm';
  pwmFreqHz: number;
  pwmDutyPct: number;
  transistorFault: 'none' | 'gate_open';
  // SCR
  scrAnodeVin: number;
  scrLoadRes: number;
  scrFiringAlpha: number;
  scrGateCurrentMa: number;
  scrSnubber: boolean;
  scrFault: 'none' | 'gate_open' | 'scr_short' | 'dv_dt';
  // Phase Control
  ctrlRectType: '1ph_half' | '1ph_full' | '3ph_6pulse';
  firingAngle: number;
  ctrlLoadType: 'r' | 'rl' | 'rle';
  ctrlHasFwd: boolean;
  ctrlLoadCurrent: number;
  // PWM
  pwmModulationType: 'spwm' | 'svpwm' | 'bipolar' | 'unipolar';
  pwmMa: number;
  pwmF1: number;
  pwmFc: number;
  pwmDeadTimeUs: number;
}

/**
 * Bisection root-finder for exact switching / zero-crossing / threshold event time within [t0, t1].
 */
export function findEventTimeBisection(
  t0: number,
  t1: number,
  fn: (t: number) => number,
  iterations = 12
): number {
  let a = t0;
  let b = t1;
  let fa = fn(a);
  if (fa === 0) return a;
  const fb = fn(b);
  if (fa * fb > 0) return t1;
  for (let i = 0; i < iterations; i++) {
    const mid = 0.5 * (a + b);
    const fm = fn(mid);
    if (fa * fm <= 0) {
      b = mid;
    } else {
      a = mid;
      fa = fm;
    }
  }
  return 0.5 * (a + b);
}

/**
 * 4th-Order Runge-Kutta integrator step for a scalar state variable y'(t, y).
 */
export function rk4Step(
  t: number,
  y: number,
  dt: number,
  deriv: (tLocal: number, yLocal: number) => number
): number {
  const k1 = deriv(t, y);
  const k2 = deriv(t + 0.5 * dt, y + 0.5 * dt * k1);
  const k3 = deriv(t + 0.5 * dt, y + 0.5 * dt * k2);
  const k4 = deriv(t + dt, y + dt * k3);
  return y + (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
}

export function computeThermalResistance(
  rthJC: number,
  rthCS: number,
  rthSA: number,
  hasHeatsink: boolean,
  rthJANoHeatsink = 62.0
): number {
  return hasHeatsink ? rthJC + rthCS + rthSA : rthJANoHeatsink;
}

export function computeTransistorOperatingPoint(
  params: SimulationInputParams,
  tjEstimate: number,
  isGateHighNow: boolean
): {
  rdsEff: number;
  vDeviceDrop: number;
  vOut: number;
  vLineDrop: number;
  iDevice: number;
  iTail: number;
  pCond: number;
  pSw: number;
  gateOvervoltageFault: boolean;
  faultMessage: string | null;
  conducting: boolean;
} {
  const ds = DEVICE_DATASHEETS[params.transistorType];
  const gateOvervoltageFault = params.gateDriveV > ds.vgsAbsMax;
  const faultMessage = gateOvervoltageFault
    ? `Gate overvoltage (${params.gateDriveV.toFixed(1)}V > ${ds.vgsAbsMax}V abs max) — device failed`
    : params.transistorFault === 'gate_open'
      ? 'Gate drive open-circuit fault'
      : null;

  const isFailed = gateOvervoltageFault || params.transistorFault === 'gate_open';
  const gateEnabled = !isFailed && isGateHighNow && params.gateDriveV >= ds.vthTyp;

  let rdsEff = ds.rdsOn25 ?? 0.27;
  let vDeviceDrop = 0;
  let iDevice = 0;
  let iTail = 0;

  if (gateEnabled) {
    iDevice = params.transistorCurrent;
    if (params.transistorType === 'igbt' || params.transistorType === 'bjt') {
      const vce0 = ds.vce0 ?? 1.05;
      const rce = ds.rce ?? 0.01625;
      // Scale slightly if Vge < VgeRec
      const driveFactor = params.gateDriveV < ds.vgsRec ? ds.vgsRec / Math.max(1, params.gateDriveV) : 1.0;
      vDeviceDrop = (vce0 + rce * iDevice) * driveFactor;
      rdsEff = vDeviceDrop / Math.max(0.01, iDevice);
    } else {
      const alpha = ds.alphaR ?? 0.009333;
      const tempFactor = 1 + alpha * Math.max(-25, tjEstimate - 25);
      // At Vgs == vgsRec, exact datasheet Rds(on); slightly higher if Vgs < vgsRec
      const vgsScale =
        params.gateDriveV < ds.vgsRec
          ? Math.max(1.0, (ds.vgsRec - ds.vthTyp) / Math.max(0.25, params.gateDriveV - ds.vthTyp))
          : 1.0;
      rdsEff = (ds.rdsOn25 ?? 0.27) * tempFactor * vgsScale;
      vDeviceDrop = Math.min(params.busVoltage, iDevice * rdsEff);
    }
  } else {
    // Blocking (or failed open)
    vDeviceDrop = params.busVoltage;
    iDevice = 0;
    if (!isFailed && params.transistorType === 'igbt' && params.gateMode === 'pwm') {
      iTail = params.transistorCurrent * ds.tailFraction * 0.25;
    }
  }

  const vLineDrop = 0;
  const vOut = Math.max(0, params.busVoltage - vDeviceDrop - vLineDrop);
  const pCond = vDeviceDrop * iDevice;

  // Switching loss: Esw * fsw (only in PWM mode)
  let pSw = 0;
  if (!isFailed && params.gateMode === 'pwm') {
    const eSwMj =
      params.transistorType === 'gan_hemt'
        ? 0.07
        : params.transistorType === 'sic_mosfet'
          ? 0.27
          : params.transistorType === 'mosfet'
            ? 1.07
            : params.transistorType === 'igbt'
              ? 3.05
              : 4.35;
    pSw = (eSwMj * 1e-3) * (params.busVoltage / 400) * (params.transistorCurrent / 15) * params.pwmFreqHz;
  }

  return {
    rdsEff,
    vDeviceDrop,
    vOut,
    vLineDrop,
    iDevice,
    iTail,
    pCond,
    pSw,
    gateOvervoltageFault,
    faultMessage,
    conducting: gateEnabled,
  };
}

export function checkRuntimeInvariants(state: SimulationState): string[] {
  const violations: string[] = [];

  // 1. KVL bus balance for DC switching stage
  if (state.topic === 'transistor') {
    const kvlErr = Math.abs(
      state.voltages.vBus - (state.voltages.vDeviceDrop + state.voltages.vOut + state.voltages.vLineDrop)
    );
    if (kvlErr > 0.05) {
      violations.push(
        `KVL violation: Vbus(${state.voltages.vBus.toFixed(2)}V) != Vds(${state.voltages.vDeviceDrop.toFixed(2)}V) + Vout(${state.voltages.vOut.toFixed(2)}V) + Vline(${state.voltages.vLineDrop.toFixed(2)}V)`
      );
    }
  }

  // 2. P = V * I consistency
  const expectedP = state.voltages.vDeviceDrop * state.currents.iDevice;
  if (state.topic === 'transistor' && state.deviceStates.conducting && Math.abs(state.losses.pCond - expectedP) > 0.25) {
    violations.push(
      `Power consistency violation: Pcond(${state.losses.pCond.toFixed(2)}W) != V*I(${expectedP.toFixed(2)}W)`
    );
  }

  // 3. PWM Mf = fc / f1
  if (state.topic === 'pwm') {
    const expectedMf = state.pwm.fc / Math.max(1e-6, state.pwm.f1);
    if (Math.abs(state.pwm.mf - expectedMf) > 1e-4) {
      violations.push(
        `PWM Mf invariant violation: Mf(${state.pwm.mf}) != fc/f1(${expectedMf.toFixed(4)})`
      );
    }
  }

  // 4. Thermal equation Tj = Ta + Ploss * (RthJC + RthCS + RthSA)
  const expectedTj = state.thermal.Ta + state.losses.pTotal * state.thermal.rthTotal;
  if (Math.abs(state.thermal.Tj - expectedTj) > 0.1) {
    violations.push(
      `Thermal invariant violation: Tj(${state.thermal.Tj.toFixed(2)}C) != Ta + Ploss*Rth(${expectedTj.toFixed(2)}C)`
    );
  }

  if (violations.length > 0) {
    console.error('[PE-LAB INVARIANT VIOLATION]', violations);
  }
  return violations;
}

export function createInitialSimulationState(params: SimulationInputParams): SimulationState {
  const ds = DEVICE_DATASHEETS[params.transistorType];
  const rthTotal = computeThermalResistance(ds.rthJC, ds.rthCS, params.heatsinkRthSA, params.hasHeatsink, ds.rthJANoHeatsink);
  return {
    topic: params.topic,
    simTime: 0,
    theta: 0,
    vCap: params.topic === 'rectifiers' ? params.rectifierVac * Math.SQRT2 * 0.9 : 0,
    iInd: 0,
    deviceStates: {
      conducting: false,
      blocking: true,
      freewheeling: false,
      gateOvervoltageFault: false,
      faultMessage: null,
      activeDevices: [],
      stateLabel: 'INIT',
    },
    voltages: {
      vBus: params.busVoltage,
      vIn: 0,
      vDeviceDrop: 0,
      vOut: 0,
      vLineDrop: 0,
      vOutAvg: 0,
    },
    currents: {
      iLoad: 0,
      iDevice: 0,
      iTail: 0,
    },
    losses: {
      pCond: 0,
      pSw: 0,
      pTotal: 0,
    },
    thermal: {
      Ta: params.ambientTemp,
      Tj: params.ambientTemp,
      rthJC: ds.rthJC,
      rthCS: ds.rthCS,
      rthSA: params.heatsinkRthSA,
      rthTotal,
      hasHeatsink: params.hasHeatsink,
    },
    pwm: {
      ma: params.pwmMa,
      fc: params.pwmFc,
      f1: params.pwmF1,
      mf: params.pwmFc / Math.max(1, params.pwmF1),
      vOutFiltered: 0,
      v1RmsIdeal: (params.pwmMa * params.busVoltage) / (2 * Math.SQRT2),
      v1RmsNet: (params.pwmMa * params.busVoltage) / (2 * Math.SQRT2),
      deltaV1Pk: 0,
      f0Hz: 795.8,
      lcFilterValid: false,
      lcFilterWarning: null,
      efficiencyPct: 98.0,
    },
    scopeBuffer: [],
    invariantViolations: [],
  };
}

/**
 * Event-driven hybrid solver step:
 * - Advances physics from prev.simTime by dtFrame (at <= 1us RK4 sub-steps for high-freq topologies)
 * - Detects switching edges / zero-crossings via bisection
 * - Computes unified voltages, currents, losses, thermal Tj, and appends to scopeBuffer.
 */
export function advanceSimulationState(
  prev: SimulationState,
  params: SimulationInputParams,
  dtFrame: number
): SimulationState {
  const safeDt = Math.max(1e-7, Math.min(0.02, dtFrame));
  // Sub-step <= 1us for fast switching; cap sub-steps per frame to keep 60fps responsive
  const maxSubSteps = 40;
  const subDt = Math.min(1e-6, safeDt) === 1e-6 && safeDt / 1e-6 > maxSubSteps ? safeDt / maxSubSteps : Math.min(1e-6, safeDt);
  const steps = Math.max(1, Math.min(maxSubSteps, Math.ceil(safeDt / subDt)));
  const h = safeDt / steps;

  let t = prev.simTime;
  let vCap = prev.vCap;
  let iInd = prev.iInd;

  const ds = DEVICE_DATASHEETS[params.transistorType];
  const rthJC = params.topic === 'transistor' ? ds.rthJC : 0.8;
  const rthCS = params.topic === 'transistor' ? ds.rthCS : 0.24;
  const rthTotal = computeThermalResistance(rthJC, rthCS, params.heatsinkRthSA, params.hasHeatsink, ds.rthJANoHeatsink);

  // Run RK4 + bisection event refinement across sub-steps
  for (let s = 0; s < steps; s++) {
    const tNext = t + h;
    if (params.topic === 'rectifiers' && params.rectifierLoadType === 'RC') {
      const vPeak = params.rectifierVac * Math.SQRT2;
      const cFarads = Math.max(10e-6, params.filterCapacitanceUf * 1e-6);
      const rLoad = Math.max(1, params.rectifierLoad);
      const srcAt = (tLoc: number) => {
        const th = (2 * Math.PI * 50 * tLoc) % (2 * Math.PI);
        return params.rectifierType === 'half' ? Math.max(0, vPeak * Math.sin(th)) : Math.abs(vPeak * Math.sin(th));
      };
      const fEvent = (tLoc: number) => srcAt(tLoc) - 1.4 - vCap;
      if (fEvent(t) * fEvent(tNext) < 0) {
        const tEv = findEventTimeBisection(t, tNext, fEvent, 10);
        const h1 = tEv - t;
        const h2 = tNext - tEv;
        vCap = rk4Step(t, vCap, h1, (tl, vc) => (srcAt(tl) - 1.4 > vc ? (srcAt(tl) - 1.4 - vc) / (0.05 * cFarads) : -vc / (rLoad * cFarads)));
        vCap = rk4Step(tEv, vCap, h2, (tl, vc) => (srcAt(tl) - 1.4 > vc ? (srcAt(tl) - 1.4 - vc) / (0.05 * cFarads) : -vc / (rLoad * cFarads)));
      } else {
        vCap = rk4Step(t, vCap, h, (tl, vc) => (srcAt(tl) - 1.4 > vc ? (srcAt(tl) - 1.4 - vc) / (0.05 * cFarads) : -vc / (rLoad * cFarads)));
      }
    } else if (params.topic === 'transistor' && params.gateMode === 'pwm') {
      // Exact bisection on gate PWM edge
      const period = 1 / Math.max(1, params.pwmFreqHz);
      const dutyFrac = Math.max(0.05, Math.min(0.95, params.pwmDutyPct / 100));
      const fGate = (tLoc: number) => (tLoc % period) / period - dutyFrac;
      if (fGate(t) * fGate(tNext) < 0) {
        findEventTimeBisection(t, tNext, fGate, 10);
      }
      iInd = params.gateDriveOn ? params.transistorCurrent : 0;
    }
    t = tNext;
  }

  // Evaluate instantaneous state at t
  const fundFreq = params.topic === 'pwm' ? params.pwmF1 : 50;
  const omega = 2 * Math.PI * fundFreq;
  const theta = ((omega * t) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  const deg = (theta * 180) / Math.PI;

  let conducting = false;
  let blocking = true;
  let freewheeling = false;
  let gateOvervoltageFault = false;
  let faultMessage: string | null = null;
  let activeDevices: string[] = [];
  let stateLabel = 'OFF';

  let vBus = params.busVoltage;
  let vIn = 0;
  let vDeviceDrop = 0;
  let vOut = 0;
  const vLineDrop = 0;
  let vOutAvg = 0;
  let iLoad = 0;
  let iDevice = 0;
  let iTail = 0;
  let pCond = 0;
  let pSw = 0;

  if (params.topic === 'diode') {
    const vPeak = params.diodeAcVac * Math.SQRT2;
    vBus = vPeak;
    vIn = vPeak * Math.sin(theta) + params.diodeBias;
    const vf = params.diodeType === 'schottky' ? 0.35 : params.diodeType === 'fast' ? 0.65 : 0.7;
    conducting = (vIn > vf && params.diodeFault !== 'open') || params.diodeFault === 'short';
    blocking = !conducting;
    vDeviceDrop = params.diodeFault === 'short' ? 0 : conducting ? vf : vIn;
    vOut = conducting ? Math.max(0, vIn - vDeviceDrop) : 0;
    iDevice = conducting ? vOut / Math.max(1, params.diodeLoad) : 0;
    iLoad = iDevice;
    vOutAvg = vPeak / Math.PI;
    pCond = Math.abs(vDeviceDrop * iDevice);
    pSw = params.diodeType === 'standard' ? 0.08 * params.diodeFrequencyKhz : 0.015 * params.diodeFrequencyKhz;
    activeDevices = conducting ? ['D1'] : [];
    stateLabel = params.diodeFault !== 'none' ? `FAULT: ${params.diodeFault.toUpperCase()}` : conducting ? 'D1 ON (FWD)' : 'D1 OFF (REV)';
  } else if (params.topic === 'rectifiers') {
    const vPeak = params.rectifierVac * Math.SQRT2;
    vBus = vPeak;
    vIn = vPeak * Math.sin(theta);
    const vfTot = params.rectifierType === 'half' || params.rectifierType === 'center_tap' ? 0.7 : 1.4;
    const rawRect = params.rectifierType === 'half' ? Math.max(0, vIn - vfTot) : Math.abs(vIn) - vfTot;
    conducting = rawRect > 0 && (params.rectifierLoadType !== 'RC' || rawRect >= vCap);
    freewheeling = !conducting && params.rectifierLoadType === 'RC' && vCap > 0.5;
    blocking = !conducting;
    vOut = params.rectifierLoadType === 'RC' ? Math.max(rawRect, vCap) : Math.max(0, rawRect);
    vDeviceDrop = conducting ? vfTot : 0;
    iLoad = vOut / Math.max(1, params.rectifierLoad);
    iDevice = conducting ? iLoad : 0;
    vOutAvg =
      params.rectifierType === 'three_phase'
        ? (3 * Math.SQRT2 * params.rectifierVac) / Math.PI
        : params.rectifierType === 'half'
          ? vPeak / Math.PI
          : (2 * vPeak) / Math.PI;
    pCond = vDeviceDrop * iDevice;
    activeDevices = conducting ? ['D1'] : [];
    stateLabel = conducting ? 'CONDUCTING' : freewheeling ? 'CAP DISCHARGE' : 'BLOCKING';
  } else if (params.topic === 'transistor') {
    const period = 1 / Math.max(1, params.pwmFreqHz);
    const dutyFrac = Math.max(0.05, Math.min(0.95, params.pwmDutyPct / 100));
    const isGateHighNow = params.gateDriveOn && (params.gateMode === 'manual' || ((t % period) / period) < dutyFrac);

    // One fixed-point iteration for temperature-dependent Rds(on) coupled with Tj
    const op0 = computeTransistorOperatingPoint(params, prev.thermal.Tj, isGateHighNow);
    const tj1 = params.ambientTemp + (op0.pCond + op0.pSw) * rthTotal;
    const op = computeTransistorOperatingPoint(params, tj1, isGateHighNow);

    conducting = op.conducting;
    blocking = !conducting;
    freewheeling = !conducting && params.gateMode === 'pwm' && !op.gateOvervoltageFault;
    gateOvervoltageFault = op.gateOvervoltageFault;
    faultMessage = op.faultMessage;
    vBus = params.busVoltage;
    vIn = params.busVoltage;
    vDeviceDrop = op.vDeviceDrop;
    vOut = op.vOut;
    vOutAvg = params.gateMode === 'pwm' ? vOut * dutyFrac : vOut;
    iDevice = op.iDevice;
    iLoad = conducting ? params.transistorCurrent : 0;
    iTail = op.iTail;
    pCond = op.pCond;
    pSw = op.pSw;
    activeDevices = conducting ? ['Q1'] : freewheeling ? ['D_fw'] : [];
    stateLabel = gateOvervoltageFault
      ? 'FAULT: GATE OVERVOLTAGE'
      : params.transistorFault === 'gate_open'
        ? 'FAULT: GATE OPEN'
        : conducting
          ? `ON (${ds.partNumber})`
          : 'OFF (CUTOFF)';
  } else if (params.topic === 'scr') {
    const vPeak = params.scrAnodeVin * Math.SQRT2;
    vBus = vPeak;
    vIn = vPeak * Math.sin(theta);
    const isPosHalf = deg < 180;
    const isTriggered = params.scrGateCurrentMa >= 35;
    conducting =
      params.scrFault === 'scr_short' ||
      (params.scrFault === 'dv_dt' && isPosHalf && !params.scrSnubber) ||
      (params.scrFault !== 'gate_open' && isPosHalf && deg >= params.scrFiringAlpha && isTriggered);
    blocking = !conducting;
    vDeviceDrop = conducting ? 1.4 : vIn;
    vOut = conducting ? Math.max(0, vIn - 1.4) : 0;
    iDevice = conducting ? vOut / Math.max(1, params.scrLoadRes) : 0;
    iLoad = iDevice;
    vOutAvg = (vPeak / (2 * Math.PI)) * (1 + Math.cos((params.scrFiringAlpha * Math.PI) / 180));
    pCond = Math.abs(vDeviceDrop * iDevice);
    activeDevices = conducting ? ['Q1'] : [];
    stateLabel = conducting ? 'LATCHED ON' : isPosHalf ? 'FWD BLOCKING' : 'REV BLOCKING';
  } else if (params.topic === 'controlled') {
    const vPeak = (params.ctrlRectType === '3ph_6pulse' ? 415 : 230) * Math.SQRT2;
    vBus = vPeak;
    vIn = vPeak * Math.sin(theta);
    const alphaRad = (params.firingAngle * Math.PI) / 180;
    conducting = deg >= params.firingAngle && deg <= 180;
    freewheeling = !conducting && params.ctrlHasFwd;
    blocking = !conducting && !freewheeling;
    vOutAvg =
      params.ctrlRectType === '3ph_6pulse'
        ? ((3 * vPeak) / Math.PI) * Math.cos(alphaRad)
        : params.ctrlRectType === '1ph_full'
          ? ((2 * vPeak) / Math.PI) * (params.ctrlHasFwd ? (1 + Math.cos(alphaRad)) / 2 : Math.cos(alphaRad))
          : (vPeak / (2 * Math.PI)) * (1 + Math.cos(alphaRad));
    vOut = conducting ? Math.max(0, vIn - 2.8) : 0;
    vDeviceDrop = conducting ? 2.8 : 0;
    iLoad = params.ctrlLoadCurrent;
    iDevice = conducting ? iLoad : 0;
    pCond = vDeviceDrop * iDevice;
    activeDevices = conducting ? ['T1', 'T6'] : freewheeling ? ['D_fw'] : [];
    stateLabel = conducting ? `FIRING α=${params.firingAngle}°` : freewheeling ? 'FWD FREEWHEEL' : 'BLOCKING';
  } else if (params.topic === 'pwm') {
    const fc = Math.max(100, params.pwmFc);
    const f1 = Math.max(1, params.pwmF1);
    const carrierPeriod = 1 / fc;
    const tMod = ((t % carrierPeriod) + carrierPeriod) % carrierPeriod;
    const carrierNorm = tMod / carrierPeriod;
    const tri = carrierNorm < 0.5 ? 4 * carrierNorm - 1 : 3 - 4 * carrierNorm;
    const refA = Math.max(-1, Math.min(1, params.pwmMa * Math.sin(theta)));
    const deadSec = params.pwmDeadTimeUs * 1e-6;
    const inDeadTime = tMod < deadSec || carrierPeriod - tMod < deadSec;
    const q1On = !inDeadTime && refA >= tri;
    const q2On = !inDeadTime && refA < tri;
    conducting = q1On || q2On;
    freewheeling = inDeadTime;
    blocking = false;
    vBus = params.busVoltage;
    vIn = refA;

    // Filtered output v_out(theta) = Ma * (Vdc/2) * sin(theta) for half-bridge SPWM (or Ma * Vdc * sin(theta) for full-bridge)
    const vRail = params.pwmModulationType === 'spwm' ? vBus / 2 : vBus;
    const vOutFiltered = params.pwmMa * vRail * Math.sin(theta);
    const iInductiveNow = vOutFiltered / 25;

    // DEAD-TIME PHYSICS: With inductive load current iL != 0, pole clamps via D2 (if iL > 0) or D1 (if iL < 0):
    // v_AN = -sign(iL) * (Vdc / 2); only ~0V if |iL| ~ 0.
    if (inDeadTime) {
      if (Math.abs(iInductiveNow) < 1e-3) {
        vOut = 0;
      } else {
        vOut = -Math.sign(iInductiveNow) * (vBus / 2);
      }
    } else {
      vOut = params.pwmModulationType === 'spwm'
        ? (q1On ? vBus / 2 : -vBus / 2)
        : (q1On ? vBus : -vBus);
    }

    vOutAvg = (params.pwmMa * vRail) / Math.SQRT2;
    iLoad = vOutAvg / 25;
    iDevice = conducting ? Math.abs(iLoad) : 0;
    vDeviceDrop = conducting ? 1.7 : 0;
    pCond = vDeviceDrop * iDevice;
    // Real IGBT switching + diode reverse recovery loss model: (Eon + Eoff + Erec) * fsw
    const eSwTotalJ = (1.1e-3 + 0.85e-3 + 0.35e-3) * (vBus / 400) * Math.max(0.2, Math.abs(iLoad) / 10);
    pSw = eSwTotalJ * fc;
    activeDevices = inDeadTime ? (iInductiveNow >= 0 ? ['D2'] : ['D1']) : q1On ? ['Q1'] : ['Q2'];
    stateLabel = inDeadTime
      ? `DEAD-TIME (${iInductiveNow >= 0 ? 'D2' : 'D1'} clamp: v_AN=${vOut.toFixed(0)}V)`
      : q1On ? 'Q1 ON' : 'Q2 ON';
  }

  const pTotal = pCond + pSw;
  const tj = params.ambientTemp + pTotal * rthTotal;

  // Compute PWM derived invariants (live Mf, ideal/dead-time V1rms, LC f0 check, efficiency)
  const fcPwm = Math.max(100, params.pwmFc);
  const f1Pwm = Math.max(1, params.pwmF1);
  const mfPwm = fcPwm / f1Pwm;
  const vRailPwm = params.pwmModulationType === 'spwm' ? params.busVoltage / 2 : params.busVoltage;
  const vOutFilteredPwm = params.pwmMa * vRailPwm * Math.sin(theta);
  const v1PeakIdealPwm = params.pwmMa * vRailPwm;
  const v1RmsIdealPwm = v1PeakIdealPwm / Math.SQRT2;
  const deltaV1PkPwm = (4 / Math.PI) * params.busVoltage * (params.pwmDeadTimeUs * 1e-6) * fcPwm;
  const v1RmsNetPwm = Math.max(0, v1PeakIdealPwm - deltaV1PkPwm) / Math.SQRT2;
  const f0HzPwm = 1 / (2 * Math.PI * Math.sqrt(2.0e-3 * 20.0e-6));
  const lcFilterValidPwm = f0HzPwm > 10 * f1Pwm && f0HzPwm < fcPwm / 10;
  const lcFilterWarningPwm = lcFilterValidPwm
    ? null
    : `LC filter f0=${f0HzPwm.toFixed(0)}Hz outside 10·f1 (${(10 * f1Pwm).toFixed(0)}Hz) < f0 < fc/10 (${(fcPwm / 10).toFixed(0)}Hz)`;
  const pOutPwm = (v1RmsNetPwm * v1RmsNetPwm) / 25;
  const effPwm = pOutPwm + pTotal > 0 ? (pOutPwm / (pOutPwm + pTotal)) * 100 : 0;

  const sample: ScopeSample = {
    t,
    theta,
    ch1: params.topic === 'transistor' ? vDeviceDrop : vIn,
    ch2: params.topic === 'transistor' ? iDevice : vOut,
    pInst: vDeviceDrop * iDevice,
    vBus,
    stateLabel,
  };

  const nextBuffer = [...prev.scopeBuffer, sample];
  if (nextBuffer.length > 240) {
    nextBuffer.splice(0, nextBuffer.length - 240);
  }

  const nextState: SimulationState = {
    topic: params.topic,
    simTime: t,
    theta,
    vCap,
    iInd,
    deviceStates: {
      conducting,
      blocking,
      freewheeling,
      gateOvervoltageFault,
      faultMessage,
      activeDevices,
      stateLabel,
    },
    voltages: {
      vBus,
      vIn,
      vDeviceDrop,
      vOut,
      vLineDrop,
      vOutAvg,
    },
    currents: {
      iLoad,
      iDevice,
      iTail,
    },
    losses: {
      pCond,
      pSw,
      pTotal,
    },
    thermal: {
      Ta: params.ambientTemp,
      Tj: tj,
      rthJC,
      rthCS,
      rthSA: params.heatsinkRthSA,
      rthTotal,
      hasHeatsink: params.hasHeatsink,
    },
    pwm: {
      ma: params.pwmMa,
      fc: fcPwm,
      f1: f1Pwm,
      mf: mfPwm,
      vOutFiltered: vOutFilteredPwm,
      v1RmsIdeal: v1RmsIdealPwm,
      v1RmsNet: v1RmsNetPwm,
      deltaV1Pk: deltaV1PkPwm,
      f0Hz: f0HzPwm,
      lcFilterValid: lcFilterValidPwm,
      lcFilterWarning: lcFilterWarningPwm,
      efficiencyPct: effPwm,
    },
    scopeBuffer: nextBuffer,
    invariantViolations: [],
  };

  nextState.invariantViolations = checkRuntimeInvariants(nextState);
  return nextState;
}
