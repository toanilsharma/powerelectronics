import React, { useState, useEffect, useRef, useMemo } from 'react';
import { MathLatex } from './MathLatex';
import {
  CheckCircle2,
  Zap,
  Play,
  Pause,
  Sliders,
  BookOpen,
  Activity,
  Cpu,
  Award,
  Info,
  Sparkles,
  ArrowRight,
  RotateCcw,
  BarChart2,
  TrendingUp,
  ArrowLeft,
  Repeat,
  Gauge,
  Flame,
  SkipBack,
  SkipForward,
  Download,
  FileText,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { useWorkbenchFullscreen } from '../utils/useWorkbenchFullscreen';
import { AlarmsAndAlertsModal } from './AlarmsAndAlertsModal';
import { AlarmEntry } from '../types/batteryCharger';
import { DiodeReverseRecoveryLab } from './DiodeReverseRecoveryLab';
import { GateDriveMillerPlateauLab } from './GateDriveMillerPlateauLab';
import { SCRRegenerativeLatchLab } from './SCRRegenerativeLatchLab';
import { SCRSnubberDvDtLab } from './SCRSnubberDvDtLab';
import { SCRDynamicVICurveAndCarrierLab } from './SCRDynamicVICurveAndCarrierLab';
import { SCRFiveTurnOnModesLab } from './SCRFiveTurnOnModesLab';
import { SCRDiDtCurrentSpreadingLab } from './SCRDiDtCurrentSpreadingLab';
import { SCRForcedCommutationLab } from './SCRForcedCommutationLab';
import { SCRReverseRecoveryTqLab } from './SCRReverseRecoveryTqLab';
import { SCRSixPulseBridgeExplorerLab } from './SCRSixPulseBridgeExplorerLab';
import { SCRInverterRegenerationLab } from './SCRInverterRegenerationLab';
import { SCRGateDrivePicketFenceLab } from './SCRGateDrivePicketFenceLab';
import { SCRProfessorClassroomDrillsLab } from './SCRProfessorClassroomDrillsLab';
import { PhaseControlCcmDcmBoundaryLab } from './PhaseControlCcmDcmBoundaryLab';
import { PhaseControlSemiVsFullConverterLab } from './PhaseControlSemiVsFullConverterLab';
import { PhaseControlPowerFactorPhasorLab } from './PhaseControlPowerFactorPhasorLab';
import { PhaseControlOverlapNotchingLab } from './PhaseControlOverlapNotchingLab';
import { PhaseControlHarmonicsFftLab } from './PhaseControlHarmonicsFftLab';
import { PhaseControlTwelvePulseBridgeLab } from './PhaseControlTwelvePulseBridgeLab';
import { PhaseControlInversionRegenLab } from './PhaseControlInversionRegenLab';
import { PhaseControlDualConverterLab } from './PhaseControlDualConverterLab';
import { PhaseControlFaultsDriftLab } from './PhaseControlFaultsDriftLab';
import { PhaseControlProfessorDrillsLab } from './PhaseControlProfessorDrillsLab';
import { SafeOperatingAreaLab } from './SafeOperatingAreaLab';
import { TransformerHysteresisInrushLab } from './TransformerHysteresisInrushLab';
import { LLCResonantConverterLab } from './LLCResonantConverterLab';
import { DoublePulseTestLab } from './DoublePulseTestLab';
import { TransistorThermalRunawayLab } from './TransistorThermalRunawayLab';
import { SpuriousMillerShootThroughLab } from './SpuriousMillerShootThroughLab';
import { TransistorLabReportModal } from './TransistorLabReportModal';
import { PWMProfessorClassroomDrillsLab } from './PWMProfessorClassroomDrillsLab';
import { PWMCarrierModulationLab } from './PWMCarrierModulationLab';
import { GridTiedInverterPllLab } from './GridTiedInverterPllLab';
import { PWMVisualStage } from './PWMVisualStage';
import { calculatePWMPhysics } from '../engine/PWMPhysicsEngine';
import {
  DEVICE_DATASHEETS,
  SimulationInputParams,
  SimulationState,
  createInitialSimulationState,
  advanceSimulationState,
  computeTransistorOperatingPoint
} from '../engine/FoundationSimulationEngine';
import { runGoldenRegressionSuite } from '../engine/GoldenRegressionSuite';

export type FoundationTopic = 'diode' | 'rectifiers' | 'transistor' | 'scr' | 'controlled' | 'pwm';

interface TopicMeta {
  id: FoundationTopic;
  title: string;
  badgeText: string;
  shortDesc: string;
  formula: string;
  standard: string;
  icon: string;
  colorHex: string;
  activeBg: string;
  inactiveBg: string;
  badgeBg: string;
  textHex: string;
}

const TOPICS: TopicMeta[] = [
  {
    id: 'diode',
    title: '1. Diode & PN Physics',
    badgeText: 'PN Junction & trr',
    shortDesc: 'Depletion layer barrier, forward/reverse bias, exponential V-I relationship, and Zener breakdown.',
    formula: 'I_D = I_s \\left( e^{\\frac{V_D}{\\eta V_T}} - 1 \\right)',
    standard: 'IEC 60747-2',
    icon: '⚡',
    colorHex: '#39c5cf',
    activeBg: 'bg-[#161b22] border-[#39c5cf]',
    inactiveBg: 'bg-[#161b22] border-[#30363d]',
    badgeBg: 'bg-[#39c5cf]/15 text-[#39c5cf] border-[#39c5cf]/40',
    textHex: 'text-[#39c5cf]'
  },
  {
    id: 'rectifiers',
    title: '2. Rectifier Circuits',
    badgeText: 'Uncontrolled Conv.',
    shortDesc: 'Half-wave, Full-wave Center-tap, 1-Phase Bridge, and 3-Phase 6-Diode uncontrolled rectifiers.',
    formula: 'V_{dc} = \\frac{2 V_m}{\\pi} \\approx 0.636 V_m \\quad (1\\phi \\text{ Bridge})',
    standard: 'IEC 60146-1-1',
    icon: '🌊',
    colorHex: '#58a6ff',
    activeBg: 'bg-[#161b22] border-[#58a6ff]',
    inactiveBg: 'bg-[#161b22] border-[#30363d]',
    badgeBg: 'bg-[#58a6ff]/15 text-[#58a6ff] border-[#58a6ff]/40',
    textHex: 'text-[#58a6ff]'
  },
  {
    id: 'transistor',
    title: '3. Transistor Switch',
    badgeText: 'BJT • MOSFET • IGBT',
    shortDesc: 'BJT saturation, Power MOSFET Rds(on) dynamics, IGBT tail current, and inductive load flyback protection.',
    formula: 'P_{sw} = \\frac{1}{2} V_{dc} I_{load} f_{sw} (t_r + t_f)',
    standard: 'IEEE Std 1547',
    icon: '🔀',
    colorHex: '#e3b341',
    activeBg: 'bg-[#161b22] border-[#e3b341]',
    inactiveBg: 'bg-[#161b22] border-[#30363d]',
    badgeBg: 'bg-[#e3b341]/15 text-[#e3b341] border-[#e3b341]/40',
    textHex: 'text-[#e3b341]'
  },
  {
    id: 'scr',
    title: '4. SCR Thyristor',
    badgeText: 'PNPN Gate Latch',
    shortDesc: 'PNPN 4-layer structure, Gate pulse triggering, Latching current (IL), and Holding current (IH).',
    formula: 'I_A \\ge I_L \\; \\text{(Latch)}, \\quad I_A \\le I_H \\; \\text{(Turn OFF)}',
    standard: 'IEEE C37.90',
    icon: '🔥',
    colorHex: '#3fb950',
    activeBg: 'bg-[#161b22] border-[#3fb950]',
    inactiveBg: 'bg-[#161b22] border-[#30363d]',
    badgeBg: 'bg-[#3fb950]/15 text-[#3fb950] border-[#3fb950]/40',
    textHex: 'text-[#3fb950]'
  },
  {
    id: 'controlled',
    title: '5. Phase Control',
    badgeText: 'Controlled Rectifier',
    shortDesc: 'Single-phase & 3-phase 6-Pulse SCR bridge rectifiers with firing angle (α) delay control.',
    formula: 'V_{dc}(\\alpha) = \\frac{3\\sqrt{2}}{\\pi} V_{LL} \\cos\\alpha \\quad (3\\phi \\text{ 6-Pulse})',
    standard: 'IEEE Std 519',
    icon: '🎛️',
    colorHex: '#bc8cff',
    activeBg: 'bg-[#161b22] border-[#bc8cff]',
    inactiveBg: 'bg-[#161b22] border-[#30363d]',
    badgeBg: 'bg-[#bc8cff]/15 text-[#bc8cff] border-[#bc8cff]/40',
    textHex: 'text-[#bc8cff]'
  },
  {
    id: 'pwm',
    title: '6. Pulse Width Modulation',
    badgeText: 'Carrier Modulation',
    shortDesc: 'Single-Phase Half-Bridge SPWM Inverter: Fundamental RMS AC voltage V1(rms) is linearly controlled by modulation index Ma (for Ma ≤ 1.0) with carrier frequency fc and dead-time t_dead.',
    formula: 'V_{1(rms)} = M_a \\cdot \\frac{V_{dc}}{2\\sqrt{2}} \\quad (f_{out} = f_1, \\; f_{sw} = f_c)',
    standard: 'IEC 61800-9-2 / IEEE 519-2022',
    icon: '⚡',
    colorHex: '#f472b6',
    activeBg: 'bg-[#161b22] border-[#f472b6]',
    inactiveBg: 'bg-[#161b22] border-[#30363d]',
    badgeBg: 'bg-[#f472b6]/15 text-[#f472b6] border-[#f472b6]/40',
    textHex: 'text-[#f472b6]'
  }
];

interface PowerSimFoundationLabProps {
  onNavigateToCharger?: () => void;
  onNavigateToOverview?: () => void;
}

const renderTopicIcon = (topicId: string, className = 'w-4 h-4') => {
  switch (topicId) {
    case 'diode':
      return <Zap className={className} />;
    case 'rectifiers':
      return <Activity className={className} />;
    case 'transistor':
      return <Cpu className={className} />;
    case 'scr':
      return <Flame className={className} />;
    case 'controlled':
      return <Sliders className={className} />;
    case 'pwm':
      return <Repeat className={className} />;
    default:
      return <Zap className={className} />;
  }
};

export const PowerSimFoundationLab: React.FC<PowerSimFoundationLabProps> = ({ onNavigateToCharger, onNavigateToOverview }) => {
  const [activeTopic, setActiveTopic] = useState<FoundationTopic | null>(null);
  const [activeMobileTab, setActiveMobileTab] = useState<'controls' | 'schematic' | 'circuit' | 'scope'>('controls');
  const [centerWorkbenchTab, setCenterWorkbenchTab] = useState<'schematic' | 'theory' | 'matrix'>('schematic');
  const [leftControlsTab, setLeftControlsTab] = useState<'params' | 'hardware' | 'faults'>('params');
  const [rightTelemetryTab, setRightTelemetryTab] = useState<'telemetry' | 'iv_curve'>('telemetry');
  const [completedTopics, setCompletedTopics] = useState<Record<FoundationTopic, boolean>>({
    diode: false,
    rectifiers: false,
    transistor: false,
    scr: false,
    controlled: false,
    pwm: false,
  });

  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [timeSpeed, setTimeSpeed] = useState<number>(1.0); // 1.0 = Realtime, 0.5 = Slow, 0.25 = Super Slow, 0.1 = Ultra Slow
  const [time, setTime] = useState<number>(0);

  // --- TOPIC 1: DIODE LAB STATES ---
  const [diodeSubView, setDiodeSubView] = useState<'iv_curve' | 'reverse_recovery'>('iv_curve');
  const [diodeAcVac, setDiodeAcVac] = useState<number>(12); // 0-12V AC Source 50Hz
  const [diodeBias, setDiodeBias] = useState<number>(0.0); // Bias -5V to +1V
  const [diodeLoad, setDiodeLoad] = useState<number>(100); // Load Resistor 10R - 1000R (100R default)
  const [diodeFault, setDiodeFault] = useState<'none' | 'short' | 'open' | 'leaky'>('none');
  const [diodeType, setDiodeType] = useState<'standard' | 'fast' | 'schottky'>('standard');
  const [diodeTemp, setDiodeTemp] = useState<number>(25); // Junction Temp Tj (25°C - 150°C)
  const [diodeFrequency, setDiodeFrequency] = useState<number>(10); // kHz switching frequency

  // --- TOPIC 2: RECTIFIER STATES ---
  const [rectifierSubView, setRectifierSubView] = useState<'standard' | 'transformer_inrush'>('standard');
  const [rectifierType, setRectifierType] = useState<'half' | 'center_tap' | 'full_bridge' | 'three_phase'>('full_bridge');
  const [rectifierLoadType, setRectifierLoadType] = useState<'R' | 'RL' | 'RC'>('RC');
  const [filterCapacitance, setFilterCapacitance] = useState<number>(1000); // uF
  const [filterInductance, setFilterInductance] = useState<number>(100); // mH
  const [rectifierLoad, setRectifierLoad] = useState<number>(50); // Ohms
  const [rectifierVac, setRectifierVac] = useState<number>(110); // VRMS

  // --- TOPIC 3: TRANSISTOR SWITCH STATES ---
  const [transistorType, setTransistorType] = useState<'bjt' | 'mosfet' | 'igbt' | 'sic_mosfet' | 'gan_hemt'>('mosfet');
  const [transistorSubView, setTransistorSubView] = useState<'junction' | 'schematic' | 'miller_plateau' | 'soa_breakdown' | 'double_pulse' | 'spurious_miller' | 'thermal_runaway'>('junction');
  const [gateMode, setGateMode] = useState<'manual' | 'pwm'>('manual');
  const [pwmFreq, setPwmFreq] = useState<number>(10); // kHz
  const [pwmDuty, setPwmDuty] = useState<number>(50); // %
  const [hasFlyback, setHasFlyback] = useState<boolean>(true);
  const [isInductiveLoad, setIsInductiveLoad] = useState<boolean>(false);
  const [gateDriveOn, setGateDriveOn] = useState<boolean>(true);
  const [transistorFault, setTransistorFault] = useState<'none' | 'gate_open'>('none');
  const [transistorTemp, setTransistorTemp] = useState<number>(25); // Tj (25°C - 150°C)
  const [showMillerPlateau, setShowMillerPlateau] = useState<boolean>(true);
  const [transistorCurrent, setTransistorCurrent] = useState<number>(15); // Amps load
  const [busVoltage, setBusVoltage] = useState<number>(400); // Volts DC bus
  const [showCurrentFlow, setShowCurrentFlow] = useState<boolean>(true);
  const [currentVectorMode, setCurrentVectorMode] = useState<'electron' | 'conventional'>('electron');
  const [showMillerModal, setShowMillerModal] = useState<boolean>(false);
  const [showLabReportModal, setShowLabReportModal] = useState<boolean>(false);
  const [showInstantPower, setShowInstantPower] = useState<boolean>(true); // Item 6: P(t) = Vds * Id
  const [activePhysicsHotspot, setActivePhysicsHotspot] = useState<string | null>(null);

  // Derived helper states (per-device datasheet gate drive voltage)
  const [gateDriveV, setGateDriveV] = useState<number>(10.0);
  const [hasHeatsink, setHasHeatsink] = useState<boolean>(true);
  const isPwmMode = gateMode === 'pwm';
  const gateVoltage = gateDriveOn ? gateDriveV : 0.0;

  // --- TOPIC 4: SCR THYRISTOR STATES ---
  const [scrSubView, setScrSubView] = useState<
    | 'sld'
    | 'vi_curve_carrier'
    | 'two_transistor_latch'
    | 'five_turn_on'
    | 'didt_spreading'
    | 'forced_commutation'
    | 'reverse_recovery_tq'
    | 'six_pulse_bridge'
    | 'inverter_regeneration'
    | 'gate_picket_fence'
    | 'classroom_drills'
    | 'snubber_dvdt'
  >('sld');
  const [scrGatePulse, setScrGatePulse] = useState<boolean>(false);
  const [scrAnodeVin, setScrAnodeVin] = useState<number>(120); // V AC RMS
  const [scrLoadRes, setScrLoadRes] = useState<number>(30); // Ohms
  const [scrLatched, setScrLatched] = useState<boolean>(true);
  const [scrFiringAlpha, setScrFiringAlpha] = useState<number>(45); // Deg (0 - 180)
  const [scrGateCurrent, setScrGateCurrent] = useState<number>(85); // mA (10 - 100)
  const [scrFault, setScrFault] = useState<'none' | 'gate_open' | 'scr_short' | 'dv_dt'>('none');
  const [scrTemp, setScrTemp] = useState<number>(25); // Tj (25°C - 125°C)
  const [scrSnubber, setScrSnubber] = useState<boolean>(true); // Snubber protection
  const [scrCommutationTime, setScrCommutationTime] = useState<number>(40); // t_q in us
  const [activeScrExp, setActiveScrExp] = useState<number>(1);
  const [scrExpPrediction, setScrExpPrediction] = useState<string>('');

  // --- TOPIC 5: CONTROLLED RECTIFIERS STATES ---
  const [ctrlRectType, setCtrlRectType] = useState<'1ph_half' | '1ph_full' | '3ph_6pulse'>('3ph_6pulse');
  const [firingAngle, setFiringAngle] = useState<number>(60); // Deg
  const [ctrlLoadType, setCtrlLoadType] = useState<'r' | 'rl' | 'rle'>('rl');
  const [ctrlHasFwd, setCtrlHasFwd] = useState<boolean>(true);
  const [commutationLc, setCommutationLc] = useState<number>(1.5); // Transformer Leakage Inductance L_c in mH
  const [batteryEbat, setBatteryEbat] = useState<number>(48); // Battery Back-EMF in Volts for RLE
  const [ctrlLoadCurrent, setCtrlLoadCurrent] = useState<number>(20); // DC Load Current Idc in A
  const [controlledSubView, setControlledSubView] = useState<
    | 'ccm_dcm_boundary'
    | 'semi_vs_full'
    | 'power_factor_pqs'
    | 'overlap_notching'
    | 'harmonics_fft'
    | 'twelve_pulse'
    | 'inversion_regen'
    | 'dual_converter'
    | 'faults_drift'
    | 'classroom_drills'
    | 'sld'
  >('sld');

  // UI/UX Layout & Zoom State for Phase Control & Special Sub-Labs
  const [forceFullWidthSubLab, setForceFullWidthSubLab] = useState<boolean>(false);
  const [controlledZoom, setControlledZoom] = useState<number>(1.0); // 0.6 to 1.5 zoom level
  const [expandSldView, setExpandSldView] = useState<boolean>(false);
  const { isWorkbenchFullscreen, toggleWorkbenchFullscreen } = useWorkbenchFullscreen();

  // --- TOPIC 6: PULSE WIDTH MODULATION (PWM) STATES ---
  const [pwmSubView, setPwmSubView] = useState<
    'spwm' | 'carrier_lab' | 'grid_tied_pll' | 'llc_resonant' | 'professor_drills'
  >('spwm');
  const [pwmModulationType, setPwmModulationType] = useState<'spwm' | 'svpwm' | 'bipolar' | 'unipolar'>('spwm');
  const [pwmMa, setPwmMa] = useState<number>(0.85); // Modulation Index Ma (0.1 to 1.25)
  const [pwmF1, setPwmF1] = useState<number>(50); // Fundamental Ref Freq f1 in Hz
  const [pwmFc, setPwmFc] = useState<number>(5000); // Carrier Freq fc in Hz
  const pwmMf = Math.round(pwmFc / Math.max(1, pwmF1)); // Strict Mf = fc / f1 invariant
  const [pwmDeadTime, setPwmDeadTime] = useState<number>(1.5); // Dead time t_dead in us
  const [pwmScopeChannel, setPwmScopeChannel] = useState<'all' | 'ref_carrier' | 'gates' | 'vsw' | 'vout' | 'iout'>('all');
  const [pwmSimModelMode, setPwmSimModelMode] = useState<'practical' | 'ideal'>('practical');
  const [pwmFilterL, setPwmFilterL] = useState<number>(2.0); // Filter Inductance Lf in mH
  const [pwmFilterC, setPwmFilterC] = useState<number>(20.0); // Filter Capacitance Cf in uF

  // Rigorous Physics Modeling for Topic 6 (PWM)
  const pwmPhysics = useMemo(() => {
    return calculatePWMPhysics({
      busVoltage,
      modulationType: pwmModulationType,
      ma: pwmMa,
      fc: pwmFc,
      f1: pwmF1,
      deadTimeUs: pwmSimModelMode === 'ideal' ? 0 : pwmDeadTime,
      loadR: rectifierLoad,
      filterL_mH: pwmFilterL,
      filterC_uF: pwmFilterC
    });
  }, [busVoltage, pwmModulationType, pwmMa, pwmFc, pwmF1, pwmDeadTime, pwmSimModelMode, rectifierLoad, pwmFilterL, pwmFilterC]);

  // --- DOMAIN 5: INTERNATIONAL SLD STANDARDS (IEC 60617 / IEEE 315) ---
  const [sldMode, setSldMode] = useState<'schematic' | 'iec60617'>('schematic');
  const [selectedSldSymbol, setSelectedSldSymbol] = useState<string | null>(null);
  const [voltsPerDiv, setVoltsPerDiv] = useState<number>(1.0);
  const [timePerDiv, setTimePerDiv] = useState<number>(1.0);
  const [showChannelA, setShowChannelA] = useState<boolean>(true);
  const [showChannelB, setShowChannelB] = useState<boolean>(true);
  const [showFftMode, setShowFftMode] = useState<boolean>(false);
  const [triggerSync, setTriggerSync] = useState<boolean>(false);
  const [triggerSlope, setTriggerSlope] = useState<'rising' | 'falling'>('rising');
  const [showCursors, setShowCursors] = useState<boolean>(false);
  const [cursor1Pct, setCursor1Pct] = useState<number>(0.25);
  const [cursor2Pct, setCursor2Pct] = useState<number>(0.65);
  const [fuseBlown, setFuseBlown] = useState<boolean>(false);
  const [heatsinkRth, setHeatsinkRth] = useState<number>(1.2); // °C/W heatsink thermal resistance (RthSA)
  const [ambientTemp, setAmbientTemp] = useState<number>(25); // Ambient temp Ta = 25°C across all tabs

  // --- DEDICATED FULLSCREEN SIMULATION ZONE & GUIDED ASSISTANT ---
  const [isSimulationZoneMode, setIsSimulationZoneMode] = useState<boolean>(false);
  const [simZoneStep, setSimZoneStep] = useState<number>(1);
  const [showTheoryDrawer, setShowTheoryDrawer] = useState<boolean>(false);

  const getStepGuide = (topic: FoundationTopic, step: number) => {
    switch (topic) {
      case 'transistor':
        switch (step) {
          case 1:
            return {
              title: 'Step 1: Select Power Transistor Technology',
              desc: 'Choose BJT (NPN Current-Controlled), Power MOSFET (Voltage-Controlled), or IGBT (High-Power Density Hybrid).',
              hint: 'Click BJT, MOSFET, or IGBT button.'
            };
          case 2:
            return {
              title: 'Step 2: Set Operating DC Bus Voltage & Load Current',
              desc: 'Adjust DC Bus Voltage Vdc (12V–600V) and Load Current Ic/Id (0.1A–30A) to establish circuit Q-Point.',
              hint: 'Move DC Bus Voltage and Load Current sliders.'
            };
          case 3:
            return {
              title: 'Step 3: Trigger Base / Gate Drive Signal',
              desc: 'Press & hold "TRIGGER DRIVE" or select PWM Mode to trigger high-frequency switching.',
              hint: 'Press TRIGGER DRIVE button or select PWM Mode.'
            };
          case 4:
            return {
              title: 'Step 4: Inspect Carrier Drift & Output Characteristic Curve',
              desc: 'Observe electron (e-) and hole (h+) drift in 2D Junction and Q-Point transition into Saturation.',
              hint: 'Toggle between 2D Junction and IEC Schematic views.'
            };
          case 5:
            return {
              title: 'Step 5: Analyze Power Losses & Test Fault Injection',
              desc: 'Observe Conduction (Pcond) vs Switching (Psw) losses and test Gate Open Fault behavior.',
              hint: 'Click GATE OPEN FAULT button.'
            };
          default:
            return { title: 'Step 1: Setup Circuit', desc: 'Initialize transistor switch parameters.', hint: 'Adjust controls.' };
        }
      case 'scr':
        switch (step) {
          case 1:
            return {
              title: 'Step 1: Set AC Source Voltage & Load Resistance',
              desc: 'Adjust AC supply RMS voltage (Vac = 120V) and Load Resistance (Rl = 30Ω).',
              hint: 'Move AC Voltage and Load Resistance sliders.'
            };
          case 2:
            return {
              title: 'Step 2: Inject Gate Pulse or Set Firing Angle (α)',
              desc: 'Click "PULSE SCR GATE" or sweep Firing Angle α (0°–180°) to trigger PNPN gate latching.',
              hint: 'Click PULSE SCR GATE or adjust Firing Angle slider.'
            };
          case 3:
            return {
              title: 'Step 3: Observe Latching (IL) vs Holding Current (IH)',
              desc: 'Verify SCR stays latched ON even after Gate pulse drops to zero until current drops below IH = 50mA.',
              hint: 'Watch 4-layer PNPN carrier depletion collapse.'
            };
          case 4:
            return {
              title: 'Step 4: Analyze Anode Waveforms on Oscilloscope',
              desc: 'Examine Anode Voltage (Va) and Anode Current (Ia) switching transients on the scope.',
              hint: 'Inspect Channel A and Channel B waveforms.'
            };
          case 5:
            return {
              title: 'Step 5: Test dv/dt Fault & Snubber Dampening',
              desc: 'Simulate rapid voltage rise dv/dt false turn-on and toggle RC Snubber protection network.',
              hint: 'Click dv/dt FAULT or toggle Snubber Protection.'
            };
          default:
            return { title: 'Step 1: Setup SCR', desc: 'Initialize SCR parameters.', hint: 'Adjust sliders.' };
        }
      case 'diode':
        switch (step) {
          case 1:
            return {
              title: 'Step 1: Select Diode Semiconductor Tech',
              desc: 'Choose Standard PN (1N5408), Fast Recovery (MUR460), or Schottky Barrier (MBR20100).',
              hint: 'Select a diode technology type.'
            };
          case 2:
            return {
              title: 'Step 2: Apply Bias Voltage & Set Junction Temp',
              desc: 'Adjust Bias Voltage from Reverse (-5V) to Forward (+1V) and set Junction Temp Tj.',
              hint: 'Use the DC Bias slider.'
            };
          case 3:
            return {
              title: 'Step 3: Observe Recombination & Depletion Region',
              desc: 'Watch depletion layer collapse under forward bias (Vf > 0.7V) and electron-hole recombination.',
              hint: 'Inspect the 2D junction stage.'
            };
          case 4:
            return {
              title: 'Step 4: Measure Reverse Recovery Time (trr)',
              desc: 'Increase AC switching frequency to observe reverse recovery charge Qrr and Irm peak current.',
              hint: 'Adjust switching frequency slider.'
            };
          case 5:
            return {
              title: 'Step 5: Inject Faults (Short / Open / Leaky)',
              desc: 'Test junction short circuit, open circuit, or reverse leakage breakdown.',
              hint: 'Click Diode Short or Diode Open.'
            };
          default:
            return { title: 'Step 1: Diode Physics', desc: 'Set up diode bias.', hint: 'Use sliders.' };
        }
      case 'rectifiers':
        switch (step) {
          case 1:
            return {
              title: 'Step 1: Select Rectifier Topology',
              desc: 'Choose Half-Wave, Center-Tap, 1-Phase Bridge, or 3-Phase 6-Diode Bridge.',
              hint: 'Click a rectifier topology button.'
            };
          case 2:
            return {
              title: 'Step 2: Configure Output Load Filter',
              desc: 'Switch between Pure Resistive (R), Inductive (RL), and Capacitor Filtered (RC).',
              hint: 'Select R, RL, or RC filter type.'
            };
          case 3:
            return {
              title: 'Step 3: Adjust AC Supply Voltage & Capacitance',
              desc: 'Set AC Input RMS voltage (Vac) and Filter Capacitance (C in µF).',
              hint: 'Use Vac and Filter Capacitance sliders.'
            };
          case 4:
            return {
              title: 'Step 4: Measure DC Output & Ripple Voltage',
              desc: 'Observe rectified output Vdc = 0.636 * Vm and AC ripple voltage Vr(rms) on scope.',
              hint: 'Examine oscilloscope waveforms.'
            };
          case 5:
            return {
              title: 'Step 5: Inspect Diode Conduction Sequencing',
              desc: 'Observe alternating diode pair conduction (D1-D4 vs D2-D3) in 100% IEC 60617 schematic.',
              hint: 'Toggle between Schematic and 2D Junction view.'
            };
          default:
            return { title: 'Step 1: Rectifiers', desc: 'Select topology.', hint: 'Click button.' };
        }
      case 'controlled':
        switch (step) {
          case 1:
            return {
              title: 'Step 1: Select Controlled Converter Topology',
              desc: 'Select 1-Phase Half-Controlled, 1-Phase Full Bridge, or 3-Phase 6-Pulse SCR Converter.',
              hint: 'Click topology button.'
            };
          case 2:
            return {
              title: 'Step 2: Adjust Firing Angle Delay (α)',
              desc: 'Sweep firing angle α from 0° to 180° to control output DC voltage: Vdc(α) = Vdc0 * cos(α).',
              hint: 'Move Firing Angle α slider.'
            };
          case 3:
            return {
              title: 'Step 3: Select Load Type (R, RL, or Battery RLE)',
              desc: 'Observe continuous vs discontinuous current mode with inductive load and Back-EMF battery.',
              hint: 'Select R, RL, or RLE load type.'
            };
          case 4:
            return {
              title: 'Step 4: Observe Commutation Overlap Angle (γ)',
              desc: 'Increase transformer leakage inductance Lc to view source commutation overlap.',
              hint: 'Adjust Source Inductance Lc slider.'
            };
          case 5:
            return {
              title: 'Step 5: Analyze Harmonic Spectrum & Inverter Mode',
              desc: 'Sweep α > 90° under RLE load to observe regenerative inverter operation.',
              hint: 'Increase α past 90° and view Harmonic Spectrum.'
            };
          default:
            return { title: 'Step 1: Phase Control', desc: 'Select converter type.', hint: 'Click button.' };
        }
      case 'pwm':
        switch (step) {
          case 1:
            return {
              title: 'Step 1: Configure Fundamental & Carrier Frequencies',
              desc: 'Set fundamental AC frequency f1 (50 Hz) and high-frequency triangle carrier fc (5 kHz) to establish the carrier ratio mf = fc / f1.',
              hint: 'Adjust Fundamental f1 and Carrier fc sliders.'
            };
          case 2:
            return {
              title: 'Step 2: Linear Modulation Depth & AC Output Synthesis',
              desc: 'Sweep Modulation Index Ma (0.10 to 1.00) to linearly control fundamental RMS AC voltage: V1(rms) = Ma · (Vdc / 2√2).',
              hint: 'Move Modulation Index Ma slider within linear zone (Ma ≤ 1.0).'
            };
          case 3:
            return {
              title: 'Step 3: Dead-Time Blanking Gap & Shoot-Through Defense',
              desc: 'Adjust dead-time t_dead (0.0 to 5.0 µs). Observe that t_dead = 0 causes dangerous cross-conduction shoot-through across the DC rail.',
              hint: 'Move Dead-Time slider and observe warning if set to 0.0 µs.'
            };
          case 4:
            return {
              title: 'Step 4: Overmodulation & Square-Wave Saturation',
              desc: 'Increase Ma > 1.0 to observe pulse-dropping near sine peaks and convergence toward the square-wave limit (4/π)·Vdc / 2√2.',
              hint: 'Push Ma past 1.0 to enter Overmodulation mode.'
            };
          case 5:
            return {
              title: 'Step 5: Master Inverter Dynamics with Classroom Drills',
              desc: 'Switch to Professor Classroom Drills to test IEEE 519 harmonic elimination, dead-time error calculation, and export your accredited PDF certificate.',
              hint: 'Click "🎓 PROFESSOR CLASSROOM DRILLS" button in sub-views.'
            };
          default:
            return { title: 'Step 1: Pulse Width Modulation', desc: 'Configure SPWM parameters.', hint: 'Adjust sliders.' };
        }
    }
  };

  // Unified Simulation Input Params & Single Source of Truth State
  const simInputParams: SimulationInputParams = useMemo(() => ({
    topic: activeTopic ?? 'diode',
    ambientTemp,
    heatsinkRthSA: heatsinkRth,
    hasHeatsink,
    diodeType,
    diodeAcVac,
    diodeBias,
    diodeLoad,
    diodeFault,
    diodeFrequencyKhz: diodeFrequency,
    rectifierType,
    rectifierLoadType,
    rectifierVac,
    rectifierLoad,
    filterCapacitanceUf: filterCapacitance,
    transistorType,
    busVoltage,
    transistorCurrent,
    gateDriveOn,
    gateDriveV,
    gateMode,
    pwmFreqHz: pwmFreq,
    pwmDutyPct: pwmDuty,
    transistorFault,
    scrAnodeVin,
    scrLoadRes,
    scrFiringAlpha,
    scrGateCurrentMa: scrGateCurrent,
    scrSnubber,
    scrFault,
    ctrlRectType,
    firingAngle,
    ctrlLoadType,
    ctrlHasFwd,
    ctrlLoadCurrent,
    pwmModulationType,
    pwmMa,
    pwmF1,
    pwmFc,
    pwmDeadTimeUs: pwmDeadTime,
  }), [
    activeTopic, ambientTemp, heatsinkRth, hasHeatsink,
    diodeType, diodeAcVac, diodeBias, diodeLoad, diodeFault, diodeFrequency,
    rectifierType, rectifierLoadType, rectifierVac, rectifierLoad, filterCapacitance,
    transistorType, busVoltage, transistorCurrent, gateDriveOn, gateDriveV, gateMode, pwmFreq, pwmDuty, transistorFault,
    scrAnodeVin, scrLoadRes, scrFiringAlpha, scrGateCurrent, scrSnubber, scrFault,
    ctrlRectType, firingAngle, ctrlLoadType, ctrlHasFwd, ctrlLoadCurrent,
    pwmModulationType, pwmMa, pwmF1, pwmFc, pwmDeadTime
  ]);

  const [simState, setSimState] = useState<SimulationState>(() => createInitialSimulationState(simInputParams));
  const simInputRef = useRef<SimulationInputParams>(simInputParams);
  simInputRef.current = simInputParams;

  // Synchronously recompute liveSimState whenever params change so all panels stay 100% consistent even when paused
  const liveSimState = useMemo(
    () => advanceSimulationState(simState, simInputParams, 1e-6),
    [simState, simInputParams]
  );

  // Animation Loop with Slow Motion Speed Multiplier & Event-Driven Hybrid Solver
  const requestRef = useRef<number | null>(null);
  useEffect(() => {
    let lastTime = performance.now();
    const animate = (now: number) => {
      if (isPlaying) {
        const delta = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
        const dtSim = delta * timeSpeed;
        setTime((prev) => prev + dtSim);
        setSimState((prev) => advanceSimulationState(prev, simInputRef.current, dtSim));
      }
      lastTime = now;
      requestRef.current = requestAnimationFrame(animate);
    };
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, timeSpeed]);

  // Handle Mark as Completed
  const toggleTopicCompletion = (topic: FoundationTopic) => {
    setCompletedTopics((prev) => ({
      ...prev,
      [topic]: !prev[topic]
    }));
  };

  const completedCount = Object.values(completedTopics).filter(Boolean).length;
  const progressPct = (completedCount / 6) * 100;
  const goldenSuite = useMemo(() => runGoldenRegressionSuite(), []);

  // Phase 3: Guided Lab Missions ("Predict -> Run -> Verify")
  const labMission = useMemo(() => {
    switch (activeTopic) {
      case 'diode':
        return {
          title: 'Reverse Recovery Loss Hunt',
          goal: 'Select Fast/Schottky diode at F_sw >= 40 kHz with zero faults.',
          passed: (diodeType === 'fast' || diodeType === 'schottky') && diodeFrequency >= 40 && diodeFault === 'none'
        };
      case 'rectifiers':
        return {
          title: 'Low-Ripple DC Bus Design',
          goal: 'Use Full-Bridge or 3-Ph Bridge with RC filter (C >= 1500 uF).',
          passed: (rectifierType === 'full_bridge' || rectifierType === 'three_phase') && rectifierLoadType === 'RC' && filterCapacitance >= 1500
        };
      case 'transistor':
        return {
          title: 'Wide-Bandgap Switching Edge',
          goal: 'Run PWM Drive on SiC MOSFET or GaN HEMT at V_DC >= 300V.',
          passed: (transistorType === 'sic_mosfet' || transistorType === 'gan_hemt') && gateDriveOn && gateMode === 'pwm' && busVoltage >= 300 && transistorFault === 'none'
        };
      case 'scr':
        return {
          title: 'Phase-Controlled Latching',
          goal: 'Fire healthy SCR with I_G >= 50 mA, alpha >= 60 deg & Snubber ON.',
          passed: scrGateCurrent >= 50 && scrFiringAlpha >= 60 && scrFault === 'none' && scrSnubber
        };
      case 'controlled':
        return {
          title: 'Freewheeling Diode Protection',
          goal: 'Set 1-Ph Full or 3-Ph 6-Pulse RL load with FWD ON & alpha >= 45 deg.',
          passed: (ctrlRectType === '1ph_full' || ctrlRectType === '3ph_6pulse') && ctrlLoadType === 'rl' && ctrlHasFwd && firingAngle >= 45
        };
      case 'pwm':
        return {
          title: 'Linear SPWM / SVPWM Modulation',
          goal: 'Operate in linear region (0.75 <= Ma <= 1.00) with fc >= 5 kHz.',
          passed: pwmMa >= 0.75 && pwmMa <= 1.0 && pwmFc >= 5000
        };
      default:
        return null;
    }
  }, [
    activeTopic, diodeType, diodeFrequency, diodeFault,
    rectifierType, rectifierLoadType, filterCapacitance,
    transistorType, gateDriveOn, gateMode, busVoltage, transistorFault,
    scrGateCurrent, scrFiringAlpha, scrFault, scrSnubber,
    ctrlRectType, ctrlLoadType, ctrlHasFwd, firingAngle,
    pwmMa, pwmFc
  ]);

  useEffect(() => {
    if (activeTopic && labMission?.passed && !completedTopics[activeTopic]) {
      setCompletedTopics((prev) => ({ ...prev, [activeTopic]: true }));
    }
  }, [activeTopic, labMission?.passed, completedTopics]);

  // Phase 4: Universal Waveform CSV Export & Print-Ready Engineering Lab Report
  const exportScopeWaveformCSV = () => {
    if (!activeTopic) return;
    const samples = 200;
    const rows: string[] = [
      `# Power Electronics Principles - ${activeMeta.title}`,
      `# Exported: ${new Date().toISOString()}`,
      `# Mission: ${labMission ? `${labMission.title} (${labMission.passed ? 'VERIFIED' : 'IN PROGRESS'})` : 'N/A'}`,
      'sample_index,time_ms,ch1_input,ch2_output'
    ];
    const winMs = activeTopic === 'pwm'
      ? (1000 / Math.max(1, pwmF1))
      : activeTopic === 'transistor' && gateMode === 'pwm'
        ? (4 / Math.max(1, pwmFreq))
        : 20.0;

    for (let i = 0; i < samples; i++) {
      const frac = i / (samples - 1);
      const tMs = frac * winMs;
      const theta = frac * 2 * Math.PI;
      let ch1 = 0;
      let ch2 = 0;

      if (activeTopic === 'diode') {
        const vPeak = diodeAcVac * Math.SQRT2;
        ch1 = vPeak * Math.sin(theta);
        const vf = diodeType === 'schottky' ? 0.35 : 0.7;
        ch2 = diodeFault === 'open' ? 0 : diodeFault === 'short' ? ch1 : (ch1 > vf ? ch1 - vf : 0);
      } else if (activeTopic === 'rectifiers') {
        const vPeak = rectifierVac * Math.SQRT2;
        ch1 = vPeak * Math.sin(theta);
        const raw = rectifierType === 'half' ? Math.max(0, ch1) : Math.abs(ch1);
        const rippleFloor = rectifierLoadType === 'RC' ? vPeak * Math.max(0.55, 1 - 300 / Math.max(200, filterCapacitance)) : 0;
        ch2 = Math.max(rippleFloor, raw - 1.4);
      } else if (activeTopic === 'transistor') {
        const isOn = gateDriveOn && (gateMode === 'manual' || (frac * 4) % 1 < 0.5);
        ch1 = isOn ? 0.5 : busVoltage;
        ch2 = isOn ? transistorCurrent : 0;
      } else if (activeTopic === 'scr') {
        const vPeak = scrAnodeVin * Math.SQRT2;
        ch1 = vPeak * Math.sin(theta);
        const deg = frac * 360;
        const conducting = scrFault === 'scr_short' || (scrFault !== 'gate_open' && deg >= scrFiringAlpha && deg <= 180);
        ch2 = conducting ? Math.max(0, ch1 - 1.2) : 0;
      } else if (activeTopic === 'controlled') {
        const vPeak = 230 * Math.SQRT2;
        ch1 = vPeak * Math.sin(theta);
        const deg = frac * 360;
        const alphaRad = (firingAngle * Math.PI) / 180;
        const conducting = deg >= firingAngle && (ctrlHasFwd ? deg <= 180 : deg <= 180 + firingAngle * 0.4);
        ch2 = ctrlRectType === '3ph_6pulse'
          ? vPeak * 1.35 * Math.cos(alphaRad)
          : conducting ? ch1 : 0;
      } else if (activeTopic === 'pwm') {
        ch1 = pwmMa * Math.sin(theta);
        const carrier = 2 * Math.abs(2 * ((frac * Math.max(5, Math.round(pwmFc / Math.max(1, pwmF1)))) % 1) - 1) - 1;
        ch2 = ch1 >= carrier ? busVoltage : -busVoltage;
      }

      rows.push(`${i},${tMs.toFixed(4)},${ch1.toFixed(3)},${ch2.toFixed(3)}`);
    }

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pe_lab_${activeTopic}_waveform.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportEngineeringReport = () => {
    if (!activeTopic) return;
    const summaryRows: Array<[string, string]> = [
      ['Simulator Module', activeMeta.title],
      ['Guided Mission', labMission ? `${labMission.title} — ${labMission.passed ? 'VERIFIED' : 'IN PROGRESS'}` : 'N/A'],
      ['Mission Criteria', labMission ? labMission.goal : 'N/A'],
      ['Completed Modules', `${completedCount} / 6 (${progressPct.toFixed(0)}%)`]
    ];
    if (activeTopic === 'diode') {
      summaryRows.push(['Diode Technology', diodeType.toUpperCase()], ['AC Source', `${diodeAcVac} V RMS`], ['Switching Freq', `${diodeFrequency} kHz`], ['Load Resistance', `${diodeLoad} Ohm`], ['Junction Temp (Tj)', `${diodeTemp} C`]);
    } else if (activeTopic === 'rectifiers') {
      summaryRows.push(['Topology', rectifierType], ['AC Input', `${rectifierVac} V RMS`], ['Load Type', rectifierLoadType], ['Filter Cap', `${filterCapacitance} uF`], ['Load Resistance', `${rectifierLoad} Ohm`]);
    } else if (activeTopic === 'transistor') {
      summaryRows.push(['Switch Technology', transistorType.toUpperCase()], ['DC Bus Voltage', `${busVoltage} V`], ['Load Current', `${transistorCurrent} A`], ['Gate Drive', `${gateDriveOn ? 'ON' : 'OFF'} (${gateMode.toUpperCase()})`], ['Junction Temp (Tj)', `${transistorTemp} C`]);
    } else if (activeTopic === 'scr') {
      summaryRows.push(['Anode Input', `${scrAnodeVin} V RMS`], ['Firing Angle (alpha)', `${scrFiringAlpha} deg`], ['Gate Current (IG)', `${scrGateCurrent} mA`], ['Snubber Protection', scrSnubber ? 'ENABLED' : 'DISABLED'], ['Junction Temp (Tj)', `${scrTemp} C`]);
    } else if (activeTopic === 'controlled') {
      summaryRows.push(['Converter Topology', ctrlRectType], ['Firing Angle (alpha)', `${firingAngle} deg`], ['Load Type', ctrlLoadType.toUpperCase()], ['Freewheeling Diode', ctrlHasFwd ? 'ON' : 'OFF'], ['DC Load Current', `${ctrlLoadCurrent} A`]);
    } else if (activeTopic === 'pwm') {
      summaryRows.push(['Modulation Strategy', pwmModulationType.toUpperCase()], ['Modulation Index (Ma)', pwmMa.toFixed(2)], ['Fundamental Freq (f1)', `${pwmF1} Hz`], ['Carrier Freq (fc)', `${pwmFc} Hz`], ['Dead Time', `${pwmDeadTime} us`], ['DC Bus Voltage', `${busVoltage} V`]);
    }

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>PE Lab Report - ${activeMeta.title}</title>
<style>
  body { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; background: #0b0f17; color: #e2e8f0; margin: 32px; }
  .card { max-width: 760px; margin: 0 auto; background: #111827; border: 1px solid #334155; border-radius: 12px; padding: 24px; }
  h1 { margin: 0 0 6px; font-size: 20px; color: #38bdf8; }
  .meta { font-size: 12px; color: #94a3b8; margin-bottom: 18px; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid #1e293b; }
  th { color: #94a3b8; width: 42%; }
  td { color: #f8fafc; font-weight: 700; }
  @media print { body { background: #fff; color: #0f172a; } .card { background: #fff; border-color: #cbd5e1; } td { color: #0f172a; } }
</style>
</head>
<body>
  <div class="card">
    <h1>Power Electronics Principles — Engineering Lab Report</h1>
    <div class="meta">Generated: ${new Date().toLocaleString()}</div>
    <table>
      ${summaryRows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}
    </table>
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pe_lab_${activeTopic}_report.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Render Canvas Waveforms & IV Curves
  const ivCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const scopeCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Draw IV Curve or Characteristic plot based on activeTopic
    const canvas = ivCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = '#21262d';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Axes
    const zeroX = w * 0.4;
    const zeroY = h * 0.7;

    ctx.strokeStyle = '#484f58';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, zeroY);
    ctx.lineTo(w, zeroY); // V axis
    ctx.moveTo(zeroX, 0);
    ctx.lineTo(zeroX, h); // I axis
    ctx.stroke();

    ctx.fillStyle = '#8b949e';
    ctx.font = '10px monospace';
    ctx.fillText('V', w - 15, zeroY - 5);
    ctx.fillText('I', zeroX + 5, 12);

    if (activeTopic === 'diode') {
      // Temperature dependent forward drop: Vf(Tj) = Vf25 - 2.1mV/°C * (Tj - 25)
      const baseKnee = diodeType === 'schottky' ? 0.38 : diodeType === 'fast' ? 1.05 : 0.70;
      const kneeV = Math.max(0.1, baseKnee - 0.0021 * (diodeTemp - 25));

      // Draw Diode Exponential IV Curve
      ctx.strokeStyle = diodeType === 'schottky' ? '#3fb950' : diodeType === 'fast' ? '#39c5cf' : '#e3b341';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      
      for (let px = 0; px < w; px++) {
        const v = (px - zeroX) / 25; // Scale: 25px = 1V
        let i = 0;

        if (diodeFault === 'short') {
          i = v * 50; // Linear resistor line through origin
        } else if (diodeFault === 'open') {
          i = 0; // Flat line
        } else if (diodeFault === 'leaky' && v < 0) {
          i = v * 10 * (1 + (diodeTemp - 25) * 0.02); // Leakage increases with temp
        } else if (v > 0) {
          // Exponential forward curve
          i = 0.001 * (Math.exp(v / (kneeV * 0.35)) - 1);
        } else {
          // Reverse leakage current doubling every 10°C rise
          const leakFactor = Math.pow(2, (diodeTemp - 25) / 10);
          i = -0.005 * leakFactor;
        }

        const py = zeroY - i * 15;
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Operating Point Marker calculation
      const instantVin = Math.sin(time * 5) * (diodeAcVac * Math.SQRT2) + diodeBias;
      let currentVDd = instantVin;
      let currentIDd = 0;

      if (diodeFault === 'short') {
        currentVDd = 0;
        currentIDd = instantVin / diodeLoad;
      } else if (diodeFault === 'open') {
        currentVDd = instantVin;
        currentIDd = 0;
      } else if (instantVin > kneeV) {
        currentVDd = kneeV + (instantVin - kneeV) * 0.03;
        currentIDd = (instantVin - kneeV) / diodeLoad;
      } else if (instantVin < 0 && diodeFault === 'leaky') {
        currentVDd = instantVin;
        currentIDd = instantVin / (diodeLoad + 200); // Leakage current
      } else {
        currentVDd = instantVin;
        currentIDd = 0;
      }

      const opX = zeroX + currentVDd * 25;
      const opY = zeroY - currentIDd * 15;

      ctx.fillStyle = '#f85149';
      ctx.beginPath();
      ctx.arc(Math.max(10, Math.min(w - 10, opX)), Math.max(10, Math.min(h - 10, opY)), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(`Q-Point (${diodeType.toUpperCase()}, Tj=${diodeTemp}°C): (${currentVDd.toFixed(2)}V, ${(currentIDd * 1000).toFixed(1)}mA)`, Math.min(w - 220, Math.max(10, opX + 10)), Math.max(20, Math.min(h - 15, opY - 10)));

    } else if (activeTopic === 'rectifiers' || activeTopic === 'controlled') {
      // Draw Transfer Curve Vdc vs Load or Alpha
      ctx.strokeStyle = '#58a6ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();

      if (activeTopic === 'controlled') {
        // Vdc vs Alpha curve: Vdc(alpha) = Vdc0 * cos(alpha)
        const vdc0 = ctrlRectType === '3ph_6pulse' ? (3 * Math.sqrt(2) / Math.PI) * 415 : (2 * Math.sqrt(2) / Math.PI) * 230;
        for (let px = 0; px < w; px++) {
          const deg = (px / w) * 180;
          const rad = (deg * Math.PI) / 180;
          const vdcVal = vdc0 * Math.cos(rad);
          const py = zeroY - (vdcVal / vdc0) * (h * 0.4);
          if (px === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Operating point marker for current firing angle
        const curX = (firingAngle / 180) * w;
        const curRad = (firingAngle * Math.PI) / 180;
        const curVdc = vdc0 * Math.cos(curRad);
        const curY = zeroY - (curVdc / vdc0) * (h * 0.4);

        ctx.fillStyle = '#f85149';
        ctx.beginPath();
        ctx.arc(curX, curY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`α=${firingAngle}°, Vdc=${curVdc.toFixed(1)}V`, Math.min(w - 120, curX + 8), curY - 8);
      } else {
        // Rectifier Ripple Factor vs Filter Parameter Curve
        const isCap = rectifierLoadType === 'RC';
        const baseRipple = rectifierType === 'three_phase' ? 4.2 : rectifierType === 'half' ? 121 : 48;

        for (let px = 0; px < w; px++) {
          const param = isCap ? (px / w) * 2000 : (px / w) * 500;
          const ripPct = isCap
            ? baseRipple / (1 + param * 0.003)
            : baseRipple / (1 + param * 0.01);
          const py = h - 20 - (ripPct / 130) * (h - 40);
          if (px === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const curVal = isCap ? filterCapacitance : filterInductance;
        const curX = isCap ? (filterCapacitance / 2000) * w : (filterInductance / 500) * w;
        const ripPct = isCap
          ? baseRipple / (1 + filterCapacitance * 0.003)
          : baseRipple / (1 + filterInductance * 0.01);
        const curY = h - 20 - (ripPct / 130) * (h - 40);

        ctx.fillStyle = '#f85149';
        ctx.beginPath();
        ctx.arc(Math.max(10, Math.min(w - 10, curX)), Math.max(10, Math.min(h - 10, curY)), 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px monospace';
        ctx.fillText(`${isCap ? `C=${filterCapacitance}uF` : `L=${filterInductance}mH`}, Ripple=${ripPct.toFixed(1)}%`, Math.min(w - 160, Math.max(10, curX + 8)), Math.max(20, curY - 8));
      }

    } else if (activeTopic === 'transistor') {
      const isCon = gateDriveOn && transistorFault !== 'gate_open';
      const isFet = transistorType === 'mosfet' || transistorType === 'sic_mosfet' || transistorType === 'gan_hemt';
      const isIgbt = transistorType === 'igbt';
      const isBjt = transistorType === 'bjt';

      // Scaling factors
      const maxV = isBjt ? 12 : 25; // max volts displayed on canvas
      const maxI = isBjt ? 6 : 30; // max amps displayed on canvas
      const scaleX = (w - zeroX - 35) / maxV;
      const scaleY = (zeroY - 25) / maxI;

      // Draw Region Background Highlights
      if (isFet || isIgbt) {
        // Ohmic / Triode region subtle highlight
        const ohmicW = Math.min(6 * scaleX, (w - zeroX) * 0.28);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.05)';
        ctx.fillRect(zeroX, 15, ohmicW, zeroY - 15);
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 8px monospace';
        ctx.fillText('OHMIC / LINEAR', zeroX + 4, 25);

        // Saturation / Active region label
        ctx.fillStyle = '#d2a8ff';
        ctx.font = 'bold 8px monospace';
        ctx.fillText(isIgbt ? 'ACTIVE REGION (Bipolar Injection)' : 'SATURATION / PINCH-OFF (Vds ≥ Vgs - Vth)', zeroX + ohmicW + 10, 25);
      } else {
        // BJT Saturation region box
        ctx.fillStyle = 'rgba(63, 185, 80, 0.08)';
        ctx.fillRect(zeroX, 15, 2.0 * scaleX, zeroY - 15);
        ctx.fillStyle = '#3fb950';
        ctx.font = 'bold 8px monospace';
        ctx.fillText('SAT (Vce < 0.7V)', zeroX + 3, 25);
        ctx.fillStyle = '#8b949e';
        ctx.font = 'bold 8px monospace';
        ctx.fillText('ACTIVE REGION (Ic = β · Ib, Early Effect VA=100V)', zeroX + 2.2 * scaleX + 10, 25);
      }
      ctx.fillStyle = '#6e7681';
      ctx.font = '8px monospace';
      ctx.fillText('CUTOFF (Vdrive=0, I=0)', zeroX + (maxV * 0.45) * scaleX, zeroY - 4);

      if (isBjt) {
        // --- 1. BJT EBERS-MOLL WITH EARLY VOLTAGE (VA = 100V) ---
        const baseCurrents = [20, 40, 60, 80, 100]; // Ib in mA
        const beta = 50;
        const vEarly = 100; // Early voltage (V)

        baseCurrents.forEach((ib) => {
          const isHighest = ib === 100;
          ctx.strokeStyle = isHighest ? '#3fb950' : '#484f58';
          ctx.lineWidth = isHighest ? 2 : 1;
          ctx.beginPath();

          for (let px = zeroX; px < w - 10; px++) {
            const vce = Math.max(0, (px - zeroX) / scaleX);
            // Continuous physical equation: Ic = beta*Ib * tanh(Vce / 0.35) * (1 + Vce / VA)
            const ibA = ib / 1000;
            const ic = beta * ibA * Math.tanh(vce / 0.35) * (1 + vce / vEarly);
            const py = zeroY - ic * scaleY;
            if (px === zeroX) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Curve label at right
          ctx.fillStyle = isHighest ? '#3fb950' : '#8b949e';
          ctx.font = '8px monospace';
          const endIc = beta * (ib / 1000) * Math.tanh(maxV / 0.35) * (1 + maxV / vEarly);
          ctx.fillText(`Ib=${ib}mA`, w - 48, zeroY - endIc * scaleY - 2);
        });

      } else if (isIgbt) {
        // --- 2. IGBT OUTPUT CHARACTERISTICS (PIN KNEE + BIPOLAR MODULATION) ---
        const vGateArray = [8, 10, 12, 14, 16]; // Vge (V)
        const vTh = 5.0; // IGBT Vge threshold
        const vKnee = 0.85; // Built-in PIN diode knee potential (V)

        vGateArray.forEach((vge) => {
          const isHighest = vge === 16;
          ctx.strokeStyle = isHighest ? '#f59e0b' : '#484f58';
          ctx.lineWidth = isHighest ? 2 : 1;
          ctx.beginPath();

          const vov = Math.max(0, vge - vTh);
          const kn = 0.35; // transconductance parameter

          for (let px = zeroX; px < w - 10; px++) {
            const vce = Math.max(0, (px - zeroX) / scaleX);
            let ic = 0;
            if (vce > vKnee && vov > 0) {
              const vEff = vce - vKnee;
              if (vEff < vov) {
                // Ohmic / Triode region with PIN forward knee
                ic = kn * (vov * vEff - 0.5 * vEff * vEff) * (1 + 0.015 * vEff);
              } else {
                // Saturation / Active Bipolar injection
                ic = 0.5 * kn * (vov * vov) * (1 + 0.02 * (vEff - vov));
              }
            }
            const py = zeroY - ic * scaleY;
            if (px === zeroX) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Label
          ctx.fillStyle = isHighest ? '#f59e0b' : '#8b949e';
          ctx.font = '8px monospace';
          const maxEff = Math.max(0, maxV - vKnee);
          const endIc = vov > 0 ? (0.5 * kn * (vov * vov) * (1 + 0.02 * Math.max(0, maxEff - vov))) : 0;
          ctx.fillText(`Vge=${vge}V`, w - 48, zeroY - endIc * scaleY - 2);
        });

      } else {
        // --- 3. POWER MOSFET / SiC / GaN (SHICHMAN-HODGES CONTINUOUS PARABOLIC MODEL) ---
        const isSiC = transistorType === 'sic_mosfet';
        const isGaN = transistorType === 'gan_hemt';

        const vGateArray = isGaN
          ? [2, 3, 4, 5, 6]
          : isSiC
          ? [10, 12, 14, 16, 18]
          : [4, 6, 8, 10, 12];
        const vTh = isGaN ? 1.4 : isSiC ? 2.5 : 3.5;
        const kn = isGaN ? 1.4 : isSiC ? 0.75 : 0.40; // Transconductance parameter
        const lambda = isGaN ? 0.008 : isSiC ? 0.005 : 0.015; // Channel-length modulation

        // Draw Pinch-off Parabolic Boundary: Vds = Vgs - Vth
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let px = zeroX; px < w - 60; px++) {
          const vds = (px - zeroX) / scaleX;
          const idBoundary = 0.5 * kn * (vds * vds);
          if (idBoundary <= maxI) {
            const py = zeroY - idBoundary * scaleY;
            if (px === zeroX) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '7px monospace';
        ctx.fillText('Pinch-off Locus: Vds = Vgs - Vth', zeroX + 3.5 * scaleX, zeroY - 22 * scaleY);

        vGateArray.forEach((vgs) => {
          const isHighest = vgs === vGateArray[vGateArray.length - 1];
          ctx.strokeStyle = isHighest ? (isGaN ? '#34d399' : isSiC ? '#38bdf8' : '#d2a8ff') : '#484f58';
          ctx.lineWidth = isHighest ? 2 : 1;
          ctx.beginPath();

          const vov = Math.max(0, vgs - vTh);
          for (let px = zeroX; px < w - 10; px++) {
            const vds = Math.max(0, (px - zeroX) / scaleX);
            let id = 0;
            if (vov > 0) {
              if (vds < vov) {
                // Triode / Linear / Ohmic: Id = kn * [(Vgs-Vth)*Vds - 0.5*Vds^2] * (1 + lambda*Vds)
                id = kn * (vov * vds - 0.5 * vds * vds) * (1 + lambda * vds);
              } else {
                // Saturation / Pinch-off: Id = 0.5 * kn * (Vgs-Vth)^2 * (1 + lambda*Vds)
                id = 0.5 * kn * (vov * vov) * (1 + lambda * vds);
              }
            }
            const py = zeroY - id * scaleY;
            if (px === zeroX) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Label
          ctx.fillStyle = isHighest ? (isGaN ? '#34d399' : isSiC ? '#38bdf8' : '#d2a8ff') : '#8b949e';
          ctx.font = '8px monospace';
          const endId = vov > 0 ? 0.5 * kn * (vov * vov) * (1 + lambda * maxV) : 0;
          ctx.fillText(`Vgs=${vgs}V`, w - 48, zeroY - endId * scaleY - 2);
        });
      }

      // --- 4. DYNAMIC DC LOAD LINE ---
      // Load Line equation: Id = (Vdd - Vds) / RL
      // where Vdd corresponds to bus voltage representation and RL is load resistance
      const targetI = isBjt ? (transistorCurrent > 5 ? 5 : transistorCurrent) : transistorCurrent;
      const vSupplyPlot = maxV * 0.85; // Canvas normalized Vdc supply endpoint
      const iMaxPlot = Math.min(maxI * 0.9, targetI * 1.3);

      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      // From (Vds=0, Id=iMaxPlot) to (Vds=vSupplyPlot, Id=0)
      const loadLineStartX = zeroX;
      const loadLineStartY = zeroY - iMaxPlot * scaleY;
      const loadLineEndX = zeroX + vSupplyPlot * scaleX;
      const loadLineEndY = zeroY;
      ctx.moveTo(loadLineStartX, loadLineStartY);
      ctx.lineTo(loadLineEndX, loadLineEndY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Load line label
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 8px monospace';
      ctx.fillText(`DC LOAD LINE (RL = ${((busVoltage / Math.max(1, targetI))).toFixed(1)}Ω)`, loadLineStartX + 12, loadLineStartY + 14);

      // --- 5. REAL-TIME SWITCHING Q-POINT TRAJECTORY ---
      // If gate is ON: Q-Point is at on-state intersection (low Vds, high Id)
      // If gate is OFF: Q-Point is at cutoff (Vds = Vsupply, Id = 0)
      const rdsOnEstimate = isBjt ? 0.25 : transistorType === 'gan_hemt' ? 0.015 : transistorType === 'sic_mosfet' ? 0.025 : transistorType === 'igbt' ? 0.08 : 0.05;
      const qOnV = isBjt ? 0.35 : isIgbt ? 1.4 : targetI * rdsOnEstimate;
      const qOnI = isBjt ? targetI : targetI;

      const qV = isCon ? qOnV : vSupplyPlot;
      const qI = isCon ? qOnI : 0;
      const qLoss = qV * qI;

      const qX = zeroX + qV * scaleX;
      const qY = zeroY - qI * scaleY;

      // Draw switching trajectory dotted path
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(zeroX + qOnV * scaleX, zeroY - qOnI * scaleY);
      ctx.lineTo(loadLineEndX, loadLineEndY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Q-point halo and center
      ctx.fillStyle = isCon ? (qV < 1.0 ? '#3fb950' : '#f59e0b') : '#6e7681';
      ctx.beginPath();
      ctx.arc(qX, qY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner pulsating core
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(qX, qY, 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Q-Point Text Badge
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      const qStateLabel = isCon ? (qV < 1.0 ? 'ON (SAT/OHMIC)' : 'ACTIVE') : 'OFF (CUTOFF)';
      const qText = `Q: ${qStateLabel} | V=${isCon ? qV.toFixed(2) : busVoltage.toFixed(0)}V, I=${qI.toFixed(1)}A | P=${qLoss.toFixed(1)}W`;
      ctx.fillText(
        qText,
        Math.min(w - 230, Math.max(zeroX + 10, isCon ? qX + 12 : qX - 220)),
        Math.max(30, isCon ? qY - 10 : qY - 14)
      );

    } else if (activeTopic === 'scr') {
      // Draw SCR Anode V-I Curve
      ctx.strokeStyle = '#e3b341';
      ctx.lineWidth = 2.5;
      ctx.beginPath();

      const isFired = scrFault === 'scr_short' || scrFault === 'dv_dt' || (scrFault !== 'gate_open' && scrLatched);

      // Forward blocking up to V_BO, then latching, then reverse breakdown
      for (let px = 0; px < w; px++) {
        const v = (px - zeroX) / 1.5; // Scale: 1.5px = 1V
        let i = 0;
        if (v < -150) {
          i = -Math.pow(-v - 150, 2) * 0.05;
        } else if (isFired && v > 1.2) {
          i = (v - 1.2) * 0.8;
        } else if (v > 200) {
          i = (v - 200) * 0.5; // Breakover V_BO
        } else {
          i = 0.01;
        }
        const py = zeroY - i * 1.2;
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Latching & Holding thresholds
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = '#3fb950';
      ctx.beginPath();
      ctx.moveTo(zeroX, zeroY - 24);
      ctx.lineTo(w, zeroY - 24); // I_L = 80mA
      ctx.stroke();

      ctx.strokeStyle = '#f85149';
      ctx.beginPath();
      ctx.moveTo(zeroX, zeroY - 15);
      ctx.lineTo(w, zeroY - 15); // I_H = 50mA
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#3fb950';
      ctx.font = '9px monospace';
      ctx.fillText('Il = 80mA (Latching)', w - 100, zeroY - 27);
      ctx.fillStyle = '#f85149';
      ctx.fillText('Ih = 50mA (Holding)', w - 95, zeroY - 18);

      // Current Operating state point
      const curV = isFired ? 1.4 : scrAnodeVin;
      const curI = isFired ? scrAnodeVin / scrLoadRes : 0;
      const opX = zeroX + curV * 1.5;
      const opY = zeroY - curI * 1.2;

      ctx.fillStyle = scrFault !== 'none' ? '#da3633' : '#3fb950';
      ctx.beginPath();
      ctx.arc(Math.min(w - 15, Math.max(15, opX)), Math.max(10, Math.min(h - 10, opY)), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px monospace';
      
      let stateTxt = `LATCHED ON: V_AK=1.4V, I_A=${curI.toFixed(1)}A`;
      if (!isFired) stateTxt = `BLOCKING: V_AK=${scrAnodeVin}V, I_A=0A`;
      if (scrFault === 'gate_open') stateTxt = `GATE OPEN: No Firing, Vdc=0V`;
      if (scrFault === 'scr_short') stateTxt = `SCR SHORT: Continuous ON`;
      if (scrFault === 'dv_dt') stateTxt = `dv/dt SPIKE: False Firing`;

      ctx.fillText(stateTxt, Math.min(w - 180, Math.max(10, opX - 50)), Math.max(20, opY - 10));
    } else if (activeTopic === 'pwm') {
      // Draw Modulation Transfer Function Curve: V1(rms) vs Ma with Topology Awareness & Exact Holding Angle
      ctx.strokeStyle = '#f472b6';
      ctx.lineWidth = 2.5;
      ctx.beginPath();

      const originX = 35;
      const originY = h - 25;
      const plotW = w - 55;
      const plotH = h - 45;

      // Draw Axes labels
      ctx.fillStyle = '#8b949e';
      ctx.font = '9px monospace';
      ctx.fillText('0.0', originX - 10, originY + 14);
      ctx.fillText('Ma=1.0', originX + (plotW / 1.5) - 15, originY + 14);
      ctx.fillText('1.5', originX + plotW - 10, originY + 14);
      ctx.fillText('V1(rms)', originX - 30, 20);

      // Max theoretical square wave limit for current topology
      const maxSquareV1Rms = (pwmModulationType === 'spwm' ? (2 * busVoltage / Math.PI) : (4 * busVoltage / Math.PI)) / Math.SQRT2;

      // Plot V1(rms) vs Ma from Ma=0 to Ma=1.5 using calculatePWMPhysics
      for (let px = 0; px <= plotW; px += 2) {
        const maVal = (px / plotW) * 1.5;
        const ptPhysics = calculatePWMPhysics({
          busVoltage,
          modulationType: pwmModulationType,
          ma: maVal,
          fc: pwmFc,
          f1: pwmF1,
          deadTimeUs: pwmDeadTime,
          loadR: rectifierLoad,
          filterL_mH: pwmFilterL,
          filterC_uF: pwmFilterC
        });
        const v1 = ptPhysics.v1RmsNet;
        const py = originY - (v1 / (maxSquareV1Rms * 1.15)) * plotH;
        const screenX = originX + px;
        if (px === 0) ctx.moveTo(screenX, py);
        else ctx.lineTo(screenX, py);
      }
      ctx.stroke();

      // Linear boundary marker at Ma = 1.0 (or 1.155 for SVPWM)
      const linBoundary = pwmModulationType === 'svpwm' ? (2 / Math.sqrt(3)) : 1.0;
      const linearX = originX + (linBoundary / 1.5) * plotW;
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = '#e3b341';
      ctx.beginPath();
      ctx.moveTo(linearX, 15);
      ctx.lineTo(linearX, originY);
      ctx.stroke();

      // Square wave asymptotic limit line
      const sqY = originY - (maxSquareV1Rms / (maxSquareV1Rms * 1.15)) * plotH;
      ctx.strokeStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(originX, sqY);
      ctx.lineTo(originX + plotW, sqY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#e3b341';
      ctx.font = '8.5px monospace';
      ctx.fillText(`Linear (Ma≤${linBoundary.toFixed(2)})`, linearX - 48, 26);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`Max 6-Step: ${maxSquareV1Rms.toFixed(0)}V`, originX + plotW - 75, sqY - 4);

      // Current Operating Q-Point
      const curMaNorm = Math.min(1.5, Math.max(0, pwmMa));
      const curQx = originX + (curMaNorm / 1.5) * plotW;
      const curV1 = pwmPhysics.v1RmsNet;
      const curQy = originY - (curV1 / (maxSquareV1Rms * 1.15)) * plotH;

      ctx.fillStyle = pwmPhysics.isOvermodulation ? '#f59e0b' : '#3fb950';
      ctx.beginPath();
      ctx.arc(curQx, curQy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 9px monospace';
      const qText = `Q: Ma=${pwmMa.toFixed(2)} → V1=${curV1.toFixed(1)}V (${pwmPhysics.isOvermodulation ? `Overmod α_h=${pwmPhysics.holdingAngleDeg.toFixed(0)}°` : 'Linear'})`;
      ctx.fillText(qText, Math.max(10, Math.min(w - 210, curQx - 40)), Math.max(38, curQy - 10));
    }
  }, [
    activeTopic,
    diodeAcVac,
    diodeBias,
    diodeLoad,
    diodeFault,
    rectifierType,
    filterCapacitance,
    transistorType,
    gateDriveOn,
    scrLatched,
    scrAnodeVin,
    scrLoadRes,
    scrFiringAlpha,
    scrGateCurrent,
    scrFault,
    firingAngle,
    ctrlRectType,
    pwmMa,
    pwmModulationType,
    pwmFc,
    pwmF1,
    pwmDeadTime,
    pwmFilterL,
    pwmFilterC,
    rectifierLoad,
    busVoltage
  ]);

  // Waveform Scope Canvas Effect
  useEffect(() => {
    const canvas = scopeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = '#21262d';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const midY = h / 2;
    const vScale = (h * 0.35) * voltsPerDiv;

    // --- 100% PHYSICALLY CALIBRATED TIMEBASE ---
    // Zero fake multipliers (* 3, * 0.15). Pure SI seconds.
    // Anchored Inspection Hairline at x_probe = 82% of screen width.
    // For any pixel x in [0, w]: t(x) = time + (x - x_probe) * (T_window / w)
    // At x = x_probe, t(x) === time (IDENTICAL to circuit schematic state at every microsecond!).
    const xProbe = Math.round(w * 0.82);

    let tWindowSec = 0.02 / timePerDiv; // Default 20ms (1 cycle of 50Hz mains across screen at 1x timePerDiv)
    if (activeTopic === 'transistor' && gateMode === 'pwm') {
      const fSwHz = Math.max(10, pwmFreq * 1000);
      tWindowSec = (4 / fSwHz) / timePerDiv; // 4 switching cycles visible across screen
    } else if (activeTopic === 'pwm') {
      if (pwmScopeChannel === 'ref_carrier' || pwmScopeChannel === 'gates' || pwmScopeChannel === 'vsw') {
        const fcHz = Math.max(10, pwmFc);
        tWindowSec = (12 / fcHz) / timePerDiv; // 12 carrier cycles visible across screen to inspect triangles & dead-time
      } else {
        const f1Hz = Math.max(1, pwmF1);
        tWindowSec = (1 / f1Hz) / timePerDiv; // 1 fundamental cycle across screen
      }
    }

    const dispTime = triggerSync ? Math.floor(time / tWindowSec) * tWindowSec + tWindowSec * 0.82 : time;

    // Unified Physical Signal Evaluator: returns instantaneous physical states at any SI time t
    const getSignalsAt = (t: number) => {
      // 1. DIODE
      if (activeTopic === 'diode') {
        const omegaMains = 2 * Math.PI * 50;
        const vAcPeak = diodeAcVac * Math.SQRT2;
        const vin = Math.sin(omegaMains * t) * vAcPeak + diodeBias;
        const thetaRad = ((omegaMains * t) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const thetaDeg = Math.round((thetaRad * 180) / Math.PI);

        let vout = 0;
        let id = 0;
        let vak = vin;
        let isConducting = false;

        if (diodeFault === 'short') {
          vout = vin;
          id = vin / Math.max(1, diodeLoad);
          vak = 0;
          isConducting = true;
        } else if (diodeFault === 'open') {
          vout = 0;
          id = 0;
          vak = vin;
          isConducting = false;
        } else if (diodeFault === 'leaky') {
          if (vin > 0.7) {
            vout = vin - 0.7;
            vak = 0.7;
            isConducting = true;
          } else {
            vout = vin * 0.25;
            vak = vin * 0.75;
            isConducting = false;
          }
          id = vout / Math.max(1, diodeLoad);
        } else {
          // Normal diode
          if (vin > 0.7) {
            vout = vin - 0.7;
            vak = 0.7;
            id = vout / Math.max(1, diodeLoad);
            isConducting = true;
          } else if (thetaRad >= Math.PI && thetaRad <= Math.PI + 0.35) {
            // Reverse recovery current spike
            const dt = thetaRad - Math.PI;
            const irrMagnitude = diodeType === 'schottky' ? 0.05 : diodeType === 'fast' ? 0.25 : 0.75;
            const irr = -irrMagnitude * Math.sin((dt / 0.35) * Math.PI) * Math.exp(-dt * 12);
            vout = irr * Math.max(1, diodeLoad);
            id = irr;
            vak = vin - vout;
            isConducting = false;
          } else {
            vout = 0;
            id = 0;
            vak = vin;
            isConducting = false;
          }
        }
        return { vin, vout, id, vak, thetaDeg, isConducting };
      }

      // 2. RECTIFIERS
      if (activeTopic === 'rectifiers') {
        const omegaMains = 2 * Math.PI * 50;
        const vAcPeak = rectifierVac * Math.SQRT2;
        const thetaRad = ((omegaMains * t) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const thetaDeg = Math.round((thetaRad * 180) / Math.PI);

        let vin = Math.sin(omegaMains * t) * vAcPeak;
        let vRaw = 0;
        let devStr = '';

        if (rectifierType === 'half') {
          vRaw = Math.max(0, vin - 0.7);
          devStr = thetaRad < Math.PI ? 'D1: CONDUCTING (VF=0.7V)' : 'D1: REVERSE BLOCKING';
        } else if (rectifierType === 'center_tap') {
          vRaw = Math.max(0, Math.abs(vin) - 0.7);
          devStr = thetaRad < Math.PI ? 'D1: CONDUCTING | D2: OFF' : 'D2: CONDUCTING | D1: OFF';
        } else if (rectifierType === 'full_bridge') {
          vRaw = Math.max(0, Math.abs(vin) - 1.4);
          devStr = thetaRad < Math.PI ? 'D1+D2: CONDUCTING | D3+D4: OFF' : 'D3+D4: CONDUCTING | D1+D2: OFF';
        } else if (rectifierType === 'three_phase') {
          const vA = Math.sin(omegaMains * t) * vAcPeak;
          const vB = Math.sin(omegaMains * t - (2 * Math.PI) / 3) * vAcPeak;
          const vC = Math.sin(omegaMains * t + (2 * Math.PI) / 3) * vAcPeak;
          vRaw = Math.max(
            Math.abs(vA - vB),
            Math.abs(vB - vC),
            Math.abs(vC - vA)
          ) - 1.4;
          const seq3p = Math.floor((thetaDeg / 60) % 6);
          const pairs3p = ['D1+D6', 'D1+D2', 'D3+D2', 'D3+D4', 'D5+D4', 'D5+D6'];
          devStr = `Pair ${pairs3p[seq3p] || 'D1+D6'} CONDUCTING`;
        }

        let vout = vRaw;
        if (rectifierLoadType === 'RC' && filterCapacitance > 0) {
          const baseRip = rectifierType === 'three_phase' ? 0.042 : rectifierType === 'half' ? 1.21 : 0.48;
          const filterCoeff = 1 / (1 + (filterCapacitance / 200) * (rectifierLoad / 50));
          const effectiveMin = vAcPeak * (1 - baseRip * filterCoeff);
          vout = Math.max(vRaw, effectiveMin);
        } else if (rectifierLoadType === 'RL' && filterInductance > 0) {
          const indCoeff = 1 / (1 + (filterInductance / 50));
          const avgVal = vAcPeak * (rectifierType === 'three_phase' ? 0.95 : rectifierType === 'half' ? 0.318 : 0.636);
          vout = avgVal + (vRaw - avgVal) * indCoeff;
        }

        return { vin, vout, vRaw, thetaDeg, devStr, vAcPeak };
      }

      // 3. TRANSISTOR SWITCH
      if (activeTopic === 'transistor') {
        const fSwHz = Math.max(10, pwmFreq * 1000);
        const tSwSec = 1 / fSwHz;
        const duty = pwmDuty / 100;
        const tRiseSec = tSwSec * 0.05; // 5% switching edge
        const rDs = transistorType === 'gan_hemt' ? 0.025 : transistorType === 'sic_mosfet' ? 0.075 : transistorType === 'mosfet' ? 0.28 : 0.5;

        let isGateHigh = false;
        let vdsNorm = 1.0;
        let idNorm = 0.0;

        if (gateMode === 'pwm') {
          const tau = ((t % tSwSec) + tSwSec) % tSwSec;
          if (tau < duty * tSwSec) {
            isGateHigh = true;
            if (tau < tRiseSec) {
              const ramp = tau / tRiseSec;
              vdsNorm = 1.0 - ramp * 0.96;
              idNorm = ramp * 0.96;
            } else {
              vdsNorm = 0.04;
              idNorm = 1.0;
            }
          } else {
            isGateHigh = false;
            const tauOff = tau - duty * tSwSec;
            if (tauOff < tRiseSec) {
              const ramp = tauOff / tRiseSec;
              vdsNorm = 0.04 + ramp * 0.96;
              idNorm = (1.0 - ramp) * 0.96;
            } else {
              vdsNorm = 1.0;
              idNorm = 0.0;
            }
          }
        } else {
          isGateHigh = gateDriveOn && transistorFault !== 'gate_open' && !liveSimState.deviceStates.gateOvervoltageFault;
          const op = computeTransistorOperatingPoint(simInputParams, liveSimState.thermal.Tj, isGateHigh);
          vdsNorm = op.vDeviceDrop / Math.max(1, busVoltage);
          idNorm = op.iDevice / Math.max(0.01, transistorCurrent);
          const vds = op.vDeviceDrop;
          const id = op.iDevice;
          const pInst = op.pCond;
          return { isGateHigh, vds, id, pInst, vdsNorm, idNorm };
        }

        const op = computeTransistorOperatingPoint(simInputParams, liveSimState.thermal.Tj, isGateHigh);
        const vds = isGateHigh ? op.vDeviceDrop : vdsNorm * busVoltage;
        const id = isGateHigh ? op.iDevice : (idNorm * transistorCurrent + (transistorType === 'igbt' ? op.iTail : 0));
        const pInst = vds * id;
        return { isGateHigh, vds, id, pInst, vdsNorm, idNorm };
      }

      // 4. SCR (THYRISTOR)
      if (activeTopic === 'scr') {
        const omegaMains = 2 * Math.PI * 50;
        const vAcPeak = scrAnodeVin * Math.SQRT2;
        const vin = Math.sin(omegaMains * t) * vAcPeak;
        const thetaRad = ((omegaMains * t) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const thetaDeg = Math.round((thetaRad * 180) / Math.PI);
        const alphaRad = (scrFiringAlpha * Math.PI) / 180;

        let vout = 0;
        let isConducting = false;
        let devStr = '';

        if (scrFault === 'gate_open') {
          vout = 0;
          devStr = 'FAULT: GATE OPEN (BLOCKING)';
        } else if (scrFault === 'scr_short' || scrFault === 'dv_dt') {
          vout = Math.max(0, vin);
          isConducting = vin > 0;
          devStr = scrFault === 'dv_dt' ? 'FAULT: dv/dt FALSE TRIGGER (α=0°)' : 'FAULT: SCR SHORT (UNCONTROLLED)';
        } else {
          // Normal SCR: fires at alpha in positive half cycle, commutates at pi
          if (thetaRad >= alphaRad && thetaRad <= Math.PI) {
            vout = Math.max(0, vin - 1.4);
            isConducting = true;
            devStr = `CONDUCTING (α=${scrFiringAlpha}°, ON)`;
          } else if (thetaRad < alphaRad) {
            vout = 0;
            devStr = `FORWARD BLOCKING [0-${scrFiringAlpha}°]`;
          } else {
            vout = 0;
            devStr = 'REVERSE BLOCKING (NATURAL COMMUTATION)';
          }
        }
        return { vin, vout, thetaDeg, isConducting, devStr, vAcPeak };
      }

      // 5. CONTROLLED RECTIFIER
      if (activeTopic === 'controlled') {
        const omegaMains = 2 * Math.PI * 50;
        const thetaRad = ((omegaMains * t) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const thetaDeg = Math.round((thetaRad * 180) / Math.PI);
        const alphaRad = (firingAngle * Math.PI) / 180;
        const vAcPeak = 230 * Math.SQRT2;
        const vin = Math.sin(omegaMains * t) * vAcPeak;

        let vout = 0;
        let devStr = '';

        if (ctrlRectType === '3ph_6pulse') {
          const pulsePeriod = Math.PI / 3;
          const posInPulse = thetaRad % pulsePeriod;
          const wL = 2 * Math.PI * 50 * (commutationLc / 1000);
          const vLLpeak = 415 * Math.SQRT2;
          const cosAlpha = Math.cos(alphaRad);
          const cosAlphaMu = cosAlpha - (2 * wL * ctrlLoadCurrent) / (vLLpeak || 1);
          const muRad = Math.max(0, Math.acos(Math.min(1, Math.max(-1, cosAlphaMu))) - alphaRad);
          const isCommutating = posInPulse < muRad;

          let vLine = Math.sin(posInPulse + Math.PI / 3 + alphaRad) * (415 * Math.SQRT2);
          if (isCommutating) vLine *= 0.82; // Commutation overlap notch

          if (ctrlLoadType === 'rle') {
            vout = Math.max(vLine, batteryEbat);
          } else if (ctrlLoadType === 'rl' && !ctrlHasFwd) {
            vout = vLine;
          } else {
            vout = Math.max(0, vLine);
          }
          devStr = isCommutating ? `COMMUTATION OVERLAP (μ=${Math.round(muRad * 180 / Math.PI)}°)` : `6-PULSE BRIDGE (α=${firingAngle}°)`;
        } else {
          // 1-Phase Controlled Bridge
          if (thetaRad >= alphaRad && thetaRad <= Math.PI) {
            vout = Math.sin(thetaRad) * vAcPeak;
          } else if (thetaRad >= Math.PI + alphaRad && thetaRad <= 2 * Math.PI) {
            vout = Math.abs(Math.sin(thetaRad)) * vAcPeak;
          } else {
            vout = (ctrlLoadType === 'rl' && !ctrlHasFwd) ? Math.sin(thetaRad) * vAcPeak : 0;
          }
          if (ctrlLoadType === 'rle' && vout < batteryEbat) vout = batteryEbat;
          devStr = thetaDeg < firingAngle ? `CHOPPED (0V, α=${firingAngle}°)` : `ACTIVE FIRING (ON)`;
        }
        return { vin, vout, thetaDeg, devStr, vAcPeak };
      }

      // 6. PWM INVERTER
      {
        const omega1 = 2 * Math.PI * pwmF1;
        const vDcRail = pwmPhysics.vDcRail;
        const tcSec = 1 / Math.max(10, pwmFc);

        // Reference Sine vRef(t) with strict overmodulation clipping
        const vRefRaw = Math.sin(omega1 * t) * pwmMa;
        const vRef = Math.min(1.0, Math.max(-1.0, vRefRaw));

        // Symmetric Triangular Carrier vTri(t) between -1 and +1
        const tauC = ((t % tcSec) + tcSec) % tcSec;
        const phaseInCarrier = tauC / tcSec;
        const vCarrier = phaseInCarrier < 0.5 ? (4 * phaseInCarrier - 1) : (3 - 4 * phaseInCarrier);

        // Dead-time insertion
        const deadTimeSec = (pwmDeadTime || 0) * 1e-6;
        const isDeadTimeActive = pwmSimModelMode === 'ideal' ? false : (tauC < deadTimeSec || (tcSec - tauC) < deadTimeSec);

        const g1Raw = vRef >= vCarrier;
        const g1 = !isDeadTimeActive && g1Raw;
        const g2 = !isDeadTimeActive && !g1Raw;

        let vSw = 0;
        if (pwmModulationType === 'spwm') {
          vSw = g1 ? vDcRail : g2 ? -vDcRail : 0;
        } else if (pwmModulationType === 'unipolar') {
          vSw = g1 ? vDcRail : g2 ? -vDcRail : 0;
        } else {
          vSw = (g1 ? 1 : -1) * vDcRail;
        }

        // Exact Filtered Output Voltage
        const v1Peak = pwmPhysics.v1PeakNet;
        const v1Sin = Math.sin(omega1 * t) * v1Peak;
        const ripplePeak = (vDcRail * 0.45) * Math.min(1.0, pwmPhysics.attenuationFsw);
        const ripplePhase = 2 * Math.PI * pwmPhysics.effectiveRippleFreqHz * t;
        const rippleSin = Math.sin(ripplePhase) * ripplePeak;
        const deadTimeNotch = (isDeadTimeActive && pwmSimModelMode !== 'ideal')
          ? (-pwmPhysics.deadTimeDropV * 0.6 * Math.sign(Math.sin(omega1 * t) || 1))
          : 0;

        const vOutFiltered = v1Sin + rippleSin + deadTimeNotch;
        const loadR = Math.max(1, rectifierLoad || 20);
        const iOut = vOutFiltered / loadR;

        const thetaDeg = Math.round((((omega1 * t) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) * 180) / Math.PI);
        return {
          vRef,
          vCarrier,
          g1,
          g2,
          isDeadTimeActive,
          vSw,
          vOutFiltered,
          iOut,
          vDcRail,
          thetaDeg,
          loadR,
        };
      }
    };

    // Evaluate instantaneous values directly at the inspection probe hairline (t = time!)
    const probeSignals = getSignalsAt(time);

    // ==========================================
    // CHANNEL 1: INPUT / REFERENCE / VDS WAVEFORM
    // ==========================================
    if (showChannelA) {
      if (activeTopic === 'rectifiers' && rectifierType === 'three_phase') {
        const omegaMains = 2 * Math.PI * 50;
        for (let phase = 0; phase < 3; phase++) {
          ctx.strokeStyle = phase === 0 ? '#f85149' : phase === 1 ? '#58a6ff' : '#e3b341';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          const phaseOffset = (phase * 2 * Math.PI) / 3;
          for (let x = 0; x < w; x++) {
            const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
            const vPhase = Math.sin(omegaMains * tPix - phaseOffset) * vScale;
            const py = midY - vPhase;
            if (x === 0) ctx.moveTo(x, py);
            else ctx.lineTo(x, py);
          }
          ctx.stroke();
        }
      } else if (activeTopic === 'rectifiers' && rectifierType === 'center_tap') {
        ctx.strokeStyle = '#58a6ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
          const sig = getSignalsAt(tPix);
          const py = midY - ((sig.vin || 0) / (sig.vAcPeak || 1)) * vScale;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();

        ctx.strokeStyle = '#79c0ff';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
          const sig = getSignalsAt(tPix);
          const py = midY - ((- (sig.vin || 0)) / (sig.vAcPeak || 1)) * vScale;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (activeTopic === 'transistor') {
        // Channel 1: Drain-to-Source Voltage Vds(t) (Amber)
        ctx.strokeStyle = '#e3b341';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
          const sig = getSignalsAt(tPix);
          const py = midY - (sig.vdsNorm * 1.8 - 0.9) * vScale;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      } else if (activeTopic === 'pwm') {
        // In PWM mode, Channel 1 shows Reference Sine (Cyan) and Carrier Triangle (Amber) if in ref_carrier
        if (pwmScopeChannel === 'ref_carrier') {
          // Carrier Triangle (Amber)
          ctx.strokeStyle = '#e3b341';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (let x = 0; x < w; x++) {
            const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
            const sig = getSignalsAt(tPix);
            const py = midY - sig.vCarrier * vScale * 0.75;
            if (x === 0) ctx.moveTo(x, py);
            else ctx.lineTo(x, py);
          }
          ctx.stroke();

          // Reference Sine (Bright Cyan)
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let x = 0; x < w; x++) {
            const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
            const sig = getSignalsAt(tPix);
            const py = midY - sig.vRef * vScale * 0.75;
            if (x === 0) ctx.moveTo(x, py);
            else ctx.lineTo(x, py);
          }
          ctx.stroke();
        } else {
          // Standard AC fundamental reference
          ctx.strokeStyle = '#58a6ff';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          for (let x = 0; x < w; x++) {
            const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
            const sig = getSignalsAt(tPix);
            const py = midY - sig.vRef * vScale * 0.75;
            if (x === 0) ctx.moveTo(x, py);
            else ctx.lineTo(x, py);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } else {
        // Single Phase AC Input (Blue)
        ctx.strokeStyle = '#58a6ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
          const sig = getSignalsAt(tPix);
          const normVin = (sig.vin || 0) / (sig.vAcPeak || 1);
          const py = midY - normVin * vScale;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      }
    }

    // ==========================================
    // CHANNEL 2: OUTPUT / LOAD / SWITCHING WAVEFORM
    // ==========================================
    if (showChannelB) {
      if (activeTopic === 'rectifiers') {
        // Raw pulsating DC reference (Dashed Amber)
        ctx.strokeStyle = '#d29922';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
          const sig = getSignalsAt(tPix);
          const py = midY - ((sig.vRaw || 0) / (sig.vAcPeak || 1)) * vScale;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Filtered Output Waveform (Emerald / Cyan / Amber)
        ctx.strokeStyle = rectifierLoadType === 'RL' ? '#39c5cf' : rectifierLoadType === 'RC' ? '#3fb950' : '#e3b341';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
          const sig = getSignalsAt(tPix);
          const py = midY - ((sig.vout || 0) / (sig.vAcPeak || 1)) * vScale;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      } else if (activeTopic === 'transistor') {
        // Channel 2: Drain Current Id(t) (Emerald Green)
        ctx.strokeStyle = '#3fb950';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
          const sig = getSignalsAt(tPix);
          const py = midY - (sig.idNorm * 1.8 - 0.9) * vScale;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();

        // Channel 3 (Instantaneous Power Dissipation P(t) = Vds * Id)
        if (showInstantPower) {
          ctx.strokeStyle = '#f85149';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let x = 0; x < w; x++) {
            const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
            const sig = getSignalsAt(tPix);
            const pNorm = sig.vdsNorm * sig.idNorm * 3.8;
            const py = midY - (pNorm - 0.9) * vScale;
            if (x === 0) ctx.moveTo(x, py);
            else ctx.lineTo(x, py);
          }
          ctx.stroke();

          // Academic Telemetry Banner
          const duty = pwmDuty / 100;
          const tSwOnNs = transistorType === 'gan_hemt' ? 6 : transistorType === 'sic_mosfet' ? 18 : transistorType === 'mosfet' ? 45 : transistorType === 'igbt' ? 85 : 140;
          const tSwOffNs = transistorType === 'gan_hemt' ? 8 : transistorType === 'sic_mosfet' ? 22 : transistorType === 'mosfet' ? 65 : transistorType === 'igbt' ? 240 : 380;
          const eOnUj = 0.5 * busVoltage * transistorCurrent * (tSwOnNs * 1e-3);
          const eOffUj = 0.5 * busVoltage * transistorCurrent * (tSwOffNs * 1e-3);
          const pSwW = (eOnUj + eOffUj) * 1e-6 * (pwmFreq * 1000);
          const rDs = transistorType === 'gan_hemt' ? 0.025 : transistorType === 'sic_mosfet' ? 0.075 : transistorType === 'mosfet' ? 0.28 : 0.5;
          const pCondW = duty * Math.pow(transistorCurrent, 2) * rDs;

          ctx.fillStyle = '#ff7b72';
          ctx.font = 'bold 9.5px monospace';
          ctx.fillText(`⚡ P(t)=Vds·Id | E_on: ${eOnUj.toFixed(1)}µJ | E_off: ${eOffUj.toFixed(1)}µJ | P_sw: ${pSwW.toFixed(2)}W | P_cond: ${pCondW.toFixed(2)}W`, 8, 16);
        }
      } else if (activeTopic === 'pwm') {
        // Selectable PWM Scope Channel
        ctx.strokeStyle = pwmScopeChannel === 'gates' ? '#a371f7' : pwmScopeChannel === 'vsw' ? '#f59e0b' : '#3fb950';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
          const sig = getSignalsAt(tPix);
          let pyVal = 0;
          if (pwmScopeChannel === 'gates') {
            pyVal = (sig.g1 ? 1 : sig.g2 ? -1 : 0) * vScale * 0.75;
          } else if (pwmScopeChannel === 'vsw') {
            pyVal = (sig.vSw / (sig.vDcRail || 1)) * vScale * 0.75;
          } else if (pwmScopeChannel === 'iout') {
            pyVal = (sig.iOut / Math.max(1, (sig.vDcRail / sig.loadR))) * vScale * 0.75;
          } else if (pwmScopeChannel === 'ref_carrier') {
            pyVal = (sig.vSw / (sig.vDcRail || 1)) * vScale * 0.75;
          } else {
            // vout or composite
            pyVal = (sig.vOutFiltered / (sig.vDcRail || 1)) * vScale * 0.75;
          }
          const py = midY - pyVal;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      } else {
        // Diode, SCR, or Controlled Rectifier Output
        ctx.strokeStyle = activeTopic === 'scr' || activeTopic === 'controlled' ? '#e3b341' : '#3fb950';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          const tPix = dispTime + (x - xProbe) * (tWindowSec / w);
          const sig = getSignalsAt(tPix);
          const normVout = (sig.vout || 0) / (sig.vAcPeak || 1);
          const py = midY - normVout * vScale;
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      }
    }

    // ==========================================================
    // ANCHORED INSPECTION PROBE HARLINE & TELEMETRY SYNCHRONIZATION
    // ==========================================================
    // Vertical Dashed Inspection Line at xProbe (t === time identically!)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(xProbe, 0);
    ctx.lineTo(xProbe, h - 22);
    ctx.stroke();
    ctx.setLineDash([]);

    // Glowing Probe Indicator Rings
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(xProbe, h - 22, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Top Synchronized Inspection Telemetry Banner
    ctx.fillStyle = 'rgba(13, 17, 23, 0.92)';
    ctx.fillRect(8, 6, Math.min(w - 16, 420), 22);
    ctx.strokeStyle = '#30363d';
    ctx.strokeRect(8, 6, Math.min(w - 16, 420), 22);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 9.5px monospace';
    let syncReadout = '';
    if (activeTopic === 'diode') {
      const vAk = probeSignals.vak ?? 0;
      const vOut = probeSignals.vout ?? 0;
      syncReadout = `📍 PROBE [t=${(time * 1000).toFixed(1)}ms] θ=${probeSignals.thetaDeg}° | ${probeSignals.isConducting ? 'ON (Vf=0.7V)' : 'OFF (REV)'} | Vak=${vAk.toFixed(1)}V | Vout=${vOut.toFixed(1)}V`;
    } else if (activeTopic === 'rectifiers') {
      const vIn = probeSignals.vin ?? 0;
      const vOut = probeSignals.vout ?? 0;
      syncReadout = `📍 PROBE [t=${(time * 1000).toFixed(1)}ms] θ=${probeSignals.thetaDeg}° | ${probeSignals.devStr} | Vout=${vOut.toFixed(1)}V`;
    } else if (activeTopic === 'transistor') {
      const vDs = probeSignals.vds ?? 0;
      const iD = probeSignals.id ?? 0;
      const pW = probeSignals.pInst ?? 0;
      syncReadout = `📍 PROBE [t=${(time * 1000).toFixed(2)}ms] Gate:${probeSignals.isGateHigh ? 'HIGH' : 'LOW'} | Vds=${vDs.toFixed(1)}V | Id=${iD.toFixed(1)}A | P=${pW.toFixed(1)}W`;
    } else if (activeTopic === 'scr') {
      const vIn = probeSignals.vin ?? 0;
      const vOut = probeSignals.vout ?? 0;
      syncReadout = `📍 PROBE [t=${(time * 1000).toFixed(1)}ms] θ=${probeSignals.thetaDeg}° | α=${scrFiringAlpha}° | ${probeSignals.devStr} | Vout=${vOut.toFixed(1)}V`;
    } else if (activeTopic === 'controlled') {
      const vOut = probeSignals.vout ?? 0;
      syncReadout = `📍 PROBE [t=${(time * 1000).toFixed(1)}ms] θ=${probeSignals.thetaDeg}° | α=${firingAngle}° | ${probeSignals.devStr} | Vout=${vOut.toFixed(1)}V`;
    } else if (activeTopic === 'pwm') {
      const g1Str = probeSignals.g1 ? 'G1:HIGH' : probeSignals.g2 ? 'G2:HIGH' : 'DEAD-TIME';
      const vSw = probeSignals.vSw ?? 0;
      const vOut = probeSignals.vOutFiltered ?? 0;
      syncReadout = `📍 PROBE [t=${(time * 1000).toFixed(2)}ms] θ=${probeSignals.thetaDeg}° | ${g1Str} | Vsw=${vSw.toFixed(0)}V | Vout=${vOut.toFixed(1)}V`;
    }
    ctx.fillText(syncReadout, 14, 21);

    // Slow Motion Indicator Pill
    if (timeSpeed < 1.0) {
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 9.5px monospace';
      ctx.fillText(`🐢 SLOW MOTION: ${timeSpeed}x`, w - 130, 21);
    }

    // ==========================================================
    // BOTTOM CONDUCTION BANDS (EVALUATED AT EXACT PIXEL TIME tPix)
    // ==========================================================
    ctx.fillStyle = '#161b22';
    ctx.fillRect(0, h - 22, w, 22);
    ctx.strokeStyle = '#30363d';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, h - 22, w, 22);

    const bandStep = 60;
    for (let bx = 0; bx < w; bx += bandStep) {
      const tPix = dispTime + (bx + bandStep / 2 - xProbe) * (tWindowSec / w);
      const bSig = getSignalsAt(tPix);

      let bandText = '';
      let bandColor = '#238636';

      if (activeTopic === 'diode') {
        bandText = bSig.isConducting ? 'D1 ON (FWD)' : 'D1 OFF (REV)';
        bandColor = bSig.isConducting ? '#238636' : '#da3633';
      } else if (activeTopic === 'rectifiers') {
        if (rectifierType === 'half') {
          const isOn = (bSig.thetaDeg || 0) < 180;
          bandText = isOn ? 'D1 ON' : 'D1 OFF (REV)';
          bandColor = isOn ? '#238636' : '#da3633';
        } else if (rectifierType === 'center_tap' || rectifierType === 'full_bridge') {
          const isPos = (bSig.thetaDeg || 0) < 180;
          bandText = isPos ? (rectifierType === 'center_tap' ? 'D1 ON' : 'D1+D2 ON') : (rectifierType === 'center_tap' ? 'D2 ON' : 'D3+D4 ON');
          bandColor = isPos ? '#238636' : '#1f6beb';
        } else if (rectifierType === 'three_phase') {
          const seq = Math.floor(((bSig.thetaDeg || 0) / 60) % 6);
          const p = ['D1+D6', 'D1+D2', 'D3+D2', 'D3+D4', 'D5+D4', 'D5+D6'];
          bandText = p[seq] || 'D1+D6';
          bandColor = seq % 2 === 0 ? '#238636' : '#1f6beb';
        }
      } else if (activeTopic === 'transistor') {
        bandText = bSig.isGateHigh ? 'GATE HIGH (ON)' : 'GATE LOW (OFF)';
        bandColor = bSig.isGateHigh ? '#238636' : '#8957e5';
      } else if (activeTopic === 'scr' || activeTopic === 'controlled') {
        const aDeg = activeTopic === 'scr' ? scrFiringAlpha : firingAngle;
        const deg = bSig.thetaDeg || 0;
        if (deg < aDeg) {
          bandText = `α CHOP [0-${aDeg}°]`;
          bandColor = '#da3633';
        } else if (deg <= 180) {
          bandText = 'FIRING ON';
          bandColor = '#238636';
        } else {
          bandText = 'NATURAL COMM';
          bandColor = '#8957e5';
        }
      } else if (activeTopic === 'pwm') {
        if (bSig.isDeadTimeActive) {
          bandText = `t_dead GAP`;
          bandColor = '#f59e0b';
        } else if (bSig.g1) {
          bandText = 'Q1 HIGH-SIDE';
          bandColor = '#238636';
        } else {
          bandText = 'Q2 LOW-SIDE';
          bandColor = '#1f6beb';
        }
      }

      // Logic-analyzer-style digital state track aligned to time axis (no repeating text)
      const isHighTrack = activeTopic === 'transistor'
        ? !!bSig.isGateHigh
        : activeTopic === 'pwm'
        ? !!bSig.g1
        : activeTopic === 'diode'
        ? !!bSig.isConducting
        : ((bSig.thetaDeg || 0) >= (activeTopic === 'scr' ? scrFiringAlpha : activeTopic === 'controlled' ? firingAngle : 0) && (bSig.thetaDeg || 0) <= 180);
      ctx.fillStyle = bandColor + '28';
      ctx.fillRect(bx, h - 20, bandStep, 18);
      const trackY = isHighTrack ? h - 16 : h - 6;
      ctx.fillStyle = bandColor;
      ctx.fillRect(bx, trackY - 1, bandStep + 1, 2.5);
    }
    ctx.fillStyle = 'rgba(13, 17, 23, 0.85)';
    ctx.fillRect(2, h - 19, 44, 15);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('LOGIC', 5, h - 9);

    // ==========================================================
    // DUAL MEASUREMENT CURSORS (C1 & C2) OVERLAY
    // ==========================================================
    if (showCursors && !showFftMode) {
      const x1 = Math.round(cursor1Pct * w);
      const x2 = Math.round(cursor2Pct * w);
      const t1 = dispTime + (x1 - xProbe) * (tWindowSec / w);
      const t2 = dispTime + (x2 - xProbe) * (tWindowSec / w);
      const s1 = getSignalsAt(t1);
      const s2 = getSignalsAt(t2);
      const v1 = s1.vout ?? s1.vds ?? s1.vOutFiltered ?? 0;
      const v2 = s2.vout ?? s2.vds ?? s2.vOutFiltered ?? 0;

      // Shaded Δt region
      ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.fillRect(Math.min(x1, x2), 0, Math.abs(x2 - x1), h - 22);

      // Cursor 1 (Amber)
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(x1, 0);
      ctx.lineTo(x1, h - 22);
      ctx.stroke();

      // Cursor 2 (Cyan)
      ctx.strokeStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(x2, 0);
      ctx.lineTo(x2, h - 22);
      ctx.stroke();
      ctx.setLineDash([]);

      // Cursor Badges
      ctx.font = 'bold 9px monospace';
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(`C1:${v1.toFixed(1)}V`, Math.min(w - 58, Math.max(4, x1 + 3)), 34);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(`C2:${v2.toFixed(1)}V`, Math.min(w - 58, Math.max(4, x2 + 3)), 46);
    }
  }, [
    time,
    triggerSync,
    showCursors,
    cursor1Pct,
    cursor2Pct,
    activeTopic,
    diodeAcVac,
    diodeBias,
    diodeLoad,
    diodeFault,
    diodeType,
    rectifierType,
    rectifierLoadType,
    filterCapacitance,
    filterInductance,
    rectifierLoad,
    rectifierVac,
    pwmFreq,
    pwmDuty,
    scrLatched,
    scrAnodeVin,
    scrFiringAlpha,
    scrGateCurrent,
    scrFault,
    scrGatePulse,
    firingAngle,
    ctrlLoadType,
    ctrlHasFwd,
    ctrlRectType,
    commutationLc,
    ctrlLoadCurrent,
    batteryEbat,
    voltsPerDiv,
    timePerDiv,
    showChannelA,
    showChannelB,
    showFftMode,
    fuseBlown,
    showInstantPower,
    transistorType,
    transistorCurrent,
    busVoltage,
    gateMode,
    gateDriveOn,
    transistorFault,
    pwmF1,
    pwmFc,
    pwmMa,
    pwmDeadTime,
    pwmModulationType,
    pwmScopeChannel,
    pwmSimModelMode,
    pwmPhysics,
    timeSpeed,
  ]);

  const activeMeta = TOPICS.find((t) => t.id === activeTopic) || TOPICS[0];

  const [showAlarmsModal, setShowAlarmsModal] = useState<boolean>(false);
  const [labAlarmLog, setLabAlarmLog] = useState<AlarmEntry[]>([
    {
      id: 'lab-init-1',
      time: new Date().toLocaleTimeString(),
      level: 'INFO',
      message: 'PowerElectronics Foundation Lab Initialized. Standards IEC 60747-2 & IEC 60146-1-1 active.',
    },
  ]);

  if (isSimulationZoneMode) {
    const activeMeta = TOPICS.find((t) => t.id === activeTopic) || TOPICS[0];
    const currentGuide = getStepGuide(activeTopic, simZoneStep);

    return (
      <div className="fixed inset-0 z-50 bg-[#0d1117] text-[#c9d1d9] font-mono flex flex-col h-screen overflow-y-auto select-none p-3 md:p-5">
        {/* TOP SIMULATION ZONE HEADER BAR */}
        <div className="bg-[#161b22] border-2 border-[#30363d] rounded-2xl p-3 md:p-4 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <button
              onClick={() => setIsSimulationZoneMode(false)}
              className="px-4 py-2.5 rounded-xl bg-[#21262d] hover:bg-[#30363d] text-white border-2 border-[#58a6ff] hover:border-[#79c0ff] text-xs font-bold font-mono flex items-center gap-2 transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
            >
              <ArrowRight className="w-4 h-4 rotate-180 text-[#58a6ff]" />
              <span className="font-extrabold tracking-wide">← EXIT SIMULATION ZONE (BACK TO LAB)</span>
            </button>

            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-[#0d1117] border border-[#30363d] rounded-xl text-xs font-bold text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3fb950] animate-ping" />
              <span>SIMULATION ZONE ACTIVE • 60 FPS</span>
            </div>
          </div>

          {/* TOPIC SELECTOR TABS INSIDE SIMULATION ZONE */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto p-1 bg-[#0d1117] border border-[#30363d] rounded-xl">
            {TOPICS.map((t) => {
              const isActive = activeTopic === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTopic(t.id);
                    setSimZoneStep(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#1f6beb] text-white shadow-lg border border-[#58a6ff]'
                      : 'text-[#8b949e] hover:text-white hover:bg-[#21262d]'
                  }`}
                >
                  <span>{t.icon}</span>
                  <span>{t.badgeText}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (activeTopic === 'transistor') {
                  setGateDriveOn(true);
                  setTransistorFault('none');
                  setBusVoltage(400);
                  setTransistorCurrent(15);
                  setPwmFreq(10);
                  setPwmDuty(50);
                } else if (activeTopic === 'scr') {
                  setScrGatePulse(false);
                  setScrFiringAlpha(45);
                  setScrFault('none');
                  setScrAnodeVin(120);
                }
                setSimZoneStep(1);
              }}
              className="px-3 py-1.5 rounded-lg bg-[#21262d] hover:bg-[#30363d] text-xs font-bold text-[#c9d1d9] border border-[#30363d] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>RESET CIRCUIT</span>
            </button>
          </div>
        </div>

        {/* GUIDED NEXT-STEP ASSISTANT HUD */}
        <div className="mt-3 bg-gradient-to-r from-[#161b22] via-[#0d1117] to-[#161b22] border-2 border-[#58a6ff]/60 rounded-2xl p-3 md:p-4 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="p-2.5 bg-[#1f6beb]/20 border border-[#58a6ff] rounded-xl text-[#58a6ff] font-extrabold text-sm shrink-0">
              STEP {simZoneStep} / 5
            </div>
            <div>
              <div className="text-sm font-extrabold text-white flex items-center gap-2">
                <span>{currentGuide.title}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#e3b341]/20 border border-[#e3b341] text-[#e3b341]">
                  INTERACTIVE GUIDE
                </span>
              </div>
              <div className="text-xs text-[#c9d1d9] mt-0.5">{currentGuide.desc}</div>
              <div className="text-xs text-[#3fb950] font-bold mt-0.5 flex items-center gap-1">
                <span>💡 Action:</span>
                <span>{currentGuide.hint}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Step Dots */}
            <div className="flex items-center gap-1.5 mr-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  onClick={() => setSimZoneStep(s)}
                  className={`w-3.5 h-3.5 rounded-full transition-all cursor-pointer ${
                    simZoneStep === s
                      ? 'bg-[#58a6ff] ring-2 ring-white scale-125'
                      : simZoneStep > s
                      ? 'bg-[#3fb950]'
                      : 'bg-[#30363d]'
                  }`}
                  title={`Step ${s}`}
                />
              ))}
            </div>

            <button
              onClick={() => setSimZoneStep((prev) => Math.max(1, prev - 1))}
              disabled={simZoneStep === 1}
              className="px-3 py-1.5 rounded-lg bg-[#21262d] disabled:opacity-40 text-xs font-bold text-white border border-[#30363d] cursor-pointer"
            >
              ← Prev Step
            </button>
            <button
              onClick={() => setSimZoneStep((prev) => Math.min(5, prev + 1))}
              disabled={simZoneStep === 5}
              className="px-3.5 py-1.5 rounded-lg bg-[#1f6beb] hover:bg-[#388bfd] disabled:opacity-40 text-xs font-bold text-white border border-[#58a6ff] cursor-pointer flex items-center gap-1 shadow-md"
            >
              <span>Next Step →</span>
            </button>
          </div>
        </div>

        {/* PURE INTERACTIVE SIMULATOR WORKSPACE */}
        <div className="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
          {/* LEFT COLUMN: PURE CIRCUIT CONTROLS */}
          <div className="lg:col-span-3 bg-[#161b22] border border-[#30363d] p-4 rounded-2xl flex flex-col gap-4 shadow-xl">
            <div className="text-[13.5px] font-extrabold text-white uppercase tracking-wider border-b border-[#21262d] pb-2 flex justify-between items-center">
              <span>🎛️ PURE CIRCUIT CONTROLS</span>
              <span className="text-[11.5px] font-bold text-[#58a6ff]">{activeMeta.title}</span>
            </div>

            {/* RENDER CONTROLS SPECIFIC TO ACTIVE TOPIC */}
            {activeTopic === 'transistor' && (
              <div className="flex flex-col gap-3.5 text-[13.5px]">
                <div className={simZoneStep === 1 ? 'p-3 rounded-xl bg-[#1f6beb]/15 border-2 border-[#58a6ff] shadow-md' : 'p-1'}>
                  <label className="text-white block mb-1.5 font-bold text-[13px]">1. DEVICE TYPE:</label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[
                      { id: 'bjt', label: 'BJT' },
                      { id: 'mosfet', label: 'Si MOS' },
                      { id: 'igbt', label: 'IGBT' },
                      { id: 'sic_mosfet', label: 'SiC' },
                      { id: 'gan_hemt', label: 'GaN' }
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setTransistorType(t.id as any);
                          if (simZoneStep === 1) setSimZoneStep(2);
                        }}
                        className={`py-2 px-1 rounded-lg text-center text-[11px] font-extrabold uppercase transition-all cursor-pointer ${
                          transistorType === t.id
                            ? 'bg-[#8957e5] text-white border border-[#d2a8ff] shadow'
                            : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d] hover:text-white'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {/* WBG Material Metrics Strip */}
                  <div className="mt-2 p-2 rounded-lg bg-[#0d1117] border border-[#30363d] text-[10.5px] font-mono text-[#8b949e] flex justify-between items-center">
                    <span>
                      {transistorType === 'gan_hemt' ? 'GaN: Eg=3.4eV | Ecrit=3.3MV/cm | 2DEG Qrr=0' :
                       transistorType === 'sic_mosfet' ? 'SiC: Eg=3.26eV | Ecrit=2.8MV/cm | 175°C Tj' :
                       transistorType === 'igbt' ? 'Si IGBT: High V/I | Bipolar Modulation | t_tail' :
                       transistorType === 'bjt' ? 'Si BJT: Current-Driven | β=50 | Vce(sat)=0.3V' :
                       'Si MOS: Eg=1.12eV | Ecrit=0.3MV/cm | Fast Rds(on)'}
                    </span>
                    <span className="text-[#38bdf8] font-bold">
                      {transistorType === 'gan_hemt' ? 'FOM: 100x' :
                       transistorType === 'sic_mosfet' ? 'FOM: 50x' :
                       transistorType === 'igbt' ? 'V_knee=0.8V' :
                       transistorType === 'bjt' ? 'Ib Controlled' : 'FOM: 1x (Ref)'}
                    </span>
                  </div>
                </div>

                <div className={simZoneStep === 2 ? 'p-3 rounded-xl bg-[#1f6beb]/15 border-2 border-[#58a6ff] shadow-md flex flex-col gap-2' : 'p-1 flex flex-col gap-2'}>
                  <div className="flex justify-between text-white font-bold text-[13px] mb-0.5">
                    <span>DC BUS VOLTAGE (Vdc):</span>
                    <span className="text-[#58a6ff] font-black">{busVoltage} V</span>
                  </div>
                  <input
                    type="range"
                    min={transistorType === 'bjt' ? "12" : "100"}
                    max={transistorType === 'bjt' ? "24" : "600"}
                    step={transistorType === 'bjt' ? "1" : "25"}
                    value={busVoltage}
                    onChange={(e) => {
                      setBusVoltage(parseInt(e.target.value));
                      if (simZoneStep === 2) setSimZoneStep(3);
                    }}
                    className="w-full accent-[#58a6ff] h-2.5 cursor-pointer"
                  />

                  <div className="flex justify-between text-white font-bold text-[13px] mb-0.5 mt-1">
                    <span>LOAD CURRENT ({transistorType === 'bjt' ? 'Ic Load' : 'Id / Ic'}):</span>
                    <span className="text-[#e3b341] font-black">
                      {transistorType === 'bjt' ? (transistorCurrent > 5 ? 5 : transistorCurrent).toFixed(1) : transistorCurrent} A
                    </span>
                  </div>
                  <input
                    type="range"
                    min={transistorType === 'bjt' ? "0.1" : "1"}
                    max={transistorType === 'bjt' ? "5.0" : "30"}
                    step={transistorType === 'bjt' ? "0.1" : "1"}
                    value={transistorType === 'bjt' && transistorCurrent > 5 ? 5 : transistorCurrent}
                    onChange={(e) => setTransistorCurrent(parseFloat(e.target.value))}
                    className="w-full accent-[#e3b341] h-2.5 cursor-pointer"
                  />
                </div>

                <div className={simZoneStep === 3 ? 'p-3 rounded-xl bg-[#1f6beb]/15 border-2 border-[#58a6ff] shadow-md' : 'p-1'}>
                  <label className="text-white block mb-1.5 font-bold text-[13px]">2. GATE / BASE DRIVE TRIGGER:</label>
                  <button
                    onMouseDown={() => { if (gateMode === 'manual') setGateDriveOn(true); }}
                    onMouseUp={() => { if (gateMode === 'manual') setGateDriveOn(false); }}
                    onClick={() => {
                      if (gateMode === 'manual') setGateDriveOn(!gateDriveOn);
                      if (simZoneStep === 3) setSimZoneStep(4);
                    }}
                    className={`w-full py-3 px-3 rounded-xl text-[13px] font-mono font-extrabold uppercase transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2 border ${
                      transistorFault === 'gate_open'
                        ? 'bg-[#da3633] text-white border-[#f85149]'
                        : gateDriveOn
                        ? 'bg-[#238636] text-white border-[#3fb950] animate-pulse'
                        : 'bg-[#21262d] text-[#c9d1d9] border-[#30363d] hover:border-[#58a6ff]'
                    }`}
                  >
                    <Zap className="w-4.5 h-4.5 text-yellow-300" />
                    <span>{gateDriveOn ? 'DRIVE HIGH [ON]' : 'PUSH / CLICK TO TRIGGER DRIVE [OFF]'}</span>
                  </button>

                  <div className="grid grid-cols-2 gap-1.5 mt-2.5">
                    <button
                      onClick={() => setGateMode('manual')}
                      className={`py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer ${
                        gateMode === 'manual' ? 'bg-[#1f6beb] text-white' : 'bg-[#0d1117] text-[#c9d1d9]'
                      }`}
                    >
                      MANUAL
                    </button>
                    <button
                      onClick={() => setGateMode('pwm')}
                      className={`py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer ${
                        gateMode === 'pwm' ? 'bg-[#8957e5] text-white' : 'bg-[#0d1117] text-[#c9d1d9]'
                      }`}
                    >
                      PWM MODE
                    </button>
                  </div>
                </div>

                <div className={simZoneStep === 5 ? 'p-3 rounded-xl bg-[#1f6beb]/15 border-2 border-[#58a6ff] shadow-md' : 'p-1'}>
                  <label className="text-[#f85149] block mb-1.5 font-bold text-[13px]">3. FAULT TEST:</label>
                  <button
                    onClick={() => setTransistorFault(transistorFault === 'none' ? 'gate_open' : 'none')}
                    className={`w-full py-2.5 rounded-xl text-[13px] font-bold uppercase transition-all cursor-pointer ${
                      transistorFault === 'gate_open'
                        ? 'bg-[#da3633] text-white border border-[#f85149]'
                        : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d]'
                    }`}
                  >
                    {transistorFault === 'gate_open' ? '⚠️ GATE OPEN FAULT (ACTIVE)' : 'INJECT GATE OPEN FAULT'}
                  </button>
                </div>
              </div>
            )}

            {activeTopic === 'scr' && (
              <div className="flex flex-col gap-3.5 text-[13.5px]">
                <div className={simZoneStep === 1 ? 'p-3 rounded-xl bg-[#1f6beb]/15 border-2 border-[#58a6ff] shadow-md flex flex-col gap-2' : 'p-1 flex flex-col gap-2'}>
                  <div className="flex justify-between text-white font-bold text-[13px] mb-0.5">
                    <span>AC SUPPLY VOLTAGE:</span>
                    <span className="text-[#58a6ff] font-black">{scrAnodeVin} V RMS</span>
                  </div>
                  <input
                    type="range"
                    min="12"
                    max="240"
                    step="6"
                    value={scrAnodeVin}
                    onChange={(e) => setScrAnodeVin(parseInt(e.target.value))}
                    className="w-full accent-[#58a6ff] h-2.5 cursor-pointer"
                  />

                  <div className="flex justify-between text-white font-bold text-[13px] mb-0.5 mt-1">
                    <span>LOAD RESISTANCE:</span>
                    <span className="text-[#e3b341] font-black">{scrLoadRes} Ω</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={scrLoadRes}
                    onChange={(e) => setScrLoadRes(parseInt(e.target.value))}
                    className="w-full accent-[#e3b341] h-2.5 cursor-pointer"
                  />
                </div>

                <div className={simZoneStep === 2 ? 'p-3 rounded-xl bg-[#1f6beb]/15 border-2 border-[#58a6ff] shadow-md' : 'p-1'}>
                  <label className="text-white block mb-1.5 font-bold text-[13px]">2. GATE TRIGGER CONTROL:</label>
                  <button
                    onMouseDown={() => {
                      setScrGatePulse(true);
                      setScrLatched(true);
                      if (simZoneStep === 2) setSimZoneStep(3);
                    }}
                    onMouseUp={() => setScrGatePulse(false)}
                    onClick={() => {
                      setScrLatched(!scrLatched);
                      if (simZoneStep === 2) setSimZoneStep(3);
                    }}
                    className={`w-full py-3 px-3 rounded-xl text-[13px] font-mono font-extrabold uppercase transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2 border ${
                      scrLatched
                        ? 'bg-[#238636] text-white border-[#3fb950] animate-pulse'
                        : 'bg-[#21262d] text-[#c9d1d9] border-[#30363d]'
                    }`}
                  >
                    <Zap className="w-4.5 h-4.5 text-yellow-300" />
                    <span>{scrLatched ? 'SCR LATCHED ON' : 'PULSE SCR GATE [CLICK TO LATCH]'}</span>
                  </button>

                  <div className="flex justify-between text-white font-bold text-[13px] mb-1 mt-2.5">
                    <span>FIRING ANGLE (α):</span>
                    <span className="text-[#3fb950] font-black">{scrFiringAlpha}°</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="180"
                    step="5"
                    value={scrFiringAlpha}
                    onChange={(e) => setScrFiringAlpha(parseInt(e.target.value))}
                    className="w-full accent-[#3fb950] h-2.5 cursor-pointer"
                  />
                </div>

                <div className={simZoneStep === 5 ? 'p-3 rounded-xl bg-[#1f6beb]/15 border-2 border-[#58a6ff] shadow-md flex flex-col gap-2' : 'p-1 flex flex-col gap-2'}>
                  <label className="text-[#f85149] block mb-1.5 font-bold text-[13px]">3. FAULT &amp; PROTECTION:</label>
                  <button
                    onClick={() => setScrFault(scrFault === 'none' ? 'dv_dt' : 'none')}
                    className={`w-full py-2.5 rounded-xl text-[13px] font-bold uppercase transition-all cursor-pointer ${
                      scrFault === 'dv_dt'
                        ? 'bg-[#da3633] text-white border border-[#f85149]'
                        : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d]'
                    }`}
                  >
                    {scrFault === 'dv_dt' ? '⚠️ dv/dt FAULT ACTIVE' : 'INJECT dv/dt FAULT'}
                  </button>
                  <button
                    onClick={() => setScrSnubber(!scrSnubber)}
                    className={`w-full py-2 mt-1 rounded-xl text-[12.5px] font-bold uppercase transition-all cursor-pointer ${
                      scrSnubber ? 'bg-[#238636] text-white' : 'bg-[#21262d] text-[#c9d1d9]'
                    }`}
                  >
                    SNUBBER PROTECTION: {scrSnubber ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>
              </div>
            )}

            {(activeTopic === 'diode' || activeTopic === 'rectifiers' || activeTopic === 'controlled') && (
              <div className="text-[13px] text-[#8b949e] font-mono leading-relaxed">
                Interactive parameters active for {activeMeta.title}. Adjust sliders to observe real-time response.
              </div>
            )}
          </div>

          {/* MIDDLE COLUMN: PURE VISUAL SIMULATOR STAGE */}
          <div className="lg:col-span-6 bg-[#161b22] border border-[#30363d] p-4 rounded-2xl flex flex-col gap-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#21262d] pb-2 flex-wrap gap-2">
              <span className="text-xs font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#58a6ff]" />
                <span>REAL-TIME SIMULATOR STAGE</span>
              </span>

              {/* DYNAMIC TOPIC-SPECIFIC SUB-LAB BUTTONS */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {activeTopic === 'diode' && (
                  <>
                    <button
                      onClick={() => setDiodeSubView('iv_curve')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        diodeSubView === 'iv_curve' ? 'bg-[#1f6beb] text-white shadow-md' : 'bg-[#0d1117] text-[#8b949e] hover:text-white'
                      }`}
                    >
                      📈 I-V CURVE
                    </button>
                    <button
                      onClick={() => setDiodeSubView('reverse_recovery')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        diodeSubView === 'reverse_recovery' ? 'bg-cyan-600 text-white shadow-md' : 'bg-[#0d1117] text-cyan-400 hover:text-white'
                      }`}
                    >
                      ⚡ REVERSE RECOVERY (Qrr / trr)
                    </button>
                  </>
                )}

                {activeTopic === 'rectifiers' && (
                  <>
                    <button
                      onClick={() => setRectifierSubView('standard')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        rectifierSubView === 'standard' ? 'bg-[#1f6beb] text-white shadow-md' : 'bg-[#0d1117] text-[#8b949e] hover:text-white'
                      }`}
                    >
                      🔌 RECTIFIERS
                    </button>
                    <button
                      onClick={() => setRectifierSubView('transformer_inrush')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        rectifierSubView === 'transformer_inrush' ? 'bg-[#38bdf8] text-slate-950 shadow-md font-extrabold' : 'bg-[#0d1117] text-[#38bdf8] hover:text-white'
                      }`}
                    >
                      ⚡ B-H HYSTERESIS & INRUSH
                    </button>
                  </>
                )}

                {activeTopic === 'transistor' && (
                  <>
                    <button
                      onClick={() => setTransistorSubView('junction')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        transistorSubView === 'junction' ? 'bg-[#1f6beb] text-white shadow-md' : 'bg-[#0d1117] text-[#8b949e] hover:text-white'
                      }`}
                    >
                      2D CARRIER
                    </button>
                    <button
                      onClick={() => setTransistorSubView('schematic')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        transistorSubView === 'schematic' ? 'bg-[#238636] text-white shadow-md' : 'bg-[#0d1117] text-[#8b949e] hover:text-white'
                      }`}
                    >
                      IEC SCHEMATIC
                    </button>
                    <button
                      onClick={() => setTransistorSubView('miller_plateau')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        transistorSubView === 'miller_plateau' ? 'bg-amber-600 text-white shadow-md' : 'bg-[#0d1117] text-amber-400 hover:text-white'
                      }`}
                    >
                      🔥 MILLER PLATEAU & GATE
                    </button>
                    <button
                      onClick={() => setTransistorSubView('soa_breakdown')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        transistorSubView === 'soa_breakdown' ? 'bg-red-600 text-white shadow-md' : 'bg-[#0d1117] text-red-400 hover:text-white'
                      }`}
                    >
                      ⚡ 2D FBSOA BREAKDOWN
                    </button>
                    <button
                      onClick={() => setTransistorSubView('double_pulse')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        transistorSubView === 'double_pulse' ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg font-extrabold ring-1 ring-cyan-400' : 'bg-[#0d1117] text-cyan-400 hover:text-white'
                      }`}
                    >
                      🔬 DOUBLE-PULSE TEST (DPT)
                    </button>
                    <button
                      onClick={() => setTransistorSubView('spurious_miller')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        transistorSubView === 'spurious_miller' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg font-extrabold ring-1 ring-purple-400' : 'bg-[#0d1117] text-purple-400 hover:text-white'
                      }`}
                    >
                      🛡️ dv/dt SHOOT-THROUGH &amp; AMC
                    </button>
                    <button
                      onClick={() => setTransistorSubView('thermal_runaway')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        transistorSubView === 'thermal_runaway' ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg font-extrabold ring-1 ring-orange-400' : 'bg-[#0d1117] text-orange-400 hover:text-white'
                      }`}
                    >
                      🔥 THERMAL RUNAWAY (MOSFET vs BJT)
                    </button>
                    <button
                      onClick={() => setShowLabReportModal(true)}
                      className="px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg font-extrabold ring-1 ring-emerald-400 hover:brightness-110 flex items-center gap-1"
                    >
                      🎓 PROFESSOR LAB REPORT
                    </button>
                  </>
                )}

                {activeTopic === 'scr' && (
                  <>
                    <button
                      onClick={() => setScrSubView('vi_curve_carrier')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'vi_curve_carrier' ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md font-black ring-1 ring-emerald-400' : 'bg-[#0d1117] text-emerald-400 hover:text-white'
                      }`}
                    >
                      📈 DYNAMIC V-I TRACER &amp; PNPN CARRIER
                    </button>
                    <button
                      onClick={() => setScrSubView('two_transistor_latch')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'two_transistor_latch' ? 'bg-indigo-600 text-white shadow-md' : 'bg-[#0d1117] text-indigo-400 hover:text-white'
                      }`}
                    >
                      🔁 TWO-TRANSISTOR LATCH (IL / IH)
                    </button>
                    <button
                      onClick={() => setScrSubView('five_turn_on')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'five_turn_on' ? 'bg-amber-600 text-white shadow-md font-black' : 'bg-[#0d1117] text-amber-400 hover:text-white'
                      }`}
                    >
                      ⚡ ALL 5 TURN-ON MODES
                    </button>
                    <button
                      onClick={() => setScrSubView('didt_spreading')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'didt_spreading' ? 'bg-rose-600 text-white shadow-md font-black' : 'bg-[#0d1117] text-rose-400 hover:text-white'
                      }`}
                    >
                      🔥 di/dt PLASMA SPREADING
                    </button>
                    <button
                      onClick={() => setScrSubView('forced_commutation')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'forced_commutation' ? 'bg-sky-600 text-white shadow-md font-black' : 'bg-[#0d1117] text-sky-400 hover:text-white'
                      }`}
                    >
                      🛡️ FORCED COMMUTATION (CLASSES A-F)
                    </button>
                    <button
                      onClick={() => setScrSubView('reverse_recovery_tq')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'reverse_recovery_tq' ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md font-black ring-1 ring-purple-400' : 'bg-[#0d1117] text-purple-400 hover:text-white'
                      }`}
                    >
                      ⏱️ REVERSE RECOVERY (tq vs tc)
                    </button>
                    <button
                      onClick={() => setScrSubView('six_pulse_bridge')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'six_pulse_bridge' ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md font-black ring-1 ring-amber-400' : 'bg-[#0d1117] text-amber-400 hover:text-white'
                      }`}
                    >
                      🔄 6-PULSE GRAETZ BRIDGE (Ls &amp; µ)
                    </button>
                    <button
                      onClick={() => setScrSubView('inverter_regeneration')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'inverter_regeneration' ? 'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md font-black ring-1 ring-rose-400' : 'bg-[#0d1117] text-rose-400 hover:text-white'
                      }`}
                    >
                      ⚡ INVERTER REGENERATION (α &gt; 90°)
                    </button>
                    <button
                      onClick={() => setScrSubView('gate_picket_fence')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'gate_picket_fence' ? 'bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white shadow-md font-black ring-1 ring-pink-400' : 'bg-[#0d1117] text-pink-400 hover:text-white'
                      }`}
                    >
                      📡 PICKET-FENCE GATE DRIVE
                    </button>
                    <button
                      onClick={() => setScrSubView('classroom_drills')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'classroom_drills' ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md font-black ring-1 ring-emerald-400' : 'bg-[#0d1117] text-emerald-400 hover:text-white'
                      }`}
                    >
                      🎓 PROFESSOR LAB DRILLS (PDF)
                    </button>
                    <button
                      onClick={() => setScrSubView('snubber_dvdt')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'snubber_dvdt' ? 'bg-purple-600 text-white shadow-md font-extrabold' : 'bg-[#0d1117] text-purple-400 hover:text-white'
                      }`}
                    >
                      ⏱️ dv/dt &amp; RC SNUBBER
                    </button>
                    <button
                      onClick={() => setScrSubView('sld')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        scrSubView === 'sld' ? 'bg-[#1f6beb] text-white shadow-md' : 'bg-[#0d1117] text-[#8b949e] hover:text-white'
                      }`}
                    >
                      🎛️ SCR SCHEMATIC &amp; α-FIRING
                    </button>
                  </>
                )}

                {activeTopic === 'controlled' && (
                  <>
                    <button
                      onClick={() => setControlledSubView('ccm_dcm_boundary')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'ccm_dcm_boundary' ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md font-black ring-1 ring-purple-400' : 'bg-[#0d1117] text-purple-400 hover:text-white'
                      }`}
                    >
                      📈 CCM vs. DCM BOUNDARY (β TRACER)
                    </button>
                    <button
                      onClick={() => setControlledSubView('semi_vs_full')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'semi_vs_full' ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md font-black ring-1 ring-emerald-400' : 'bg-[#0d1117] text-emerald-400 hover:text-white'
                      }`}
                    >
                      ⚡ SEMI vs. FULL CONVERTER
                    </button>
                    <button
                      onClick={() => setControlledSubView('power_factor_pqs')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'power_factor_pqs' ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md font-black ring-1 ring-blue-400' : 'bg-[#0d1117] text-blue-400 hover:text-white'
                      }`}
                    >
                      📊 P-Q-S POWER FACTOR &amp; PHASOR
                    </button>
                    <button
                      onClick={() => setControlledSubView('overlap_notching')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'overlap_notching' ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md font-black ring-1 ring-amber-400' : 'bg-[#0d1117] text-amber-400 hover:text-white'
                      }`}
                    >
                      ⚡ OVERLAP &amp; NOTCHING (IEEE 519)
                    </button>
                    <button
                      onClick={() => setControlledSubView('harmonics_fft')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'harmonics_fft' ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-md font-black ring-1 ring-cyan-400' : 'bg-[#0d1117] text-cyan-400 hover:text-white'
                      }`}
                    >
                      🎵 HARMONICS FFT &amp; TRAP FILTER
                    </button>
                    <button
                      onClick={() => setControlledSubView('twelve_pulse')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'twelve_pulse' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md font-black ring-1 ring-indigo-400' : 'bg-[#0d1117] text-indigo-400 hover:text-white'
                      }`}
                    >
                      🌀 12-PULSE &amp; Y-Δ CANCELLATION
                    </button>
                    <button
                      onClick={() => setControlledSubView('inversion_regen')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'inversion_regen' ? 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-md font-black ring-1 ring-rose-400' : 'bg-[#0d1117] text-rose-400 hover:text-white'
                      }`}
                    >
                      ⚡ INVERSION &amp; COMMUTATION FAILURE
                    </button>
                    <button
                      onClick={() => setControlledSubView('dual_converter')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'dual_converter' ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md font-black ring-1 ring-teal-400' : 'bg-[#0d1117] text-teal-400 hover:text-white'
                      }`}
                    >
                      🔄 DUAL CONVERTER 4-QUADRANT DRIVE
                    </button>
                    <button
                      onClick={() => setControlledSubView('faults_drift')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'faults_drift' ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-md font-black ring-1 ring-rose-400' : 'bg-[#0d1117] text-rose-400 hover:text-white'
                      }`}
                    >
                      ⚠️ FAULTS, ASYMMETRY &amp; SATURATION
                    </button>
                    <button
                      onClick={() => setControlledSubView('classroom_drills')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'classroom_drills' ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 shadow-md font-black ring-1 ring-amber-400' : 'bg-[#0d1117] text-amber-400 hover:text-white'
                      }`}
                    >
                      🎓 PROFESSOR CLASSROOM DRILLS
                    </button>
                    <button
                      onClick={() => setControlledSubView('sld')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        controlledSubView === 'sld' ? 'bg-[#1f6beb] text-white shadow-md' : 'bg-[#0d1117] text-[#8b949e] hover:text-white'
                      }`}
                    >
                      🎛️ 3-PHASE 6-PULSE SCHEMATIC
                    </button>
                  </>
                )}

                {activeTopic === 'pwm' && (
                  <>
                    <button
                      onClick={() => setPwmSubView('spwm')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        pwmSubView === 'spwm' ? 'bg-[#1f6beb] text-white shadow-md' : 'bg-[#0d1117] text-[#8b949e] hover:text-white'
                      }`}
                    >
                      ⚡ PWM FOUNDATION COCKPIT (SLD / SCOPE / SPECTRUM)
                    </button>
                    <button
                      onClick={() => setPwmSubView('carrier_lab')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        pwmSubView === 'carrier_lab' ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md font-extrabold ring-1 ring-cyan-400' : 'bg-[#0d1117] text-cyan-400 hover:text-white'
                      }`}
                    >
                      🔬 DEDICATED CARRIER BENCHMARK LAB
                    </button>
                    <button
                      onClick={() => setPwmSubView('grid_tied_pll')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        pwmSubView === 'grid_tied_pll' ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md font-extrabold ring-1 ring-teal-400' : 'bg-[#0d1117] text-teal-400 hover:text-white'
                      }`}
                    >
                      🌐 GRID-TIED INVERTER &amp; DQ-PLL
                    </button>
                    <button
                      onClick={() => setPwmSubView('llc_resonant')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${
                        pwmSubView === 'llc_resonant' ? 'bg-indigo-600 text-white shadow-md font-extrabold' : 'bg-[#0d1117] text-indigo-400 hover:text-white'
                      }`}
                    >
                      🔄 RESONANT LLC (ZVS / ZCS)
                    </button>
                    <button
                      onClick={() => setPwmSubView('professor_drills')}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                        pwmSubView === 'professor_drills' ? 'bg-pink-600 text-white shadow-md font-extrabold' : 'bg-[#0d1117] text-pink-400 hover:text-white'
                      }`}
                    >
                      🎓 PROFESSOR CLASSROOM DRILLS
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* DEDICATED NEW ADVANCED PHYSICS LABS */}
            {activeTopic === 'diode' && diodeSubView === 'reverse_recovery' ? (
              <DiodeReverseRecoveryLab />
            ) : activeTopic === 'rectifiers' && rectifierSubView === 'transformer_inrush' ? (
              <TransformerHysteresisInrushLab />
            ) : activeTopic === 'transistor' && transistorSubView === 'miller_plateau' ? (
              <GateDriveMillerPlateauLab />
            ) : activeTopic === 'transistor' && transistorSubView === 'soa_breakdown' ? (
              <SafeOperatingAreaLab />
            ) : activeTopic === 'transistor' && transistorSubView === 'double_pulse' ? (
              <DoublePulseTestLab />
            ) : activeTopic === 'transistor' && transistorSubView === 'spurious_miller' ? (
              <SpuriousMillerShootThroughLab />
            ) : activeTopic === 'transistor' && transistorSubView === 'thermal_runaway' ? (
              <TransistorThermalRunawayLab />
            ) : activeTopic === 'scr' && scrSubView === 'vi_curve_carrier' ? (
              <SCRDynamicVICurveAndCarrierLab />
            ) : activeTopic === 'scr' && scrSubView === 'two_transistor_latch' ? (
              <SCRRegenerativeLatchLab />
            ) : activeTopic === 'scr' && scrSubView === 'five_turn_on' ? (
              <SCRFiveTurnOnModesLab />
            ) : activeTopic === 'scr' && scrSubView === 'didt_spreading' ? (
              <SCRDiDtCurrentSpreadingLab />
            ) : activeTopic === 'scr' && scrSubView === 'forced_commutation' ? (
              <SCRForcedCommutationLab />
            ) : activeTopic === 'scr' && scrSubView === 'reverse_recovery_tq' ? (
              <SCRReverseRecoveryTqLab />
            ) : activeTopic === 'scr' && scrSubView === 'six_pulse_bridge' ? (
              <SCRSixPulseBridgeExplorerLab />
            ) : activeTopic === 'scr' && scrSubView === 'inverter_regeneration' ? (
              <SCRInverterRegenerationLab />
            ) : activeTopic === 'scr' && scrSubView === 'gate_picket_fence' ? (
              <SCRGateDrivePicketFenceLab />
            ) : activeTopic === 'scr' && scrSubView === 'classroom_drills' ? (
              <SCRProfessorClassroomDrillsLab />
            ) : activeTopic === 'scr' && scrSubView === 'snubber_dvdt' ? (
              <SCRSnubberDvDtLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'ccm_dcm_boundary' ? (
              <PhaseControlCcmDcmBoundaryLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'semi_vs_full' ? (
              <PhaseControlSemiVsFullConverterLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'power_factor_pqs' ? (
              <PhaseControlPowerFactorPhasorLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'overlap_notching' ? (
              <PhaseControlOverlapNotchingLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'harmonics_fft' ? (
              <PhaseControlHarmonicsFftLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'twelve_pulse' ? (
              <PhaseControlTwelvePulseBridgeLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'inversion_regen' ? (
              <PhaseControlInversionRegenLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'dual_converter' ? (
              <PhaseControlDualConverterLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'faults_drift' ? (
              <PhaseControlFaultsDriftLab />
            ) : activeTopic === 'controlled' && controlledSubView === 'classroom_drills' ? (
              <PhaseControlProfessorDrillsLab />
            ) : activeTopic === 'pwm' && pwmSubView === 'carrier_lab' ? (
              <PWMCarrierModulationLab onClose={() => setPwmSubView('spwm')} />
            ) : activeTopic === 'pwm' && pwmSubView === 'grid_tied_pll' ? (
              <GridTiedInverterPllLab onClose={() => setPwmSubView('spwm')} />
            ) : activeTopic === 'pwm' && pwmSubView === 'llc_resonant' ? (
              <LLCResonantConverterLab />
            ) : activeTopic === 'pwm' && pwmSubView === 'professor_drills' ? (
              <PWMProfessorClassroomDrillsLab />
            ) : activeTopic === 'pwm' ? (
              <PWMVisualStage
                modulationType={pwmModulationType}
                setModulationType={setPwmModulationType}
                busVoltage={busVoltage}
                pwmMa={pwmMa}
                pwmFc={pwmFc}
                pwmF1={pwmF1}
                pwmDeadTime={pwmDeadTime}
                rectifierLoad={rectifierLoad}
                filterL_mH={pwmFilterL}
                filterC_uF={pwmFilterC}
                time={time}
                timeSpeed={timeSpeed}
                isPlaying={isPlaying}
              />
            ) : (
              <>
                {/* PURE CANVAS / SVG VISUAL STAGE */}
                <div className="w-full bg-[#0d1117] border border-[#30363d] rounded-xl overflow-hidden relative p-2 min-h-[300px] flex flex-col items-center justify-center">
              {activeTopic === 'controlled' && (
                <div className="w-full bg-[#161b22] border border-[#bc8cff]/50 rounded-lg p-2.5 mb-2 font-mono text-[11px] text-white shadow-md flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold text-[#bc8cff] uppercase tracking-wider flex items-center gap-1">
                      ⚡ SYSTEM HEADER:
                    </span>
                    <span className="bg-[#0d1117] px-2 py-0.5 rounded border border-[#30363d] text-[#c9d1d9]">
                      V<sub>LL</sub> = <b className="text-white">415V RMS</b>
                    </span>
                    <span className="bg-[#0d1117] px-2 py-0.5 rounded border border-[#30363d] text-[#c9d1d9]">
                      f = <b className="text-white">50Hz</b> (ω=314.16 rad/s)
                    </span>
                    <span className="bg-[#0d1117] px-2 py-0.5 rounded border border-[#30363d] text-[#c9d1d9]">
                      V<sub>dc0</sub> = 1.35 × V<sub>LL</sub> = <b className="text-[#3fb950]">560.4V</b>
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="bg-[#0d1117] px-2 py-0.5 rounded border border-[#58a6ff]/40 text-[#58a6ff] font-bold">
                      Formula: V<sub>dc</sub> = V<sub>dc0</sub>·cosα - ΔV
                    </span>
                    <span className="bg-[#0d1117] px-2 py-0.5 rounded border border-[#e3b341]/40 text-[#e3b341]">
                      ΔV = (3/π)ωL<sub>c</sub>I<sub>dc</sub> = <b>{((3 / Math.PI) * 2 * Math.PI * 50 * (commutationLc / 1000) * ctrlLoadCurrent).toFixed(1)}V</b>
                    </span>
                    <span className="bg-[#238636]/30 border border-[#3fb950] px-2.5 py-0.5 rounded text-[#3fb950] font-extrabold text-xs">
                      V<sub>dc</sub> = {(((3 * Math.sqrt(2) / Math.PI) * 415) * Math.cos((firingAngle * Math.PI) / 180) - ((3 / Math.PI) * 2 * Math.PI * 50 * (commutationLc / 1000) * ctrlLoadCurrent)).toFixed(1)}V
                    </span>
                  </div>
                </div>
              )}
              <svg viewBox="0 0 500 280" className="w-full h-auto max-h-[340px]">
                {activeTopic === 'transistor' ? (
                  transistorSubView === 'junction' ? (
                    <g transform="translate(0, 15)">
                      <rect x="150" y="50" width="200" height="180" fill="#161b22" stroke="#30363d" strokeWidth="2" rx="8" />
                      <text x="250" y="30" textAnchor="middle" fill="#58a6ff" fontSize="11" fontWeight="bold">
                        {transistorType.toUpperCase()} SEMICONDUCTOR JUNCTION CARRIER DRIFT
                      </text>

                      <rect x="160" y="60" width="180" height="40" fill="#1f6beb" fillOpacity={0.3} stroke="#1f6beb" strokeWidth="1" />
                      <text x="250" y="85" textAnchor="middle" fill="#58a6ff" fontSize="10" fontWeight="bold">Collector (N-type)</text>

                      <rect x="160" y="100" width="180" height="50" fill="#8957e5" fillOpacity={0.3} stroke="#8957e5" strokeWidth="1" />
                      <text x="250" y="130" textAnchor="middle" fill="#d2a8ff" fontSize="10" fontWeight="bold">Base P-Layer (W_b = 2.5µm)</text>

                      <rect x="160" y="150" width="180" height="70" fill="#3fb950" fillOpacity={0.3} stroke="#3fb950" strokeWidth="1" />
                      <text x="250" y="190" textAnchor="middle" fill="#3fb950" fontSize="10" fontWeight="bold">Emitter (Heavy N+)</text>

                      {gateDriveOn && transistorFault !== 'gate_open' && (
                        <g>
                          {[0, 0.25, 0.5, 0.75].map((offset, i) => {
                            const p = (((time * 1.5 + offset) % 1 + 1) % 1);
                            return (
                              <circle key={i} cx={210 + (i % 2) * 40} cy={55 + p * 160} r="3.5" fill="#58a6ff" />
                            );
                          })}
                          {[0, 0.5].map((offset, i) => {
                            const p = (((time * 2 + offset) % 1 + 1) % 1);
                            return (
                              <circle key={i} cx={50 + p * 110} cy="125" r="3.5" fill="#f85149" />
                            );
                          })}
                        </g>
                      )}
                    </g>
                  ) : (
                    <g transform="translate(0, 15)">
                    {/* --- EDUCATIONAL IEC 60617 / IEC 61082-1 SLD SCHEMATIC VIEW --- */}
                    {(() => {
                      const isConduction = gateDriveOn && transistorFault !== 'gate_open';
                      const isGateFault = transistorFault === 'gate_open';
                      const vSupply = 12.0;
                      const currentVal = isConduction ? (transistorCurrent > 0 ? transistorCurrent : 1.0) : 0.0;

                      let vSwitch = 12.0;
                      let vDrive = 0.0;
                      let rGateText = '10 Ω';
                      let deviceName = 'Power MOSFET (N-Channel)';
                      let vSwitchLabel = 'VDS';
                      let vDriveLabel = 'VGS';
                      let term1 = 'Drain (D)';
                      let term2 = 'Gate (G)';
                      let term3 = 'Source (S)';

                      if (transistorType === 'mosfet') {
                        deviceName = 'Power MOSFET (N-Channel Enhancement)';
                        vSwitchLabel = 'VDS';
                        vDriveLabel = 'VGS';
                        rGateText = '10 Ω';
                        vSwitch = isConduction ? 0.15 : 12.0;
                        vDrive = isConduction ? (gateVoltage > 0 ? gateVoltage : 10.0) : 0.0;
                        term1 = 'Drain (D)';
                        term2 = 'Gate (G)';
                        term3 = 'Source (S)';
                      } else if (transistorType === 'bjt') {
                        deviceName = 'NPN Transistor (BJT)';
                        vSwitchLabel = 'VCE';
                        vDriveLabel = 'VBE';
                        rGateText = '1.0 kΩ';
                        vSwitch = isConduction ? 0.30 : 12.0;
                        vDrive = isConduction ? 0.70 : 0.0;
                        term1 = 'Collector (C)';
                        term2 = 'Base (B)';
                        term3 = 'Emitter (E)';
                      } else if (transistorType === 'igbt') {
                        deviceName = 'N-Channel IGBT';
                        vSwitchLabel = 'VCE';
                        vDriveLabel = 'VGE';
                        rGateText = '10 Ω';
                        vSwitch = isConduction ? 1.50 : 12.0;
                        vDrive = isConduction ? (gateVoltage > 0 ? gateVoltage : 15.0) : 0.0;
                        term1 = 'Collector (C)';
                        term2 = 'Gate (G)';
                        term3 = 'Emitter (E)';
                      }

                      const vLoad = isConduction ? (vSupply - vSwitch).toFixed(2) : '0.00';

                      return (
                        <g transform="scale(0.92) translate(20, 5)">
                          {/* 1. SCHEMATIC HEADER BANNER */}
                          <text x="250" y="20" textAnchor="middle" fill="#d2a8ff" fontSize="11" fontFamily="monospace" fontWeight="bold">
                            EDUCATIONAL IEC 60617 / IEC 61082-1 SCHEMATIC — 12V DC SWITCHING CIRCUIT
                          </text>

                          <text x="250" y="35" textAnchor="middle" fill={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#8b949e'} fontSize="10" fontFamily="monospace" fontWeight="bold">
                            Q1: {deviceName} [{isGateFault ? '🚨 GATE OPEN FAULT' : isPwmMode ? `⚡ PWM SWITCHING (${pwmDuty}% DUTY)` : isConduction ? '✓ CONDUCTION (ON)' : 'OFF (CUTOFF)'}]
                          </text>

                          {/* 2. ORTHOGONAL CONDUCTOR WIRES (IEC 61082-1) */}
                          <path
                            d="M 50 115 L 50 60 L 420 60"
                            stroke={isConduction ? '#3fb950' : '#58a6ff'}
                            strokeWidth={isConduction ? '3' : '2.5'}
                            fill="none"
                          />
                          
                          <circle cx="50" cy="60" r="3.5" fill="#58a6ff" />
                          <circle cx="340" cy="60" r="3.5" fill={isConduction ? '#3fb950' : '#58a6ff'} />
                          <circle cx="420" cy="60" r="3.5" fill={isConduction ? '#3fb950' : '#58a6ff'} />

                          <path
                            d="M 340 115 L 340 150 L 250 150 L 250 162"
                            stroke={isConduction ? '#3fb950' : '#484f58'}
                            strokeWidth={isConduction ? '3' : '2.5'}
                            fill="none"
                          />

                          <path
                            d="M 420 115 L 420 150 L 340 150"
                            stroke={isConduction ? '#3fb950' : '#484f58'}
                            strokeWidth={isConduction ? '3' : '2.5'}
                            fill="none"
                          />
                          <circle cx="340" cy="150" r="3.5" fill={isConduction ? '#3fb950' : '#484f58'} />
                          <circle cx="420" cy="150" r="3.5" fill={isConduction ? '#3fb950' : '#484f58'} />

                          <path
                            d="M 250 218 L 250 240 L 50 240 L 50 145"
                            stroke={isConduction ? '#3fb950' : '#8b949e'}
                            strokeWidth={isConduction ? '3' : '2.5'}
                            fill="none"
                          />
                          <circle cx="250" cy="240" r="3.5" fill="#8b949e" />
                          <circle cx="50" cy="240" r="3.5" fill="#8b949e" />

                          {/* 3. V1 — 12 V DC POWER SUPPLY */}
                          <g transform="translate(50, 130)">
                            <circle cx="0" cy="0" r="15" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
                            <text x="0" y="-4" textAnchor="middle" fill="#f85149" fontSize="10" fontFamily="monospace" fontWeight="bold">+</text>
                            <text x="0" y="8" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace" fontWeight="bold">−</text>
                            <text x="-25" y="-2" textAnchor="end" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">V1</text>
                            <text x="-25" y="10" textAnchor="end" fill="#8b949e" fontSize="8" fontFamily="monospace">12 V DC</text>
                          </g>
                          <text x="50" y="52" textAnchor="middle" fill="#f85149" fontSize="8" fontFamily="monospace" fontWeight="bold">+12V</text>
                          <text x="50" y="253" textAnchor="middle" fill="#58a6ff" fontSize="8" fontFamily="monospace" fontWeight="bold">0V / GND</text>

                          {/* 4. GATE DRIVER U1 & RESISTOR R1 */}
                          <g transform="translate(90, 190)">
                            <rect x="-24" y="-16" width="48" height="32" fill="#161b22" stroke={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#30363d'} strokeWidth="1.5" rx="4" />
                            <text x="0" y="-3" textAnchor="middle" fill="#58a6ff" fontSize="8" fontFamily="monospace" fontWeight="bold">U1 DRIVE</text>
                            <text x="0" y="9" textAnchor="middle" fill={isConduction ? '#3fb950' : '#8b949e'} fontSize="8" fontFamily="monospace">
                              {isPwmMode ? `PWM ${pwmDuty}%` : isConduction ? 'HIGH' : 'LOW'}
                            </text>
                          </g>

                          <line x1="114" y1="190" x2="135" y2="190" stroke={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#484f58'} strokeWidth="2" />

                          <g transform="translate(150, 190)">
                            <rect x="-15" y="-8" width="30" height="16" fill="#161b22" stroke="#d2a8ff" strokeWidth="1.5" rx="2" />
                            <text x="0" y="3" textAnchor="middle" fill="#d2a8ff" fontSize="8" fontFamily="monospace" fontWeight="bold">R1</text>
                            <text x="0" y="-12" textAnchor="middle" fill="#e3b341" fontSize="8" fontFamily="monospace">{rGateText}</text>
                          </g>

                          <line
                            x1="165"
                            y1="190"
                            x2="222"
                            y2="190"
                            stroke={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#484f58'}
                            strokeWidth="2"
                            strokeDasharray={isGateFault ? '3 3' : 'none'}
                          />

                          {isGateFault && (
                            <g transform="translate(193, 190)">
                              <circle cx="0" cy="0" r="7" fill="#da3633" />
                              <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">✕</text>
                            </g>
                          )}

                          {/* 5. LOAD (RL) & FREEWHEEL DIODE (D1) */}
                          <g transform="translate(340, 88)">
                            <circle
                              cx="0"
                              cy="0"
                              r="16"
                              fill={isConduction ? '#f59e0b' : '#161b22'}
                              stroke={isConduction ? '#fbbf24' : '#484f58'}
                              strokeWidth="2"
                            />
                            <path
                              d="M -7 5 L -3 -4 L 0 3 L 3 -4 L 7 5"
                              fill="none"
                              stroke={isConduction ? '#ffffff' : '#8b949e'}
                              strokeWidth="1.5"
                            />
                            {isConduction && (
                              <g stroke="#fbbf24" strokeWidth="1.5">
                                <line x1="-22" y1="0" x2="-18" y2="0" />
                                <line x1="18" y1="0" x2="22" y2="0" />
                                <line x1="0" y1="-22" x2="0" y2="-18" />
                                <line x1="-15" y1="-15" x2="-12" y2="-12" />
                                <line x1="15" y1="-15" x2="12" y2="-12" />
                              </g>
                            )}
                            <text x="-24" y="-3" textAnchor="end" fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold">RL</text>
                            <text x="-24" y="9" textAnchor="end" fill="#8b949e" fontSize="8" fontFamily="monospace">12V 12Ω</text>
                            <text x="24" y="3" textAnchor="start" fill={isConduction ? '#3fb950' : '#8b949e'} fontSize="8" fontFamily="monospace" fontWeight="bold">
                              V_load = {vLoad}V
                            </text>
                          </g>

                          <g transform="translate(420, 88)">
                            <line x1="-10" y1="-10" x2="10" y2="-10" stroke="#e3b341" strokeWidth="2" />
                            <polygon points="0,-10 -10,10 10,10" fill="#161b22" stroke="#e3b341" strokeWidth="1.5" />
                            <line x1="0" y1="-10" x2="0" y2="-28" stroke={isConduction ? '#3fb950' : '#58a6ff'} strokeWidth="2" />
                            <line x1="0" y1="10" x2="0" y2="27" stroke={isConduction ? '#3fb950' : '#484f58'} strokeWidth="2" />
                            <text x="14" y="-2" textAnchor="start" fill="#e3b341" fontSize="8" fontFamily="monospace" fontWeight="bold">D1 (FWD)</text>
                            <text x="14" y="9" textAnchor="start" fill="#8b949e" fontSize="7" fontFamily="monospace">Freewheel</text>
                          </g>

                          {/* 6. AMMETER SENSOR A1 */}
                          <g transform="translate(295, 150)">
                            <circle cx="0" cy="0" r="10" fill="#161b22" stroke="#58a6ff" strokeWidth="1.5" />
                            <text x="0" y="3" textAnchor="middle" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">A1</text>
                            <text x="0" y="-13" textAnchor="middle" fill={isConduction ? '#3fb950' : '#8b949e'} fontSize="8" fontFamily="monospace" fontWeight="bold">
                              I = {currentVal.toFixed(1)} A
                            </text>
                          </g>

                          {/* 7. STANDARDIZED IEC 60617 TRANSISTOR SYMBOL Q1 */}
                          <g transform="translate(250, 190)">
                            <circle
                              cx="0"
                              cy="0"
                              r="24"
                              fill="#161b22"
                              stroke={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#8957e5'}
                              strokeWidth="2"
                            />

                            {transistorType === 'mosfet' && (
                              <g>
                                <line x1="-12" y1="-14" x2="-12" y2="14" stroke="#ffffff" strokeWidth="2.5" />
                                <line x1="-6" y1="-14" x2="-6" y2="-6" stroke="#ffffff" strokeWidth="2.5" />
                                <line x1="-6" y1="-3" x2="-6" y2="3" stroke="#ffffff" strokeWidth="2.5" />
                                <line x1="-6" y1="6" x2="-6" y2="14" stroke="#ffffff" strokeWidth="2.5" />
                                <line x1="-6" y1="-10" x2="8" y2="-10" stroke="#58a6ff" strokeWidth="2" />
                                <line x1="8" y1="-10" x2="8" y2="-24" stroke="#58a6ff" strokeWidth="2" />
                                <line x1="-6" y1="10" x2="8" y2="10" stroke="#3fb950" strokeWidth="2" />
                                <line x1="8" y1="10" x2="8" y2="24" stroke="#3fb950" strokeWidth="2" />
                                <line x1="-6" y1="0" x2="8" y2="0" stroke="#ffffff" strokeWidth="2" />
                                <line x1="8" y1="0" x2="8" y2="10" stroke="#ffffff" strokeWidth="2" />
                                <polygon points="-6,0 2,-4 2,4" fill="#3fb950" />
                                <line x1="-24" y1="0" x2="-12" y2="0" stroke="#d2a8ff" strokeWidth="2" />
                              </g>
                            )}

                            {transistorType === 'bjt' && (
                              <g>
                                <line x1="-8" y1="-14" x2="-8" y2="14" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                                <line x1="-24" y1="0" x2="-8" y2="0" stroke="#d2a8ff" strokeWidth="2" />
                                <line x1="-8" y1="-8" x2="10" y2="-18" stroke="#58a6ff" strokeWidth="2" />
                                <line x1="10" y1="-18" x2="10" y2="-24" stroke="#58a6ff" strokeWidth="2" />
                                <line x1="-8" y1="8" x2="10" y2="18" stroke="#3fb950" strokeWidth="2" />
                                <line x1="10" y1="18" x2="10" y2="24" stroke="#3fb950" strokeWidth="2" />
                                <polygon points="10,18 0,11 4,21" fill="#3fb950" />
                              </g>
                            )}

                            {transistorType === 'igbt' && (
                              <g>
                                <line x1="-12" y1="-14" x2="-12" y2="14" stroke="#ffffff" strokeWidth="2.5" />
                                <line x1="-6" y1="-14" x2="-6" y2="14" stroke="#ffffff" strokeWidth="2.5" />
                                <line x1="-24" y1="0" x2="-12" y2="0" stroke="#d2a8ff" strokeWidth="2" />
                                <line x1="-6" y1="-8" x2="10" y2="-18" stroke="#58a6ff" strokeWidth="2" />
                                <line x1="10" y1="-18" x2="10" y2="-24" stroke="#58a6ff" strokeWidth="2" />
                                <line x1="-6" y1="8" x2="10" y2="18" stroke="#3fb950" strokeWidth="2" />
                                <line x1="10" y1="18" x2="10" y2="24" stroke="#3fb950" strokeWidth="2" />
                                <polygon points="10,18 0,11 4,21" fill="#3fb950" />
                              </g>
                            )}

                            <text x="14" y="-18" fill="#58a6ff" fontSize="8" fontFamily="monospace" fontWeight="bold">{term1[0]}</text>
                            <text x="-24" y="-8" fill="#d2a8ff" fontSize="8" fontFamily="monospace" fontWeight="bold">{term2[0]}</text>
                            <text x="14" y="22" fill="#3fb950" fontSize="8" fontFamily="monospace" fontWeight="bold">{term3[0]}</text>
                            <text x="32" y="3" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">Q1</text>

                            <text x="0" y="36" textAnchor="middle" fill={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#8b949e'} fontSize="8" fontFamily="monospace" fontWeight="bold">
                              {isGateFault ? 'OPEN' : isConduction ? `SAT (${vSwitchLabel}=${vSwitch}V)` : `CUTOFF (${vSwitchLabel}=12V)`}
                            </text>
                          </g>

                          {/* 8. VOLTMETER PROBES (VGS/VBE & VDS/VCE) */}
                          <g transform="translate(195, 222)">
                            <rect x="-24" y="-8" width="48" height="16" fill="#161b22" stroke="#d2a8ff" strokeWidth="1" rx="3" />
                            <text x="0" y="3" textAnchor="middle" fill="#d2a8ff" fontSize="7" fontFamily="monospace" fontWeight="bold">
                              {vDriveLabel} = {vDrive.toFixed(1)}V
                            </text>
                          </g>

                          <g transform="translate(305, 190)">
                            <rect x="-26" y="-8" width="52" height="16" fill="#161b22" stroke="#e3b341" strokeWidth="1" rx="3" />
                            <text x="0" y="3" textAnchor="middle" fill="#e3b341" fontSize="7" fontFamily="monospace" fontWeight="bold">
                              {vSwitchLabel} = {vSwitch.toFixed(2)}V
                            </text>
                          </g>

                          {/* 9. GROUND / 0V RETURN SYMBOL */}
                          <g transform="translate(250, 245)">
                            <line x1="-14" y1="0" x2="14" y2="0" stroke="#8b949e" strokeWidth="2.5" />
                            <line x1="-9" y1="4" x2="9" y2="4" stroke="#8b949e" strokeWidth="2" />
                            <line x1="-4" y1="8" x2="4" y2="8" stroke="#8b949e" strokeWidth="1.5" />
                            <text x="0" y="18" textAnchor="middle" fill="#8b949e" fontSize="7" fontFamily="monospace">0V / GND</text>
                          </g>

                          {/* 10. ANIMATED CURRENT FLOW DOTS WHEN ON */}
                          {isConduction && (
                            <g>
                              {[0, 0.2, 0.4, 0.6, 0.8].map((offset, i) => {
                                const p = (((time * 1.2 + offset) % 1 + 1) % 1);
                                let cx = 50;
                                let cy = 60;
                                if (p < 0.3) {
                                  cx = 50 + (p / 0.3) * 290;
                                  cy = 60;
                                } else if (p < 0.5) {
                                  const p2 = (p - 0.3) / 0.2;
                                  if (p2 < 0.6) {
                                    cx = 340;
                                    cy = 60 + (p2 / 0.6) * 90;
                                  } else {
                                    cx = 340 - ((p2 - 0.6) / 0.4) * 90;
                                    cy = 150;
                                  }
                                } else if (p < 0.8) {
                                  const p3 = (p - 0.5) / 0.3;
                                  cx = 250;
                                  cy = 150 + p3 * 90;
                                } else {
                                  const p4 = (p - 0.8) / 0.2;
                                  if (p4 < 0.7) {
                                    cx = 250 - (p4 / 0.7) * 200;
                                    cy = 240;
                                  } else {
                                    cx = 50;
                                    cy = 240 - ((p4 - 0.7) / 0.3) * 110;
                                  }
                                }
                                return <circle key={i} cx={cx} cy={cy} r="3" fill="#3fb950" />;
                              })}

                              <g fill="#3fb950" opacity="0.8">
                                <polygon points="180,60 174,56 174,64" />
                                <polygon points="340,138 336,132 344,132" />
                                <polygon points="250,228 246,222 254,222" />
                              </g>
                            </g>
                          )}

                          {/* 11. EDUCATIONAL ANNOTATION BADGES */}
                          <g opacity="0.85">
                            <text x="50" y="158" textAnchor="middle" fill="#58a6ff" fontSize="7" fontFamily="monospace">① DC Source</text>
                            <text x="90" y="215" textAnchor="middle" fill="#58a6ff" fontSize="7" fontFamily="monospace">② Drive Unit</text>
                            <text x="250" y="263" textAnchor="middle" fill="#3fb950" fontSize="7" fontFamily="monospace">③ Switch Q1</text>
                            <text x="340" y="48" textAnchor="middle" fill="#fbbf24" fontSize="7" fontFamily="monospace">④ Load RL</text>
                            <text x="420" y="48" textAnchor="middle" fill="#e3b341" fontSize="7" fontFamily="monospace">⑤ FWD D1</text>
                          </g>
                        </g>
                      );
                    })()}</g>
                  )
                ) : activeTopic === 'scr' ? (
                  transistorSubView === 'junction' ? (
                    <g transform="translate(0, 10)">
                      <rect x="140" y="45" width="220" height="195" fill="#161b22" stroke="#3fb950" strokeWidth="2" rx="8" />
                      <text x="250" y="25" textAnchor="middle" fill="#3fb950" fontSize="11" fontWeight="bold">
                        SCR PNPN 4-LAYER JUNCTION CARRIER LATCHING (IEC 60747)
                      </text>

                      <rect x="150" y="55" width="200" height="40" fill="#1f6beb" fillOpacity={0.3} stroke="#1f6beb" strokeWidth="1" />
                      <text x="250" y="78" textAnchor="middle" fill="#58a6ff" fontSize="10" fontWeight="bold">P1 Layer (Anode Junction J1)</text>

                      <rect x="150" y="95" width="200" height="45" fill="#da3633" fillOpacity={0.25} stroke="#da3633" strokeWidth="1" />
                      <text x="250" y="122" textAnchor="middle" fill="#f85149" fontSize="10" fontWeight="bold">N1 Layer (Reverse Blocking J2 Barrier)</text>

                      <rect x="150" y="140" width="200" height="45" fill="#8957e5" fillOpacity={0.3} stroke="#8957e5" strokeWidth="1" />
                      <text x="250" y="167" textAnchor="middle" fill="#d2a8ff" fontSize="10" fontWeight="bold">P2 Gate Layer (Ig Injection J3)</text>

                      <rect x="150" y="185" width="200" height="45" fill="#3fb950" fillOpacity={0.3} stroke="#3fb950" strokeWidth="1" />
                      <text x="250" y="212" textAnchor="middle" fill="#3fb950" fontSize="10" fontWeight="bold">N2 Layer (Cathode Emitter)</text>

                      {/* Gate Injection Arrow */}
                      <path d="M 80 162 L 145 162" stroke="#f778ba" strokeWidth="3" markerEnd="url(#arrow)" />
                      <text x="75" y="155" textAnchor="end" fill="#f778ba" fontSize="10" fontWeight="bold">Gate Ig ({scrGateCurrent}mA)</text>

                      {/* Carrier Injection Flow Animation when latched */}
                      {scrLatched && scrFault !== 'gate_open' && (
                        <g>
                          {[0, 0.2, 0.4, 0.6, 0.8].map((offset, i) => {
                            const p = (((time * 2 + offset) % 1 + 1) % 1);
                            return (
                              <circle key={i} cx={180 + (i % 3) * 35} cy={55 + p * 165} r="4" fill="#3fb950" className="animate-pulse" />
                            );
                          })}
                        </g>
                      )}
                    </g>
                  ) : (
                    /* 100% IEC 60617 / IEEE Std 315 SCR CHOPPER SINGLE LINE DIAGRAM (SLD) */
                    <g transform="translate(0, 5)">
                      <text x="250" y="20" textAnchor="middle" fill="#3fb950" fontSize="11" fontWeight="bold">
                        IEC 60617 / IEEE 315 STANDARD SCR THYRISTOR SLD & SCHEMATIC
                      </text>

                      {/* AC/DC Source Circle */}
                      <circle cx="60" cy="130" r="20" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
                      <path d="M 50 130 Q 55 120 60 130 T 70 130" fill="none" stroke="#58a6ff" strokeWidth="2" />
                      <text x="60" y="165" textAnchor="middle" fill="#58a6ff" fontSize="9" fontWeight="bold">AC Source {scrAnodeVin}V</text>

                      {/* Semiconductor Fuse F1 */}
                      <rect x="105" y="122" width="30" height="16" fill="#161b22" stroke="#30363d" strokeWidth="1.5" />
                      <line x1="100" y1="130" x2="140" y2="130" stroke="#3fb950" strokeWidth="2" />
                      <text x="120" y="115" textAnchor="middle" fill="#8b949e" fontSize="8" fontWeight="bold">Fuse F1</text>

                      {/* Bus Line to SCR Anode */}
                      <line x1="140" y1="130" x2="190" y2="130" stroke={scrLatched ? '#3fb950' : '#58a6ff'} strokeWidth="2.5" />

                      {/* IEC 60617 THYRISTOR SYMBOL V1 */}
                      <g transform="translate(190, 105)">
                        {/* Anode Triangle */}
                        <polygon points="0,10 0,40 30,25" fill={scrLatched && scrFault !== 'gate_open' ? '#3fb950' : '#161b22'} stroke="#3fb950" strokeWidth="2.5" />
                        {/* Cathode Vertical Line */}
                        <line x1="30" y1="8" x2="30" y2="42" stroke="#3fb950" strokeWidth="3" />
                        {/* Gate Angled Terminal Line */}
                        <line x1="15" y1="33" x2="28" y2="48" stroke="#f778ba" strokeWidth="2.5" />
                        <circle cx="28" cy="48" r="2.5" fill="#f778ba" />
                        <text x="15" y="0" textAnchor="middle" fill="#3fb950" fontSize="10" fontWeight="bold">SCR T1</text>
                      </g>

                      {/* Gate Pulse Generator Unit G1 */}
                      <rect x="180" y="175" width="50" height="25" fill="#161b22" stroke="#f778ba" strokeWidth="1.5" rx="4" />
                      <line x1="218" y1="153" x2="218" y2="175" stroke="#f778ba" strokeWidth="2" strokeDasharray="3,3" />
                      <text x="205" y="191" textAnchor="middle" fill="#f778ba" fontSize="8" fontWeight="bold">Gate Pulse α={scrFiringAlpha}°</text>

                      {/* Snubber Circuit (Rs, Cs) in Parallel across SCR */}
                      {scrSnubber && (
                        <g>
                          <line x1="175" y1="130" x2="175" y2="70" stroke="#39c5cf" strokeWidth="1.5" />
                          <line x1="175" y1="70" x2="200" y2="70" stroke="#39c5cf" strokeWidth="1.5" />
                          {/* Snubber Resistor Rs */}
                          <rect x="200" y="64" width="20" height="12" fill="#161b22" stroke="#39c5cf" strokeWidth="1.5" />
                          <text x="210" y="58" textAnchor="middle" fill="#39c5cf" fontSize="8">Rs 10Ω</text>
                          <line x1="220" y1="70" x2="235" y2="70" stroke="#39c5cf" strokeWidth="1.5" />
                          {/* Snubber Capacitor Cs */}
                          <line x1="235" y1="62" x2="235" y2="78" stroke="#39c5cf" strokeWidth="2" />
                          <line x1="240" y1="62" x2="240" y2="78" stroke="#39c5cf" strokeWidth="2" />
                          <text x="238" y="58" textAnchor="middle" fill="#39c5cf" fontSize="8">Cs 0.1µF</text>
                          <line x1="240" y1="70" x2="260" y2="70" stroke="#39c5cf" strokeWidth="1.5" />
                          <line x1="260" y1="70" x2="260" y2="130" stroke="#39c5cf" strokeWidth="1.5" />
                        </g>
                      )}

                      {/* Cathode Bus Line to Load */}
                      <line x1="223" y1="130" x2="330" y2="130" stroke={scrLatched ? '#3fb950' : '#30363d'} strokeWidth="2.5" />

                      {/* Freewheeling Diode Dfw */}
                      <g transform="translate(330, 130)">
                        <line x1="0" y1="0" x2="0" y2="30" stroke="#e3b341" strokeWidth="1.5" />
                        <polygon points="-12,30 12,30 0,50" fill="#161b22" stroke="#e3b341" strokeWidth="1.5" />
                        <line x1="-12" y1="50" x2="12" y2="50" stroke="#e3b341" strokeWidth="2" />
                        <line x1="0" y1="50" x2="0" y2="80" stroke="#e3b341" strokeWidth="1.5" />
                        <text x="22" y="42" fill="#e3b341" fontSize="8" fontWeight="bold">D_fw</text>
                      </g>

                      {/* Load Resistor R_L & Inductor L_L */}
                      <g transform="translate(410, 90)">
                        <line x1="0" y1="40" x2="-80" y2="40" stroke={scrLatched ? '#3fb950' : '#30363d'} strokeWidth="2.5" />
                        {/* Resistor RL */}
                        <rect x="0" y="32" width="40" height="16" fill="#161b22" stroke="#e3b341" strokeWidth="2" />
                        <text x="20" y="24" textAnchor="middle" fill="#e3b341" fontSize="9" fontWeight="bold">RL {scrLoadRes}Ω</text>
                        {/* Inductor LL */}
                        <path d="M 40 40 Q 48 25 56 40 Q 64 25 72 40 Q 80 25 88 40" fill="none" stroke="#39c5cf" strokeWidth="2.5" />
                        <text x="64" y="24" textAnchor="middle" fill="#39c5cf" fontSize="9" fontWeight="bold">Load LL</text>
                        <line x1="88" y1="40" x2="110" y2="40" stroke="#30363d" strokeWidth="2" />
                        <line x1="110" y1="40" x2="110" y2="120" stroke="#30363d" strokeWidth="2" />
                        {/* Return Line to Source */}
                        <line x1="110" y1="120" x2="-350" y2="120" stroke="#30363d" strokeWidth="2" />
                        <line x1="-350" y1="120" x2="-350" y2="40" stroke="#30363d" strokeWidth="2" />
                      </g>

                      {/* Live Animated Current Flow Dots */}
                      {scrLatched && scrFault !== 'gate_open' && (
                        <g>
                          {[0, 0.2, 0.4, 0.6, 0.8].map((offset, i) => {
                            const p = (((time * 2 + offset) % 1 + 1) % 1);
                            const pathX = 60 + p * 380;
                            return (
                              <circle key={i} cx={pathX} cy="130" r="3.5" fill="#3fb950" className="shadow-lg shadow-emerald-400" />
                            );
                          })}
                        </g>
                      )}
                    </g>
                  )
                ) : activeTopic === 'controlled' ? (
                  /* TOPIC 5: PHASE CONTROLLED RECTIFIERS (1-PHASE & 3-PHASE SLD SCHEMES) */
                  transistorSubView === 'junction' ? (
                    <g transform="translate(0, 10)">
                      <rect x="130" y="45" width="240" height="195" fill="#161b22" stroke="#8957e5" strokeWidth="2" rx="8" />
                      <text x="250" y="25" textAnchor="middle" fill="#d2a8ff" fontSize="11" fontWeight="bold">
                        PHASE CONTROL TIMING &amp; CONDUCTION OVERLAP μ (IEC 60146)
                      </text>
                      <text x="250" y="70" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                        Firing Delay Angle α = {firingAngle}° ({((firingAngle / 180) * 10).toFixed(2)} ms)
                      </text>
                      <text x="250" y="100" textAnchor="middle" fill="#e3b341" fontSize="10" fontWeight="bold">
                        Commutation Overlap μ = {Math.max(0, Math.acos(Math.max(-1, Math.min(1, Math.cos((firingAngle * Math.PI) / 180) - (2 * 2 * Math.PI * 50 * (commutationLc / 1000) * ctrlLoadCurrent) / (415 * Math.SQRT2)))) * (180 / Math.PI) - firingAngle).toFixed(1)}°
                      </text>

                      <rect x="150" y="125" width="200" height="35" fill="#238636" fillOpacity={0.3} stroke="#3fb950" strokeWidth="1" />
                      <text x="250" y="147" textAnchor="middle" fill="#3fb950" fontSize="10" fontWeight="bold">
                        Conduction Angle γ = {Math.max(0, 180 - firingAngle)}°
                      </text>

                      <rect x="150" y="170" width="200" height="35" fill="#1f6beb" fillOpacity={0.3} stroke="#58a6ff" strokeWidth="1" />
                      <text x="250" y="192" textAnchor="middle" fill="#58a6ff" fontSize="10" fontWeight="bold">
                        Commutation Notch Drop ΔVdc = {((3 / Math.PI) * 2 * Math.PI * 50 * (commutationLc / 1000) * ctrlLoadCurrent).toFixed(1)} V
                      </text>
                    </g>
                  ) : (
                    /* 100% IEC 60617 / IEEE 315 PHASE CONTROLLED RECTIFIER SINGLE LINE DIAGRAM (SLD) */
                    <g transform="translate(0, 5)">
                      <text x="250" y="18" textAnchor="middle" fill="#58a6ff" fontSize="11" fontWeight="bold">
                        100% IEC 60617 / IEEE 315 SLD SCHEME: {ctrlRectType.toUpperCase().replace('_', ' ')}
                      </text>

                      {ctrlRectType === '3ph_6pulse' ? (
                        /* 3-PHASE 6-PULSE SCR BRIDGE RECTIFIER SLD SCHEME */
                        <g>
                          {/* 3-Phase AC Feeder Lines (Phase A: Red, Phase B: Blue, Phase C: Yellow) */}
                          {['Phase A (Red)', 'Phase B (Blue)', 'Phase C (Yellow)'].map((p, idx) => {
                            const yPos = 65 + idx * 35;
                            const pColor = idx === 0 ? '#f85149' : idx === 1 ? '#58a6ff' : '#e3b341';
                            return (
                              <g key={idx}>
                                <line x1="30" y1={yPos} x2="90" y2={yPos} stroke={pColor} strokeWidth="2.5" />
                                <text x="25" y={yPos + 3} textAnchor="end" fill={pColor} fontSize="8" fontWeight="bold">{p.split(' ')[0]}</text>
                                {/* Commutation Leakage Inductance Lc */}
                                <path d={`M 90 ${yPos} Q 98 ${yPos - 12} 106 ${yPos} Q 114 ${yPos - 12} 122 ${yPos}`} fill="none" stroke={pColor} strokeWidth="2" />
                              </g>
                            );
                          })}
                          <text x="106" y="165" textAnchor="middle" fill="#58a6ff" fontSize="8" fontWeight="bold">Lc {commutationLc}mH</text>

                          {/* 3-Phase 6-Pulse SCR Bridge (T1..T6 in standard 6-pulse bridge configuration) */}
                          <g transform="translate(160, 45)">
                            <rect x="0" y="0" width="170" height="135" fill="#161b22" stroke="#30363d" strokeWidth="1.5" rx="6" />
                            <text x="85" y="15" textAnchor="middle" fill="#d2a8ff" fontSize="9" fontWeight="bold">6-PULSE SCR BRIDGE</text>

                            {/* Upper Thyristors T1, T3, T5 */}
                            {[1, 3, 5].map((tNum, i) => (
                              <g key={tNum} transform={`translate(${20 + i * 50}, 30)`}>
                                <polygon points="0,5 0,25 20,15" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
                                <line x1="20" y1="3" x2="20" y2="27" stroke="#3fb950" strokeWidth="2" />
                                <text x="10" y="-2" textAnchor="middle" fill="#3fb950" fontSize="8" fontWeight="bold">T{tNum}</text>
                              </g>
                            ))}

                            {/* Lower Thyristors T4, T6, T2 */}
                            {[4, 6, 2].map((tNum, i) => (
                              <g key={tNum} transform={`translate(${20 + i * 50}, 85)`}>
                                <polygon points="0,5 0,25 20,15" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
                                <line x1="20" y1="3" x2="20" y2="27" stroke="#3fb950" strokeWidth="2" />
                                <text x="10" y="38" textAnchor="middle" fill="#3fb950" fontSize="8" fontWeight="bold">T{tNum}</text>
                              </g>
                            ))}
                          </g>

                          {/* Gate Firing Controller Unit */}
                          <rect x="175" y="195" width="140" height="28" fill="#161b22" stroke="#f778ba" strokeWidth="1.5" rx="4" />
                          <text x="245" y="212" textAnchor="middle" fill="#f778ba" fontSize="9" fontWeight="bold">
                            6-Pulse Firing Unit (α = {firingAngle}°)
                          </text>

                          {/* DC Bus Filter & Load */}
                          <g transform="translate(340, 65)">
                            <line x1="0" y1="35" x2="30" y2="35" stroke="#3fb950" strokeWidth="2.5" />
                            {/* Filter Inductor Ldc */}
                            <path d="M 30 35 Q 38 20 46 35 Q 54 20 62 35 Q 70 20 78 35" fill="none" stroke="#39c5cf" strokeWidth="2.5" />
                            <text x="54" y="18" textAnchor="middle" fill="#39c5cf" fontSize="8" fontWeight="bold">Ldc</text>

                            <line x1="78" y1="35" x2="110" y2="35" stroke="#3fb950" strokeWidth="2.5" />
                            {/* Load Resistor RL */}
                            <rect x="110" y="27" width="35" height="16" fill="#161b22" stroke="#e3b341" strokeWidth="2" />
                            <text x="127" y="20" textAnchor="middle" fill="#e3b341" fontSize="8" fontWeight="bold">Load Idc={ctrlLoadCurrent}A</text>

                            {/* Battery Ebat for RLE Load */}
                            {ctrlLoadType === 'rle' && (
                              <g transform="translate(110, 60)">
                                <line x1="0" y1="0" x2="35" y2="0" stroke="#f85149" strokeWidth="2" />
                                <line x1="10" y1="-10" x2="10" y2="10" stroke="#f85149" strokeWidth="2.5" />
                                <line x1="20" y1="-5" x2="20" y2="5" stroke="#f85149" strokeWidth="1.5" />
                                <text x="17" y="20" textAnchor="middle" fill="#f85149" fontSize="8" fontWeight="bold">Ebat {batteryEbat}V</text>
                              </g>
                            )}
                          </g>

                          {/* Live Animated Conduction Path Dots */}
                          <g>
                            {[0, 0.25, 0.5, 0.75].map((offset, i) => {
                              const p = (((time * 2 + offset) % 1 + 1) % 1);
                              return (
                                <circle key={i} cx={130 + p * 230} cy="100" r="3.5" fill="#3fb950" className="animate-pulse" />
                              );
                            })}
                          </g>
                        </g>
                      ) : (
                        /* 1-PHASE FULL BRIDGE SCR RECTIFIER SLD SCHEMATIC */
                        <g transform="translate(30, 20)">
                          {/* AC Transformer Input */}
                          <circle cx="50" cy="90" r="18" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
                          <circle cx="75" cy="90" r="18" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
                          <text x="62" y="125" textAnchor="middle" fill="#58a6ff" fontSize="9" fontWeight="bold">AC Source</text>

                          {/* 4-SCR Full Bridge Formation */}
                          <g transform="translate(140, 30)">
                            <polygon points="20,10 20,30 40,20" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
                            <line x1="40" y1="8" x2="40" y2="32" stroke="#3fb950" strokeWidth="2" />
                            <text x="30" y="0" textAnchor="middle" fill="#3fb950" fontSize="8" fontWeight="bold">T1</text>

                            <polygon points="120,10 120,30 140,20" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
                            <line x1="140" y1="8" x2="140" y2="32" stroke="#3fb950" strokeWidth="2" />
                            <text x="130" y="0" textAnchor="middle" fill="#3fb950" fontSize="8" fontWeight="bold">T2</text>

                            <polygon points="20,90 20,110 40,100" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
                            <line x1="40" y1="88" x2="40" y2="112" stroke="#3fb950" strokeWidth="2" />
                            <text x="30" y="125" textAnchor="middle" fill="#3fb950" fontSize="8" fontWeight="bold">T3</text>

                            <polygon points="120,90 120,110 140,100" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
                            <line x1="140" y1="88" x2="140" y2="112" stroke="#3fb950" strokeWidth="2" />
                            <text x="130" y="125" textAnchor="middle" fill="#3fb950" fontSize="8" fontWeight="bold">T4</text>
                          </g>

                          {/* Gate Firing Circuit α */}
                          <rect x="170" y="175" width="100" height="24" fill="#161b22" stroke="#f778ba" strokeWidth="1.5" rx="4" />
                          <text x="220" y="191" textAnchor="middle" fill="#f778ba" fontSize="8" fontWeight="bold">Gate Firing α={firingAngle}°</text>

                          {/* Filter & Load */}
                          <g transform="translate(320, 60)">
                            <line x1="0" y1="30" x2="25" y2="30" stroke="#3fb950" strokeWidth="2.5" />
                            <rect x="25" y="22" width="35" height="16" fill="#161b22" stroke="#e3b341" strokeWidth="2" />
                            <text x="42" y="15" textAnchor="middle" fill="#e3b341" fontSize="8" fontWeight="bold">RL Load</text>
                          </g>
                        </g>
                      )}
                    </g>
                  )
                ) : activeTopic === 'pwm' ? (
                  /* TOPIC 6: PULSE WIDTH MODULATION (PWM) SVG STAGE */
                  transistorSubView === 'junction' ? (
                    <g transform="translate(0, 10)">
                      <rect x="50" y="30" width="400" height="210" fill="#161b22" stroke="#f472b6" strokeWidth="2" rx="8" />
                      <text x="250" y="22" textAnchor="middle" fill="#f472b6" fontSize="11" fontWeight="bold">
                        CARRIER MODULATION &amp; COMPARATOR STAGE ({pwmModulationType.toUpperCase()})
                      </text>

                      {/* Reference Sine Wave Overlay */}
                      <path d="M 60 90 Q 160 30 250 90 T 440 90" fill="none" stroke="#e3b341" strokeWidth="2.5" />
                      <text x="75" y="55" fill="#e3b341" fontSize="9" fontWeight="bold">Reference Vref (f1={pwmF1}Hz, Ma={pwmMa.toFixed(2)})</text>

                      {/* Carrier Triangle Wave Overlay */}
                      <path d="M 60 120 L 95 50 L 130 120 L 165 50 L 200 120 L 235 50 L 270 120 L 305 50 L 340 120 L 375 50 L 410 120" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
                      <text x="360" y="55" fill="#38bdf8" fontSize="9" fontWeight="bold">Carrier Vtri (fc={pwmFc}Hz)</text>

                      {/* Resulting PWM Pulses */}
                      <g transform="translate(0, 70)">
                        <line x1="60" y1="120" x2="440" y2="120" stroke="#30363d" strokeWidth="1" />
                        <path d="M 60 120 L 60 80 L 140 80 L 140 120 L 200 120 L 200 80 L 280 80 L 280 120 L 350 120 L 350 80 L 440 80" fill="none" stroke="#3fb950" strokeWidth="3" />
                        <text x="250" y="140" textAnchor="middle" fill="#3fb950" fontSize="10" fontWeight="bold">PWM Pulse Output Vout (Dead-time={pwmDeadTime}µs)</text>
                      </g>
                    </g>
                  ) : (
                    /* IEC 60617-STYLE HALF-BRIDGE SPWM INVERTER SCHEMATIC */
                    (() => {
                      const vDcTotal = busVoltage;
                      const vDcHalf = vDcTotal / 2; // Split DC Bus (+200V / -200V)
                      const v1Rms = (pwmMa * vDcHalf) / Math.SQRT2; // Half-bridge V1(rms) = 120.2V for Ma=0.85, Vdc=400V
                      const loadR = Math.max(1, rectifierLoad || 20);
                      const i1Rms = v1Rms / loadR;
                      const pOut = (v1Rms * v1Rms) / loadR;

                      const omega1 = 2 * Math.PI * pwmF1;
                      const instantRef = Math.sin(omega1 * time) * pwmMa;
                      const carrierPeriod = 1 / Math.max(10, pwmFc);
                      const tMod = time % carrierPeriod;
                      const carrierNorm = tMod / carrierPeriod;
                      const instantCarrier = carrierNorm < 0.5 ? (4 * carrierNorm - 1) : (3 - 4 * carrierNorm);

                      const deadTimeSec = (pwmDeadTime || 0) * 1e-6;
                      const isDeadTimeActive = (tMod < deadTimeSec * pwmFc * carrierPeriod) || ((carrierPeriod - tMod) < deadTimeSec * pwmFc * carrierPeriod);
                      const isShootThroughRisk = pwmDeadTime === 0;

                      const q1On = !isDeadTimeActive && (instantRef >= instantCarrier);
                      const q2On = !isDeadTimeActive && !q1On;
                      const d1Conduction = isDeadTimeActive && (instantRef > 0);
                      const d2Conduction = isDeadTimeActive && (instantRef < 0);

                      const vSwInstant = q1On ? vDcHalf : q2On ? -vDcHalf : 0;
                      const pDot = (((time * 1.5) % 1 + 1) % 1);

                      return (
                        <g>
                          {/* 1. TITLE & METADATA HEADER */}
                          <text x="250" y="18" textAnchor="middle" fill="#f472b6" fontSize="12" fontFamily="monospace" fontWeight="bold">
                            IEC 60617-Style Half-Bridge SPWM Inverter ({pwmModulationType.toUpperCase()})
                          </text>
                          <text x="250" y="32" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                            V1(rms) = {v1Rms.toFixed(1)}V | Ma = {pwmMa.toFixed(2)} ({pwmMa > 1.0 ? 'Overmod' : 'Linear'}) | fc = {pwmFc}Hz (Mf={(pwmFc/pwmF1).toFixed(0)}) | f1 = {pwmF1}Hz | t_dead = {pwmDeadTime.toFixed(1)}µs
                          </text>

                          {/* 2. DC BUS RAILS & CONTINUOUS NEUTRAL BUS N */}
                          <line x1="30" y1="50" x2="230" y2="50" stroke="#ef4444" strokeWidth="2.5" />
                          <text x="32" y="44" fill="#ef4444" fontSize="9" fontFamily="monospace" fontWeight="bold">+VDC (+{vDcHalf.toFixed(0)}V)</text>

                          <line x1="30" y1="250" x2="230" y2="250" stroke="#38bdf8" strokeWidth="2.5" />
                          <text x="32" y="262" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold">-VDC (-{vDcHalf.toFixed(0)}V)</text>

                          <path
                            d="M 30 150 L 215 150 Q 222 150 222 156 L 222 168 Q 222 174 228 174 L 298 174 Q 304 174 304 168 L 304 156 Q 304 150 311 150 L 460 150"
                            fill="none"
                            stroke="#06b6d4"
                            strokeWidth="2"
                            strokeDasharray="4 3"
                          />
                          <text x="32" y="144" fill="#06b6d4" fontSize="9" fontFamily="monospace" fontWeight="bold">N / DC MIDPOINT (0.0V NEUTRAL RETURN)</text>

                          {/* 3. DC LINK CAPACITORS C1 & C2 */}
                          <line x1="80" y1="50" x2="80" y2="92" stroke="#ef4444" strokeWidth="2" />
                          <line x1="68" y1="92" x2="92" y2="92" stroke="#38bdf8" strokeWidth="3" />
                          <line x1="68" y1="100" x2="92" y2="100" stroke="#38bdf8" strokeWidth="3" />
                          <line x1="80" y1="100" x2="80" y2="150" stroke="#06b6d4" strokeWidth="2" />
                          <text x="40" y="97" textAnchor="end" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold">C1 1000µF</text>
                          <text x="40" y="107" textAnchor="end" fill="#94a3b8" fontSize="8" fontFamily="monospace">Vc1={vDcHalf.toFixed(0)}V</text>

                          <line x1="80" y1="150" x2="80" y2="198" stroke="#06b6d4" strokeWidth="2" />
                          <line x1="68" y1="198" x2="92" y2="198" stroke="#38bdf8" strokeWidth="3" />
                          <line x1="68" y1="206" x2="92" y2="206" stroke="#38bdf8" strokeWidth="3" />
                          <line x1="80" y1="206" x2="80" y2="250" stroke="#38bdf8" strokeWidth="2" />
                          <text x="40" y="203" textAnchor="end" fill="#38bdf8" fontSize="9" fontFamily="monospace" fontWeight="bold">C2 1000µF</text>
                          <text x="40" y="213" textAnchor="end" fill="#94a3b8" fontSize="8" fontFamily="monospace">Vc2={vDcHalf.toFixed(0)}V</text>

                          <circle cx="80" cy="150" r="4" fill="#0d1117" stroke="#06b6d4" strokeWidth="2" />

                          {/* 4. SPWM GATE DRIVER BLOCK */}
                          <g transform="translate(115, 125)">
                            <rect x="0" y="0" width="75" height="50" fill="#161b22" stroke={isDeadTimeActive ? '#f59e0b' : '#f472b6'} strokeWidth="2" rx="6" />
                            <text x="37" y="15" textAnchor="middle" fill="#f472b6" fontSize="9" fontFamily="monospace" fontWeight="bold">SPWM DRIVER</text>
                            
                            <text x="37" y="28" textAnchor="middle" fill={q1On ? '#22c55e' : '#94a3b8'} fontSize="8" fontFamily="monospace" fontWeight="bold">
                              G1: {q1On ? 'HIGH (1)' : 'LOW (0)'}
                            </text>
                            <text x="37" y="38" textAnchor="middle" fill={q2On ? '#22c55e' : '#94a3b8'} fontSize="8" fontFamily="monospace" fontWeight="bold">
                              G2: {q2On ? 'HIGH (1)' : 'LOW (0)'}
                            </text>

                            {isDeadTimeActive && (
                              <text x="37" y="47" textAnchor="middle" fill="#f59e0b" fontSize="7" fontFamily="monospace" fontWeight="bold">
                                t_dead GAP
                              </text>
                            )}
                            {isShootThroughRisk && (
                              <text x="37" y="47" textAnchor="middle" fill="#ef4444" fontSize="7" fontFamily="monospace" fontWeight="bold">
                                ⚠️ 0µs RISK!
                              </text>
                            )}
                          </g>

                          <path d="M 190 135 L 210 135 L 210 80 L 220 80" fill="none" stroke={q1On ? '#22c55e' : '#64748b'} strokeWidth="1.5" strokeDasharray="3 2" />
                          <path d="M 190 165 L 210 165 L 210 220 L 220 220" fill="none" stroke={q2On ? '#22c55e' : '#64748b'} strokeWidth="1.5" strokeDasharray="3 2" />
                          <text x="202" y="76" fill={q1On ? '#22c55e' : '#64748b'} fontSize="8" fontFamily="monospace" fontWeight="bold">G1</text>
                          <text x="202" y="228" fill={q2On ? '#22c55e' : '#64748b'} fontSize="8" fontFamily="monospace" fontWeight="bold">G2</text>

                          {/* 5. HALF-BRIDGE SWITCHING LEG (Q1, D1, Q2, D2) */}
                          <g transform="translate(220, 55)">
                            <rect x="0" y="0" width="45" height="50" fill={q1On ? '#15803d' : '#161b22'} stroke={q1On ? '#22c55e' : '#475569'} strokeWidth="2" rx="5" />
                            <text x="22" y="24" textAnchor="middle" fill={q1On ? '#ffffff' : '#e2e8f0'} fontSize="11" fontFamily="monospace" fontWeight="bold">Q1</text>
                            <text x="22" y="38" textAnchor="middle" fill={q1On ? '#4ade80' : '#64748b'} fontSize="7" fontFamily="monospace" fontWeight="bold">HIGH-SIDE</text>
                          </g>
                          <line x1="242" y1="50" x2="242" y2="55" stroke={q1On ? '#22c55e' : '#ef4444'} strokeWidth="2.5" />

                          <g transform="translate(272, 55)">
                            <line x1="12" y1="0" x2="12" y2="50" stroke={d1Conduction ? '#f59e0b' : '#475569'} strokeWidth="2" />
                            <polygon points="4,32 20,32 12,18" fill={d1Conduction ? '#b45309' : '#161b22'} stroke={d1Conduction ? '#f59e0b' : '#64748b'} strokeWidth="1.5" />
                            <line x1="4" y1="18" x2="20" y2="18" stroke={d1Conduction ? '#f59e0b' : '#64748b'} strokeWidth="2" />
                            <text x="24" y="28" fill={d1Conduction ? '#f59e0b' : '#64748b'} fontSize="8" fontFamily="monospace" fontWeight="bold">D1</text>
                          </g>
                          <line x1="284" y1="50" x2="284" y2="55" stroke={d1Conduction ? '#f59e0b' : '#ef4444'} strokeWidth="2" />
                          <line x1="284" y1="105" x2="284" y2="150" stroke={d1Conduction ? '#f59e0b' : '#475569'} strokeWidth="2" />

                          <g transform="translate(220, 195)">
                            <rect x="0" y="0" width="45" height="50" fill={q2On ? '#15803d' : '#161b22'} stroke={q2On ? '#22c55e' : '#475569'} strokeWidth="2" rx="5" />
                            <text x="22" y="24" textAnchor="middle" fill={q2On ? '#ffffff' : '#e2e8f0'} fontSize="11" fontFamily="monospace" fontWeight="bold">Q2</text>
                            <text x="22" y="38" textAnchor="middle" fill={q2On ? '#4ade80' : '#64748b'} fontSize="7" fontFamily="monospace" fontWeight="bold">LOW-SIDE</text>
                          </g>
                          <line x1="242" y1="245" x2="242" y2="250" stroke={q2On ? '#22c55e' : '#38bdf8'} strokeWidth="2.5" />

                          <g transform="translate(272, 195)">
                            <line x1="12" y1="0" x2="12" y2="50" stroke={d2Conduction ? '#f59e0b' : '#475569'} strokeWidth="2" />
                            <polygon points="4,32 20,32 12,18" fill={d2Conduction ? '#b45309' : '#161b22'} stroke={d2Conduction ? '#f59e0b' : '#64748b'} strokeWidth="1.5" />
                            <line x1="4" y1="18" x2="20" y2="18" stroke={d2Conduction ? '#f59e0b' : '#64748b'} strokeWidth="2" />
                            <text x="24" y="28" fill={d2Conduction ? '#f59e0b' : '#64748b'} fontSize="8" fontFamily="monospace" fontWeight="bold">D2</text>
                          </g>
                          <line x1="284" y1="150" x2="284" y2="195" stroke={d2Conduction ? '#f59e0b' : '#475569'} strokeWidth="2" />
                          <line x1="284" y1="245" x2="284" y2="250" stroke={d2Conduction ? '#f59e0b' : '#38bdf8'} strokeWidth="2" />

                          {/* 6. SWITCHING NODE VSW / JUNCTION */}
                          <line x1="242" y1="105" x2="242" y2="195" stroke={q1On || q2On ? '#22c55e' : '#475569'} strokeWidth="2.5" />
                          <line x1="242" y1="150" x2="284" y2="150" stroke="#22c55e" strokeWidth="2.5" />
                          <circle cx="242" cy="150" r="4.5" fill="#0d1117" stroke="#22c55e" strokeWidth="2" />
                          <circle cx="284" cy="150" r="3.5" fill="#0d1117" stroke="#22c55e" strokeWidth="2" />
                          
                          <g transform="translate(242, 150)">
                            <rect x="-42" y="-22" width="84" height="15" fill="#0d1117" stroke="#22c55e" strokeWidth="1" rx="3" />
                            <text x="0" y="-11" textAnchor="middle" fill="#22c55e" fontSize="8" fontFamily="monospace" fontWeight="bold">VSW NODE</text>
                            <rect x="-42" y="7" width="84" height="15" fill="#0d1117" stroke="#38bdf8" strokeWidth="1" rx="3" />
                            <text x="0" y="18" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="bold">
                              {vSwInstant > 0 ? `+${vSwInstant.toFixed(0)}V` : vSwInstant < 0 ? `${vSwInstant.toFixed(0)}V` : '0V (t_dead)'}
                            </text>
                          </g>

                          {/* 7. OUTPUT LC FILTER (Lf, Cf) & AC LOAD WITH UNAMBIGUOUS NEUTRAL RETURN */}
                          <path d="M 242 150 L 242 90 L 295 90" fill="none" stroke="#22c55e" strokeWidth="2.5" />

                          <g transform="translate(295, 90)">
                            <path d="M 0 0 Q 8 -14 16 0 Q 24 -14 32 0 Q 40 -14 48 0" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                            <text x="24" y="-16" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="bold">Lf = 1.2 mH</text>
                            <text x="24" y="-6" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">IL={i1Rms.toFixed(1)}A</text>
                          </g>

                          <line x1="343" y1="90" x2="440" y2="90" stroke="#22c55e" strokeWidth="2.5" />
                          <circle cx="380" cy="90" r="4" fill="#0d1117" stroke="#22c55e" strokeWidth="2" />
                          <text x="380" y="80" textAnchor="middle" fill="#22c55e" fontSize="8" fontFamily="monospace" fontWeight="bold">VOUT LINE</text>

                          <g transform="translate(380, 90)">
                            <line x1="0" y1="0" x2="0" y2="20" stroke="#22c55e" strokeWidth="2" />
                            <line x1="-12" y1="20" x2="12" y2="20" stroke="#38bdf8" strokeWidth="3" />
                            <line x1="-12" y1="28" x2="12" y2="28" stroke="#38bdf8" strokeWidth="3" />
                            <line x1="0" y1="28" x2="0" y2="60" stroke="#06b6d4" strokeWidth="2" />
                            <text x="16" y="22" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="bold">Cf = 10 µF</text>
                            <text x="16" y="32" fill="#94a3b8" fontSize="7" fontFamily="monospace">VC={v1Rms.toFixed(1)}V</text>
                          </g>
                          <circle cx="380" cy="150" r="3.5" fill="#0d1117" stroke="#06b6d4" strokeWidth="2" />

                          <g transform="translate(440, 90)">
                            <line x1="0" y1="0" x2="0" y2="12" stroke="#22c55e" strokeWidth="2.5" />
                            <circle cx="0" cy="30" r="18" fill="#161b22" stroke="#eab308" strokeWidth="2" />
                            <path d="M -9 30 Q -4.5 22 0 30 T 9 30" fill="none" stroke="#eab308" strokeWidth="2" />
                            <text x="24" y="28" fill="#eab308" fontSize="8" fontFamily="monospace" fontWeight="bold">AC LOAD</text>
                            <line x1="0" y1="48" x2="0" y2="60" stroke="#06b6d4" strokeWidth="2.5" />
                            
                            <g transform="translate(0, 85)">
                              <rect x="-42" y="-12" width="84" height="26" fill="#0d1117" stroke="#eab308" strokeWidth="1" rx="4" />
                              <text x="0" y="-2" textAnchor="middle" fill="#eab308" fontSize="8" fontFamily="monospace" fontWeight="bold">V1(rms) = {v1Rms.toFixed(1)}V</text>
                              <text x="0" y="9" textAnchor="middle" fill="#4ade80" fontSize="7" fontFamily="monospace">IOUT = {i1Rms.toFixed(1)}A | {pOut.toFixed(0)}W</text>
                            </g>
                          </g>
                          <circle cx="440" cy="150" r="3.5" fill="#0d1117" stroke="#06b6d4" strokeWidth="2" />

                          {/* 8. ANIMATED CURRENT FLOW DOTS */}
                          {q1On && (
                            <g>
                              <circle cx={30 + pDot * 212} cy="50" r="3.5" fill="#4ade80" className="shadow-lg shadow-emerald-400" />
                              <circle cx={242} cy={50 + pDot * 40} r="3.5" fill="#4ade80" />
                              <circle cx={242 + pDot * 138} cy="90" r="3.5" fill="#4ade80" />
                              <circle cx={440} cy={90 + pDot * 60} r="3.5" fill="#4ade80" />
                              <circle cx={440 - pDot * 360} cy="150" r="3.5" fill="#4ade80" />
                            </g>
                          )}
                          {q2On && (
                            <g>
                              <circle cx={80 + pDot * 360} cy="150" r="3.5" fill="#4ade80" />
                              <circle cx={440} cy={150 - pDot * 60} r="3.5" fill="#4ade80" />
                              <circle cx={440 - pDot * 198} cy="90" r="3.5" fill="#4ade80" />
                              <circle cx={242} cy={90 + pDot * 105} r="3.5" fill="#4ade80" />
                              <circle cx={242 - pDot * 212} cy="250" r="3.5" fill="#4ade80" />
                            </g>
                          )}
                          {d1Conduction && (
                            <g>
                              <circle cx={284} cy={150 - pDot * 95} r="3.5" fill="#f59e0b" />
                              <circle cx={284 - pDot * 204} cy="50" r="3.5" fill="#f59e0b" />
                            </g>
                          )}
                          {d2Conduction && (
                            <g>
                              <circle cx={284} cy={250 - pDot * 95} r="3.5" fill="#f59e0b" />
                              <circle cx={284 - pDot * 204} cy="150" r="3.5" fill="#f59e0b" />
                            </g>
                          )}

                          {/* 9. COMPACT LEGEND BOX */}
                          <g transform="translate(315, 266)">
                            <rect x="0" y="0" width="170" height="46" fill="#0d1117" stroke="#334155" strokeWidth="1" rx="4" opacity="0.95" />
                            <text x="85" y="10" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace" fontWeight="bold">SCHEMATIC LEGEND</text>
                            <text x="8" y="21" fill="#cbd5e1" fontSize="7" fontFamily="monospace">Q1/Q2: PWM Switches</text>
                            <text x="92" y="21" fill="#cbd5e1" fontSize="7" fontFamily="monospace">Lf: Filter Inductor</text>
                            <text x="8" y="31" fill="#cbd5e1" fontSize="7" fontFamily="monospace">D1/D2: Freewheel Diodes</text>
                            <text x="92" y="31" fill="#cbd5e1" fontSize="7" fontFamily="monospace">Cf: Filter Capacitor</text>
                            <text x="8" y="41" fill="#cbd5e1" fontSize="7" fontFamily="monospace">VSW: Switching Node</text>
                            <text x="92" y="41" fill="#cbd5e1" fontSize="7" fontFamily="monospace">N: Neutral Midpoint</text>
                          </g>
                        </g>
                      );
                    })()
                  )
                ) : (
                  <g transform="translate(0, 15)">
                    <text x="250" y="140" textAnchor="middle" fill="#58a6ff" fontSize="12" fontWeight="bold">
                      IEC 60617 POWER ELECTRONICS STAGE
                    </text>
                  </g>
                )}
              </svg>
            </div>

            {/* REAL-TIME IV / OUTPUT CHARACTERISTICS PLOT */}
            <div className="bg-[#0d1117] border border-[#30363d] p-2 rounded-xl">
              <div className="text-[11px] font-bold text-[#8b949e] mb-1 flex justify-between">
                <span>V-I OUTPUT CHARACTERISTIC CURVE & Q-POINT</span>
                <span className="text-[#3fb950]">{gateDriveOn ? 'OPERATING IN SATURATION' : 'CUTOFF STATE'}</span>
              </div>
              <canvas ref={ivCanvasRef} width={460} height={130} className="w-full h-[120px] rounded" />
            </div>
              </>
            )}
          </div>

          {/* RIGHT COLUMN: INSTRUMENTS, OSCILLOSCOPE & LOSSES */}
          <div className="lg:col-span-3 bg-[#161b22] border border-[#30363d] p-4 rounded-2xl flex flex-col gap-3 shadow-xl">
            <div className="text-xs font-extrabold text-white uppercase tracking-wider border-b border-[#21262d] pb-2 flex justify-between items-center">
              <span className="flex items-center gap-1.5 text-sky-400">
                <BarChart2 className="w-4 h-4 text-emerald-400" />
                <span>DIGITAL STORAGE OSCILLOSCOPE</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-bold">
                LIVE DSO 100%
              </span>
            </div>

            {/* Scope Guidance Banner */}
            <div className="bg-[#0a0e14]/90 border border-emerald-500/50 p-2.5 rounded-xl text-[11px] leading-relaxed text-emerald-200 shadow-sm flex items-start gap-2">
              <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-extrabold text-white">💡 Digital Scope Controls:</span> Click <strong className="text-emerald-300 font-extrabold">VOLTS/DIV</strong> to zoom vertical voltage height &amp; <strong className="text-sky-300 font-extrabold">TIMEBASE</strong> to zoom horizontal sweep speed!
              </div>
            </div>

            {/* Oscilloscope Hardware Control Dashboard */}
            <div className="flex flex-col gap-2.5 bg-[#0a0e14] border-2 border-[#1e293b] p-3 rounded-2xl shadow-2xl font-mono text-xs">
              <div className="text-xs font-black text-white uppercase tracking-wide flex items-center justify-between border-b border-[#1e293b] pb-2">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <Sliders className="w-4 h-4 text-emerald-400" />
                  <span>🎛️ OSCILLOSCOPE SCALE CONTROLS</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-extrabold border border-emerald-500/40">
                  INTERACTIVE DSO
                </span>
              </div>

              {/* Auto Scale & Export CSV Action Toolbar */}
              <div className="flex items-center justify-between bg-[#141a24] p-2 rounded-xl border border-purple-500/40 gap-2 flex-wrap">
                <span className="text-xs text-purple-300 font-black uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block shadow-sm shadow-purple-400" />
                  <span>UTILITIES:</span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setVoltsPerDiv(1.0);
                      setTimePerDiv(1.0);
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-black bg-[#1f6beb]/30 text-[#58a6ff] border border-[#1f6beb] hover:bg-[#1f6beb] hover:text-white transition-all cursor-pointer shadow flex items-center gap-1.5"
                    title="Auto scale scope vertical & horizontal base to 1.0x"
                  >
                    🎯 Auto Scale
                  </button>
                  <button
                    onClick={() => {
                      const vdc0 = (3 * Math.sqrt(2) / Math.PI) * 415;
                      const radAlpha = (firingAngle * Math.PI) / 180;
                      const omega = 2 * Math.PI * 50;
                      const deltaVdc = (3 / Math.PI) * omega * (commutationLc / 1000) * ctrlLoadCurrent;
                      const vdc = vdc0 * Math.cos(radAlpha) - deltaVdc;
                      const cosArg = Math.max(-1, Math.min(1, Math.cos(radAlpha) - (2 * omega * (commutationLc / 1000) * ctrlLoadCurrent) / (415 * Math.SQRT2)));
                      const muDeg = Math.max(0, (Math.acos(cosArg) - radAlpha) * (180 / Math.PI));
                      const dpf = Math.cos(radAlpha + (muDeg * Math.PI / 180) / 2);
                      const totalPf = 0.955 * dpf;
                      const idAvg = ctrlLoadCurrent / 3;
                      const idRms = ctrlLoadCurrent / Math.sqrt(3);
                      const pLossScr = 1.1 * idAvg + 0.002 * Math.pow(idRms, 2) + 0.05;
                      const tj = 25 + pLossScr * 3.92;

                      let csv = 'Timestamp,Firing_Angle_alpha_deg,Commutation_Lc_mH,Load_Current_Idc_A,Output_Voltage_Vdc_V,Commutation_Drop_DeltaV_V,Overlap_Angle_mu_deg,Displacement_PF_DPF,Total_PF,THD_Percent,Junction_Temp_degC\n';
                      csv += `${new Date().toISOString()},${firingAngle},${commutationLc},${ctrlLoadCurrent},${vdc.toFixed(2)},${deltaVdc.toFixed(2)},${muDeg.toFixed(2)},${dpf.toFixed(3)},${totalPf.toFixed(3)},31.1,${tj.toFixed(1)}\n`;

                      const link = document.createElement('a');
                      link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
                      link.download = `foundation_phase_control_telemetry_alpha_${firingAngle}deg.csv`;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-black bg-[#238636]/30 text-[#3fb950] border border-[#238636] hover:bg-[#238636] hover:text-white transition-all cursor-pointer shadow flex items-center gap-1.5"
                    title="Export telemetry data as CSV file"
                  >
                    📄 Export CSV Data
                  </button>
                </div>
              </div>

              {/* Volts/Div Control Row */}
              <div className="flex items-center justify-between bg-[#141a24] p-2 rounded-xl border border-emerald-500/40">
                <span className="text-xs text-emerald-300 font-black uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block shadow-sm shadow-emerald-400" />
                  <span>VOLTS / DIV:</span>
                </span>
                <div className="flex items-center gap-1.5">
                  {[
                    { val: 0.5, label: '0.5x' },
                    { val: 1.0, label: '1.0x (Norm)' },
                    { val: 2.0, label: '2.0x' }
                  ].map((v) => (
                    <button
                      key={v.val}
                      onClick={() => setVoltsPerDiv(v.val)}
                      className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer min-h-[36px] ${
                        voltsPerDiv === v.val
                          ? 'bg-emerald-400 text-slate-950 font-black shadow-lg shadow-emerald-500/40 border-2 border-white scale-105'
                          : 'bg-[#1e293b] text-emerald-200 border-2 border-emerald-500/40 hover:text-white hover:bg-emerald-950 hover:border-emerald-300'
                      }`}
                      title={`Set Vertical Scale Volts/Div to ${v.label}`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timebase Control Row */}
              <div className="flex items-center justify-between bg-[#141a24] p-2 rounded-xl border border-sky-500/40">
                <span className="text-xs text-sky-300 font-black uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block shadow-sm shadow-sky-400" />
                  <span>TIMEBASE:</span>
                </span>
                <div className="flex items-center gap-1.5">
                  {[
                    { val: 0.5, label: '0.5x' },
                    { val: 1.0, label: '1.0x (Norm)' },
                    { val: 2.0, label: '2.0x' }
                  ].map((tb) => (
                    <button
                      key={tb.val}
                      onClick={() => setTimePerDiv(tb.val)}
                      className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer min-h-[36px] ${
                        timePerDiv === tb.val
                          ? 'bg-sky-400 text-slate-950 font-black shadow-lg shadow-sky-500/40 border-2 border-white scale-105'
                          : 'bg-[#1e293b] text-sky-200 border-2 border-sky-500/40 hover:text-white hover:bg-sky-950 hover:border-sky-300'
                      }`}
                      title={`Set Horizontal Sweep Timebase to ${tb.label}`}
                    >
                      {tb.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Slow Motion Control Row */}
              <div className="flex flex-col gap-2 bg-[#141a24] p-3 rounded-xl border-2 border-amber-500/50 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-amber-300 font-black uppercase tracking-wider flex items-center gap-1.5">
                    <span>🐢</span> <span>SLOW MOTION SIMULATION:</span>
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400 font-bold">
                    {timeSpeed === 1.0 ? 'Realtime (1.0x)' : `${timeSpeed}x (${Math.round(1 / timeSpeed)}× Slower)`}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {[
                    { speed: 1.0, label: '1.0x', desc: 'Realtime' },
                    { speed: 0.1, label: '0.1x', desc: '10× Slow' },
                    { speed: 0.01, label: '0.01x', desc: '100× Slow (Human Eye Track)' },
                    { speed: 0.002, label: '0.002x', desc: '500× Ultra Slow' },
                    { speed: 0.0005, label: '0.0005x', desc: '2000× Freeze-Mo' },
                    { speed: 0.0001, label: '0.0001x', desc: '10,000× Microscope' },
                  ].map((s) => (
                    <button
                      key={s.speed}
                      type="button"
                      onClick={() => {
                        setTimeSpeed(s.speed);
                        if (!isPlaying) setIsPlaying(true);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-mono font-black transition-all cursor-pointer min-h-[36px] ${
                        timeSpeed === s.speed
                          ? 'bg-amber-400 text-slate-950 font-black shadow-lg shadow-amber-500/40 border-2 border-white scale-105'
                          : 'bg-[#1e293b] text-amber-200 border border-amber-500/40 hover:text-white hover:bg-amber-950'
                      }`}
                      title={`Set Simulation Speed to ${s.label} (${s.desc})`}
                    >
                      {s.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setTime((prev) => Math.max(0, prev - 0.0002));
                    }}
                    className="px-2.5 py-1.5 rounded-xl text-xs font-mono font-black transition-all cursor-pointer min-h-[36px] bg-slate-800 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:text-white"
                    title="Pause & Step Backward (-0.2ms)"
                  >
                    ⏮
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setTime((prev) => prev + 0.0002);
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-mono font-black transition-all cursor-pointer min-h-[36px] bg-cyan-950 text-cyan-300 border border-cyan-500 hover:bg-cyan-900 hover:text-white flex items-center gap-1 shadow-sm"
                    title="Pause & Step Forward (+0.2ms microsecond step)"
                  >
                    <span>⏭</span> Step
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-[#0d1117] border border-[#30363d] p-2 rounded-xl">
              <canvas ref={scopeCanvasRef} width={300} height={150} className="w-full h-[150px] rounded" />
            </div>

            {/* LOSS BREAKDOWN */}
            <div className="bg-[#0d1117] border border-[#8957e5]/50 rounded-xl p-3 text-xs font-mono">
              <div className="text-[#d2a8ff] font-extrabold uppercase flex justify-between mb-1">
                <span>LOSS BREAKDOWN:</span>
                <span className={transistorTemp > 130 ? 'text-[#f85149]' : 'text-[#3fb950]'}>
                  {transistorTemp > 130 ? '⚠️ OVERHEAT' : 'OK'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1 text-[#c9d1d9] text-[11px]">
                <div>Pcond: <span className="text-[#e3b341] font-bold">{(Math.pow(transistorCurrent, 2) * 0.05 * (pwmDuty / 100)).toFixed(2)} W</span></div>
                <div>Psw: <span className="text-[#58a6ff] font-bold">{(0.5 * busVoltage * transistorCurrent * 40e-9 * pwmFreq * 1000).toFixed(2)} W</span></div>
                <div className="col-span-2 border-t border-[#30363d] pt-1">
                  Ptotal: <span className="text-[#f85149] font-bold">{(Math.pow(transistorCurrent, 2) * 0.05 * (pwmDuty / 100) + 0.5 * busVoltage * transistorCurrent * 40e-9 * pwmFreq * 1000).toFixed(2)} W</span>
                </div>
              </div>
            </div>

            {/* JUNCTION PHYSICS SUMMARY */}
            <div className="bg-[#0d1117] border border-[#30363d] p-3 rounded-xl text-[11px] text-[#c9d1d9] leading-relaxed">
              <div className="text-[#58a6ff] font-bold uppercase mb-1">Working Principle Physics:</div>
              {activeTopic === 'transistor' ? (
                <span>
                  Gate voltage {gateDriveOn ? 'Vgs=10V creates N-channel in P-substrate' : 'below threshold Vth (Vgs=0V)'}.
                  Current flows with low resistance Rds(on)=0.05Ω in Saturation mode.
                </span>
              ) : (
                <span>
                  Gate pulse Ig excites P2 gate layer, collapsing reverse depletion region J2 and latching PNPN structure ON.
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Layout mode calculations: allow dedicated sub-labs and expanded SLD to occupy 100% width
  const isDedicatedSubLab =
    (activeTopic === 'controlled' && controlledSubView !== 'sld') ||
    (activeTopic === 'scr' && scrSubView !== 'sld') ||
    (activeTopic === 'pwm' && pwmSubView !== 'spwm');
  const shouldHideSidePanels = (isDedicatedSubLab && forceFullWidthSubLab) || expandSldView;

  return (
    <div className="w-full max-w-full bg-[#0a0e14] text-[#c9d1d9] font-sans flex flex-col gap-1.5 p-2 select-none relative lg:h-full lg:min-h-0 lg:overflow-hidden">
      {/* 1. ULTRA-SLIM INTEGRATED TOP BAR */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#111827]/95 border border-slate-800/90 rounded-lg px-3 py-1.5 shadow-sm">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            onClick={() => onNavigateToOverview && onNavigateToOverview()}
            className="h-7 px-2.5 rounded-md border border-slate-700/80 hover:border-slate-500 hover:text-white text-[11px] font-semibold bg-slate-900/70 text-slate-300 transition-all cursor-pointer flex items-center gap-1 shrink-0"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>All Labs</span>
          </button>
          <div className="h-4 w-px bg-slate-800 hidden sm:block" />
          <h2 className="text-xs sm:text-sm font-extrabold text-white tracking-tight truncate m-0">
            Power Electronics Principles
          </h2>
        </div>

        {/* Integrated Progress & Engine Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Progress Badge */}
          <div className="h-7 px-2.5 flex items-center gap-1.5 bg-[#0a0e14] border border-slate-800 rounded-md text-[11px] font-mono">
            <Award className="w-3 h-3 text-emerald-400" />
            <span className={completedCount === 6 ? 'text-[#10b981] font-bold' : 'text-sky-400 font-bold'}>
              {completedCount}/6 ({progressPct.toFixed(0)}%)
            </span>
          </div>

          {goldenSuite.allPassed && (
            <div
              className="h-7 px-2 flex items-center gap-1 bg-emerald-950/60 border border-emerald-500/50 rounded-md text-[10px] font-mono font-black text-emerald-300 shrink-0"
              title={`Golden Regression Suite: ${goldenSuite.passedCount}/${goldenSuite.totalCount} benchmarks verified within ±0.5%`}
            >
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              <span>VERIFIED {goldenSuite.passedCount}/{goldenSuite.totalCount}</span>
            </div>
          )}

          {activeTopic !== null && (
            <>
              {/* SLOW MOTION & MICRO-STEPPING SPEED SELECTOR */}
              <div className="h-7 px-1.5 flex items-center gap-0.5 bg-[#0a0e14] border border-amber-500/40 rounded-md font-mono">
                <Gauge className="w-3 h-3 text-amber-400 mr-0.5" />
                {[
                  { speed: 1.0, label: '1x', desc: 'Realtime (50Hz)' },
                  { speed: 0.5, label: '0.5x', desc: '2× Slow Motion (25Hz)' },
                  { speed: 0.25, label: '0.25x', desc: '4× Slow Motion (12.5Hz)' },
                  { speed: 0.1, label: '0.1x', desc: '10× Slow (5Hz)' },
                  { speed: 0.01, label: '0.01x', desc: '100× Slow (0.5Hz)' },
                  { speed: 0.002, label: '0.002x', desc: '500× Ultra Slow' },
                  { speed: 0.0005, label: '0.0005x', desc: '2000× Freeze-Mo' },
                  { speed: 0.0001, label: '0.0001x', desc: '10,000× Microscope' },
                ].map((s) => (
                  <button
                    key={s.speed}
                    type="button"
                    onClick={() => {
                      setTimeSpeed(s.speed);
                      if (!isPlaying) setIsPlaying(true);
                    }}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                      timeSpeed === s.speed
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-amber-200 hover:text-white hover:bg-amber-950/60'
                    }`}
                    title={`Set Speed to ${s.label} (${s.desc})`}
                  >
                    {s.label}
                  </button>
                ))}

                <div className="h-3.5 w-px bg-slate-700 mx-0.5" />

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setTime((prev) => Math.max(0, prev - 0.0002));
                  }}
                  className="p-0.5 rounded text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
                  title="Pause & Step Backward (-0.2ms)"
                >
                  <SkipBack className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setTime((prev) => prev + 0.0002);
                  }}
                  className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold text-cyan-300 hover:text-white hover:bg-cyan-950/60 flex items-center gap-0.5 cursor-pointer"
                  title="Pause & Step Forward (+0.2ms)"
                >
                  <SkipForward className="w-3 h-3" />
                  <span className="hidden sm:inline">Step</span>
                </button>
              </div>
            </>
          )}

          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className={`h-7 px-3 rounded-md text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1 ${
              isPlaying
                ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                : 'bg-amber-500 text-slate-950 hover:bg-amber-400 animate-pulse'
            }`}
          >
            {isPlaying ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
            <span>{isPlaying ? 'Pause' : 'Resume'}</span>
          </button>
        </div>
      </div>

      <AlarmsAndAlertsModal
        isOpen={showAlarmsModal}
        onClose={() => setShowAlarmsModal(false)}
        alarmLog={labAlarmLog}
        onClearLog={() => setLabAlarmLog([])}
        moduleName="PowerElectronics Foundation Lab"
      />

      {showLabReportModal && (
        <TransistorLabReportModal
          onClose={() => setShowLabReportModal(false)}
          activeDevice={
            transistorType === 'gan_hemt' ? 'Gallium Nitride (GaN) E-HEMT (GS66508T 650V/30A)' :
            transistorType === 'sic_mosfet' ? 'Silicon Carbide (SiC) MOSFET (C3M0075120K 1200V/30A)' :
            transistorType === 'mosfet' ? 'Silicon Power MOSFET (IRFP460 500V/20A)' :
            transistorType === 'igbt' ? 'Trench-FS IGBT + FWD (IKW40N120H3 1200V/40A)' :
            'Silicon NPN BJT (2N3055 100V/15A)'
          }
          busVoltage={busVoltage}
          transistorCurrent={transistorCurrent}
          transistorTemp={transistorTemp}
          eOnMilliJoules={
            transistorType === 'gan_hemt' ? 0.045 :
            transistorType === 'sic_mosfet' ? 0.18 :
            transistorType === 'mosfet' ? 0.65 :
            transistorType === 'igbt' ? 1.85 : 2.40
          }
          eOffMilliJoules={
            transistorType === 'gan_hemt' ? 0.025 :
            transistorType === 'sic_mosfet' ? 0.09 :
            transistorType === 'mosfet' ? 0.42 :
            transistorType === 'igbt' ? 1.20 : 1.95
          }
        />
      )}

      {/* 2. TOPIC SELECTOR TABS & MOBILE NAV */}
      <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div className="flex gap-1.5 overflow-x-auto scrollbar-none snap-x snap-mandatory flex-1">
          {TOPICS.map((t) => {
            const isActive = activeTopic === t.id;
            const isDone = completedTopics[t.id];

            return (
              <button
                key={t.id}
                onClick={() => {
                  const nextTopic = activeTopic === t.id ? null : t.id;
                  setActiveTopic(nextTopic);
                  setCenterWorkbenchTab('schematic');
                  setActiveMobileTab('controls');
                }}
                className={`snap-start shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-left transition-all text-[11px] cursor-pointer h-7 ${
                  isActive
                    ? 'bg-[#10b981] text-slate-950 border-[#10b981] font-bold shadow-md'
                    : isDone
                    ? 'bg-[#141a24] border-[#10b981]/40 text-slate-200 hover:border-[#10b981]'
                    : 'bg-[#141a24] border-[#1e293b] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                <span className="shrink-0" style={{ color: isActive ? '#020617' : t.colorHex }}>
                  {renderTopicIcon(t.id, 'w-3.5 h-3.5')}
                </span>
                <span className="font-semibold truncate">{t.title.replace(/^\d+\.\s*/, '')}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* MAIN CONTENT 3-COLUMN GRID LAYOUT */}
      {activeTopic ? (
        <div className="flex flex-col gap-2 flex-1 min-h-0 lg:overflow-hidden">

          {/* PROMINENT COLOR-CODED 3-SECTION MOBILE NAVIGATION BAR (<1024px) */}
          <div className="flex lg:hidden flex-col gap-1.5 w-full bg-[#111620] border-2 border-[#1e293b] p-2 rounded-2xl shadow-xl shrink-0">
            <div className="flex items-center justify-between px-1">
              <span className="text-[10px] font-mono font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <span>📱 MOBILE WORKBENCH SECTIONS:</span>
              </span>
              <span className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                Tap Section to View
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {/* Button 1: Controls (Amber/Orange) */}
              <button
                onClick={() => setActiveMobileTab('controls')}
                className={`py-2 px-1 rounded-xl text-xs font-mono font-black flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer border ${
                  activeMobileTab === 'controls'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/30 ring-2 ring-amber-400 scale-[1.02]'
                    : 'bg-[#161f30] text-amber-300 border-amber-500/30 hover:bg-[#1c273c]'
                }`}
              >
                <div className="flex items-center gap-1">
                  <Sliders className="w-3.5 h-3.5" />
                  <span className="text-[10.5px]">1. CONTROLS</span>
                </div>
                <span className={`text-[8.5px] font-sans ${activeMobileTab === 'controls' ? 'text-slate-950 font-black' : 'text-slate-400'}`}>
                  Sliders &amp; Inputs
                </span>
              </button>

              {/* Button 2: Circuit & SLD (Emerald/Teal) */}
              <button
                onClick={() => setActiveMobileTab('schematic')}
                className={`py-2 px-1 rounded-xl text-xs font-mono font-black flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer border ${
                  activeMobileTab === 'schematic' || activeMobileTab === 'circuit'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 border-emerald-300 shadow-lg shadow-emerald-500/30 ring-2 ring-emerald-400 scale-[1.02]'
                    : 'bg-[#161f30] text-emerald-300 border-emerald-500/30 hover:bg-[#1c273c]'
                }`}
              >
                <div className="flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5" />
                  <span className="text-[10.5px]">2. CIRCUIT</span>
                </div>
                <span className={`text-[8.5px] font-sans ${activeMobileTab === 'schematic' || activeMobileTab === 'circuit' ? 'text-slate-950 font-black' : 'text-slate-400'}`}>
                  SLD &amp; Theory
                </span>
              </button>

              {/* Button 3: Scope & Telemetry (Purple/Fuchsia) */}
              <button
                onClick={() => setActiveMobileTab('scope')}
                className={`py-2 px-1 rounded-xl text-xs font-mono font-black flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer border ${
                  activeMobileTab === 'scope'
                    ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white border-purple-300 shadow-lg shadow-purple-500/30 ring-2 ring-purple-400 scale-[1.02]'
                    : 'bg-[#161f30] text-purple-300 border-purple-500/30 hover:bg-[#1c273c]'
                }`}
              >
                <div className="flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5" />
                  <span className="text-[10.5px]">3. SCOPE</span>
                </div>
                <span className={`text-[8.5px] font-sans ${activeMobileTab === 'scope' ? 'text-purple-100 font-black' : 'text-slate-400'}`}>
                  Waveforms &amp; DSP
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-2 items-stretch w-full flex-1 min-h-0 lg:overflow-hidden">
            {/* COLUMN 1 (LEFT): CONTROLS & THEORY */}
            <div className={`${activeMobileTab === 'controls' ? 'flex' : shouldHideSidePanels ? 'hidden' : 'hidden lg:flex'} flex-col bg-[#141a24] border border-[#1e293b] rounded-2xl shadow-xl border-t-4 w-full lg:w-[300px] xl:w-[320px] lg:shrink-0 lg:h-full lg:min-h-0 lg:overflow-hidden`} style={{ borderTopColor: activeMeta.colorHex }}>
              <div className="flex items-center justify-between border-b border-[#1e293b] px-3 py-2 bg-[#0a0e14] rounded-t-xl shrink-0 border-l-4" style={{ borderLeftColor: activeMeta.colorHex }}>
                <h3 className="text-xs font-extrabold text-white font-mono uppercase tracking-wider flex items-center gap-1.5 m-0">
                  <Sliders className="w-4 h-4" style={{ color: activeMeta.colorHex }} />
                  <span>Circuit Controls</span>
                </h3>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-amber-300 uppercase tracking-wider">
                  Live
                </span>
              </div>

              {/* PROMINENT 3-TAB ZERO-SCROLL CONTROLS SWITCHER */}
              <div className="grid grid-cols-3 gap-1.5 p-2 bg-[#0a0e14] border-b border-[#1e293b] shrink-0">
                <button
                  type="button"
                  onClick={() => setLeftControlsTab('params')}
                  className={`py-2 px-1.5 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                    leftControlsTab === 'params'
                      ? 'bg-amber-400 text-slate-950 border border-white shadow-md'
                      : 'bg-[#161f30] text-amber-300 border border-amber-500/30 hover:bg-[#1c273c]'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 shrink-0" />
                  <span>Params</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLeftControlsTab('hardware')}
                  className={`py-2 px-1.5 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                    leftControlsTab === 'hardware'
                      ? 'bg-sky-400 text-slate-950 border border-white shadow-md'
                      : 'bg-[#161f30] text-sky-300 border border-sky-500/30 hover:bg-[#1c273c]'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5 shrink-0" />
                  <span>Hardware</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLeftControlsTab('faults')}
                  className={`py-2 px-1.5 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                    leftControlsTab === 'faults'
                      ? 'bg-rose-500 text-white border border-white shadow-md'
                      : 'bg-[#161f30] text-rose-300 border border-rose-500/30 hover:bg-[#1c273c]'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5 shrink-0" />
                  <span>Faults</span>
                </button>
              </div>

              {/* Controls Tab Body Container */}
              <div className="flex-1 min-h-0 overflow-y-auto p-2.5 flex flex-col gap-2.5">

                {/* Phase 3: Guided Lab Mission & Datasheet Presets (Params Tab) */}
                {leftControlsTab === 'params' && labMission && (
                  <div className="flex flex-col gap-2 shrink-0">
                    <div className={`p-2 rounded-xl border transition-colors ${labMission.passed ? 'bg-emerald-950/35 border-emerald-500/50' : 'bg-[#0d1117] border-amber-500/30'}`}>
                      <div className="flex items-center justify-between gap-1.5 mb-1">
                        <span className="text-[10px] font-mono font-black uppercase tracking-wider text-amber-300 flex items-center gap-1">
                          <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          <span className="truncate">{labMission.title}</span>
                        </span>
                        <span className={`text-[9px] font-mono font-black px-1.5 py-0.5 rounded uppercase shrink-0 flex items-center gap-1 ${labMission.passed ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-300 border border-slate-700'}`}>
                          {labMission.passed && <CheckCircle2 className="w-2.5 h-2.5" />}
                          {labMission.passed ? 'Verified' : 'Mission'}
                        </span>
                      </div>
                      <p className="text-[10.5px] font-mono text-slate-300 leading-snug m-0">
                        {labMission.goal}
                      </p>
                    </div>

                    <div className="p-2 rounded-xl bg-[#0d1117] border border-cyan-500/25 flex flex-col gap-1.5">
                      <span className="text-[9.5px] font-mono font-black uppercase tracking-wider text-cyan-300 flex items-center gap-1">
                        <Cpu className="w-3 h-3 text-cyan-400 shrink-0" />
                        <span>Datasheet Presets</span>
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {activeTopic === 'diode' && (
                          <>
                            <button type="button" onClick={() => { setDiodeType('standard'); setDiodeAcVac(12); setDiodeFrequency(1); setDiodeFault('none'); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${diodeType === 'standard' && diodeFrequency <= 5 ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>1N4007 (Std)</button>
                            <button type="button" onClick={() => { setDiodeType('fast'); setDiodeAcVac(12); setDiodeFrequency(25); setDiodeFault('none'); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${diodeType === 'fast' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>UF4007 (Fast)</button>
                            <button type="button" onClick={() => { setDiodeType('schottky'); setDiodeAcVac(12); setDiodeFrequency(50); setDiodeFault('none'); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${diodeType === 'schottky' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>MBR20100 (Schottky)</button>
                          </>
                        )}
                        {activeTopic === 'rectifiers' && (
                          <>
                            <button type="button" onClick={() => { setRectifierType('full_bridge'); setRectifierLoadType('RC'); setFilterCapacitance(2200); setRectifierVac(110); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${rectifierType === 'full_bridge' && filterCapacitance >= 2000 ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>KBPC3510 (1-Ph)</button>
                            <button type="button" onClick={() => { setRectifierType('three_phase'); setRectifierLoadType('RC'); setFilterCapacitance(1500); setRectifierVac(230); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${rectifierType === 'three_phase' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>6RI100G (3-Ph)</button>
                          </>
                        )}
                        {activeTopic === 'transistor' && (
                          <>
                            <button type="button" onClick={() => { setTransistorType('mosfet'); setGateDriveV(10); setBusVoltage(400); setGateMode('manual'); setGateDriveOn(true); setTransistorFault('none'); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${transistorType === 'mosfet' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>IRFP460</button>
                            <button type="button" onClick={() => { setTransistorType('igbt'); setGateDriveV(15); setBusVoltage(600); setGateMode('pwm'); setGateDriveOn(true); setTransistorFault('none'); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${transistorType === 'igbt' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>IKW40N120H3</button>
                            <button type="button" onClick={() => { setTransistorType('sic_mosfet'); setGateDriveV(15); setBusVoltage(600); setGateMode('pwm'); setGateDriveOn(true); setTransistorFault('none'); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${transistorType === 'sic_mosfet' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>C3M0075120K (SiC)</button>
                            <button type="button" onClick={() => { setTransistorType('gan_hemt'); setGateDriveV(6); setBusVoltage(400); setGateMode('pwm'); setGateDriveOn(true); setTransistorFault('none'); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${transistorType === 'gan_hemt' ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>GS66508T (GaN)</button>
                          </>
                        )}
                        {activeTopic === 'scr' && (
                          <>
                            <button type="button" onClick={() => { setScrAnodeVin(120); setScrGateCurrent(60); setScrFiringAlpha(60); setScrSnubber(true); setScrFault('none'); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${scrAnodeVin === 120 && scrFiringAlpha === 60 ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>2N4443 (400V)</button>
                            <button type="button" onClick={() => { setScrAnodeVin(230); setScrGateCurrent(85); setScrFiringAlpha(90); setScrSnubber(true); setScrFault('none'); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${scrAnodeVin === 230 && scrFiringAlpha === 90 ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>BT151-800R</button>
                          </>
                        )}
                        {activeTopic === 'controlled' && (
                          <>
                            <button type="button" onClick={() => { setCtrlRectType('1ph_full'); setCtrlLoadType('rl'); setCtrlHasFwd(true); setFiringAngle(60); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${ctrlRectType === '1ph_full' && ctrlHasFwd ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>SKKT 106/16E</button>
                            <button type="button" onClick={() => { setCtrlRectType('3ph_6pulse'); setCtrlLoadType('rl'); setCtrlHasFwd(true); setFiringAngle(45); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${ctrlRectType === '3ph_6pulse' && ctrlHasFwd ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>6-Pulse Drive</button>
                          </>
                        )}
                        {activeTopic === 'pwm' && (
                          <>
                            <button type="button" onClick={() => { setPwmModulationType('spwm'); setPwmMa(0.85); setPwmF1(50); setPwmFc(5000); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${pwmModulationType === 'spwm' && pwmMa === 0.85 ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>50Hz Motor</button>
                            <button type="button" onClick={() => { setPwmModulationType('svpwm'); setPwmMa(0.95); setPwmF1(50); setPwmFc(10000); }} className={`px-2 py-1 rounded text-[10px] font-mono font-bold border cursor-pointer transition-all ${pwmModulationType === 'svpwm' && pwmMa === 0.95 ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200' : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/50'}`}>SVPWM EV</button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* ========================================================================= */}
                {/* TOPIC 1: DIODE CONTROLS */}
                {/* ========================================================================= */}
                {activeTopic === 'diode' && (
                  <div className="flex flex-col gap-3.5 text-[13.5px] font-mono">
                    {leftControlsTab === 'params' && (
                      <>
                        {/* AC Source Voltage */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-emerald-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">AC SOURCE VOLTAGE:</span>
                            <span className="text-emerald-400 font-black">{diodeAcVac} V RMS</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setDiodeAcVac(Math.max(0, diodeAcVac - 0.5))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              -
                            </button>
                            <input
                              type="range"
                              min="0"
                              max="12"
                              step="0.5"
                              value={diodeAcVac}
                              onChange={(e) => setDiodeAcVac(Number(e.target.value))}
                              className="flex-1 h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-[#10b981]"
                            />
                            <button
                              onClick={() => setDiodeAcVac(Math.min(12, diodeAcVac + 0.5))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* DC Bias Voltage */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-indigo-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">DC BIAS VOLTAGE:</span>
                            <span className="text-indigo-300 font-black">{diodeBias > 0 ? `+${diodeBias.toFixed(1)}` : diodeBias.toFixed(1)} V</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setDiodeBias(Math.max(-5.0, Number((diodeBias - 0.1).toFixed(1))))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              -
                            </button>
                            <input
                              type="range"
                              min="-5.0"
                              max="1.0"
                              step="0.1"
                              value={diodeBias}
                              onChange={(e) => setDiodeBias(Number(e.target.value))}
                              className="flex-1 h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-[#10b981]"
                            />
                            <button
                              onClick={() => setDiodeBias(Math.min(1.0, Number((diodeBias + 0.1).toFixed(1))))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Load Resistor */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-amber-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">LOAD RESISTOR (Rl):</span>
                            <span className="text-amber-400 font-black">{diodeLoad} Ω</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setDiodeLoad(Math.max(10, diodeLoad - 10))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              -
                            </button>
                            <input
                              type="range"
                              min="10"
                              max="1000"
                              step="10"
                              value={diodeLoad}
                              onChange={(e) => setDiodeLoad(Number(e.target.value))}
                              className="flex-1 h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-[#10b981]"
                            />
                            <button
                              onClick={() => setDiodeLoad(Math.min(1000, diodeLoad + 10))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Switching Frequency */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-sky-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">SWITCHING FREQ (F_sw):</span>
                            <span className="text-sky-300 font-black">{diodeFrequency} kHz</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setDiodeFrequency(Math.max(1, diodeFrequency - 5))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              -
                            </button>
                            <input
                              type="range"
                              min="1"
                              max="100"
                              step="5"
                              value={diodeFrequency}
                              onChange={(e) => setDiodeFrequency(Number(e.target.value))}
                              className="flex-1 h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-[#10b981]"
                            />
                            <button
                              onClick={() => setDiodeFrequency(Math.min(100, diodeFrequency + 5))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'hardware' && (
                      <>
                        {/* Diode Technology Type Selector */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[11.5px] text-slate-400 font-bold uppercase tracking-wider">
                            Diode Technology &amp; Recovery:
                          </label>
                          <div className="flex flex-col gap-2">
                            {[
                              { id: 'standard', label: '1N5408 (Standard PN)', trr: '2000ns' },
                              { id: 'fast', label: 'MUR460 (Fast Recovery)', trr: '50ns' },
                              { id: 'schottky', label: 'MBR20100 (Schottky Barrier)', trr: '10ns' }
                            ].map((dt) => (
                              <button
                                key={dt.id}
                                onClick={() => setDiodeType(dt.id as any)}
                                className={`w-full px-3.5 py-2.5 rounded-xl border text-left text-[13px] transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                  diodeType === dt.id
                                    ? 'border-[#10b981] bg-[#1e293b]/80 text-[#10b981] font-black shadow-md'
                                    : 'bg-[#0a0e14] text-slate-300 border-[#1e293b] hover:text-white hover:border-slate-500'
                                }`}
                              >
                                <span className="font-bold">{dt.label}</span>
                                <span className="text-[11.5px] text-slate-400 font-mono">trr={dt.trr}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Junction Temperature (Tj) */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-amber-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">JUNCTION TEMP (Tj):</span>
                            <span className="text-amber-400 font-black">{diodeTemp} °C</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setDiodeTemp(Math.max(25, diodeTemp - 5))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              -
                            </button>
                            <input
                              type="range"
                              min="25"
                              max="150"
                              step="5"
                              value={diodeTemp}
                              onChange={(e) => setDiodeTemp(Number(e.target.value))}
                              className="flex-1 h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-[#10b981]"
                            />
                            <button
                              onClick={() => setDiodeTemp(Math.min(150, diodeTemp + 5))}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-base font-black flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-[10.5px] text-slate-400">Vf drops -2.1mV/°C as temp rises.</span>
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'faults' && (
                      <>
                        {/* Fault Injection */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[11.5px] text-slate-400 font-bold uppercase tracking-wider">
                            Diode Fault Injection:
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              { id: 'none', label: 'Normal (OK)' },
                              { id: 'short', label: 'Short Circuit' },
                              { id: 'open', label: 'Open Circuit' },
                              { id: 'leaky', label: 'Leaky Barrier' }
                            ].map((f) => (
                              <button
                                key={f.id}
                                onClick={() => setDiodeFault(f.id as any)}
                                className={`py-2.5 px-2 rounded-xl text-[13px] font-bold uppercase transition-all cursor-pointer min-h-[40px] flex items-center justify-center ${
                                  diodeFault === f.id
                                    ? f.id === 'none'
                                      ? 'bg-[#10b981] text-slate-950 font-black border border-white shadow'
                                      : 'bg-red-500 text-white font-black border border-white shadow'
                                    : 'bg-[#141a24] text-slate-300 border border-[#1e293b] hover:text-white'
                                }`}
                              >
                                {f.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Practical Testing Note */}
                        <div className="p-3 rounded-xl bg-[#0d1117] border border-[#1f6beb]/40 flex flex-col gap-1.5">
                          <span className="text-[13px] font-bold text-[#58a6ff] flex items-center gap-1">
                            <span>💡</span> <span>MULTIMETER TEST MODE:</span>
                          </span>
                          <span className="text-[12px] text-slate-300 leading-snug">
                            Normal PN diode reads <b className="text-emerald-400">0.5 - 0.7V</b> forward bias and <b className="text-amber-400">OL</b> reverse. Schottky reads <b className="text-emerald-400">0.2 - 0.3V</b>.
                          </span>
                        </div>

                        {/* Governing Formula */}
                        <div className="p-3 rounded-xl bg-[#0d1117] border border-amber-500/40 flex flex-col gap-1.5">
                          <span className="text-[13px] font-bold text-amber-400 flex items-center gap-1">
                            <BookOpen className="w-4 h-4" /> <span>GOVERNING EQUATION:</span>
                          </span>
                          <div className="bg-[#161b22] p-2 rounded text-center text-[13.5px] font-bold font-mono text-white">
                            I_D = I_S · (e^(V_D / (n·V_T)) - 1)
                          </div>
                          <span className="text-[11px] text-slate-400">Thermal voltage V_T = kT/q ≈ 26mV at 300K.</span>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* ========================================================================= */}
                {/* TOPIC 2: RECTIFIERS CONTROLS */}
                {/* ========================================================================= */}
                {activeTopic === 'rectifiers' && (
                  <div className="flex flex-col gap-3.5 text-[13.5px] font-mono">
                    {leftControlsTab === 'params' && (
                      <>
                        {/* Rectifier Topology */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[12px] text-slate-300 font-bold uppercase">1. Rectifier Topology:</label>
                          <div className="grid grid-cols-2 gap-1.5">
                            {[
                              { id: 'half', label: '1-Ph Half (1D)' },
                              { id: 'center_tap', label: 'Center Tap (2D)' },
                              { id: 'full_bridge', label: '1-Ph Bridge (4D)' },
                              { id: 'three_phase', label: '3-Ph Bridge (6D)' }
                            ].map((rt) => (
                              <button
                                key={rt.id}
                                onClick={() => setRectifierType(rt.id as any)}
                                className={`py-2 px-2 rounded-xl text-center text-[12.5px] font-bold transition-all cursor-pointer ${
                                  rectifierType === rt.id
                                    ? 'bg-[#1f6beb] text-white border-2 border-[#58a6ff] shadow-md'
                                    : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d] hover:text-white'
                                }`}
                              >
                                {rt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Load Filter Type */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[12px] text-slate-300 font-bold uppercase">2. Load Filter Type:</label>
                          <div className="grid grid-cols-3 gap-1.5">
                            {[
                              { id: 'R', label: 'R (Res)' },
                              { id: 'RL', label: 'RL (Ind)' },
                              { id: 'RC', label: 'RC (Cap)' }
                            ].map((lt) => (
                              <button
                                key={lt.id}
                                onClick={() => setRectifierLoadType(lt.id as any)}
                                className={`py-2 px-1 rounded-xl text-center text-[12.5px] font-bold transition-all cursor-pointer ${
                                  rectifierLoadType === lt.id
                                    ? 'bg-[#238636] text-white border-2 border-[#3fb950] shadow-sm'
                                    : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d] hover:text-white'
                                }`}
                              >
                                {lt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* AC Source Voltage */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-sky-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">AC SOURCE VOLTAGE:</span>
                            <span className="text-sky-300 font-black">{rectifierVac} V RMS</span>
                          </div>
                          <input
                            type="range"
                            min="12"
                            max="415"
                            step="5"
                            value={rectifierVac}
                            onChange={(e) => setRectifierVac(parseInt(e.target.value))}
                            className="w-full accent-[#58a6ff] h-2.5 cursor-pointer"
                          />
                        </div>

                        {/* Load Resistance */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-amber-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">LOAD RESISTANCE (Rl):</span>
                            <span className="text-amber-400 font-black">{rectifierLoad} Ω</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="200"
                            step="5"
                            value={rectifierLoad}
                            onChange={(e) => setRectifierLoad(parseInt(e.target.value))}
                            className="w-full accent-[#58a6ff] h-2.5 cursor-pointer"
                          />
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'hardware' && (
                      <>
                        {/* Capacitor Filter */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-emerald-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">FILTER CAPACITANCE (C):</span>
                            <span className="text-emerald-400 font-black">{filterCapacitance} µF</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="2000"
                            step="50"
                            value={filterCapacitance}
                            onChange={(e) => setFilterCapacitance(parseInt(e.target.value))}
                            className="w-full accent-[#3fb950] h-2.5 cursor-pointer"
                          />
                          <span className="text-[10.5px] text-slate-400">Higher C dramatically slashes voltage ripple.</span>
                        </div>

                        {/* Inductance Filter */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-cyan-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">SMOOTHING CHOKE (L):</span>
                            <span className="text-cyan-400 font-black">{filterInductance} mH</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="500"
                            step="10"
                            value={filterInductance}
                            onChange={(e) => setFilterInductance(parseInt(e.target.value))}
                            className="w-full accent-[#39c5cf] h-2.5 cursor-pointer"
                          />
                          <span className="text-[10.5px] text-slate-400">Enforces continuous inductor current (CCM).</span>
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'faults' && (
                      <>
                        <div className="p-3 rounded-xl bg-[#0d1117] border border-amber-500/40 flex flex-col gap-1.5">
                          <span className="text-[13px] font-bold text-amber-400 flex items-center gap-1">
                            <span>💡</span> <span>TOPOLOGY INSIGHT:</span>
                          </span>
                          <span className="text-[12px] text-slate-300 leading-relaxed">
                            {rectifierType === 'three_phase'
                              ? '3-Phase 6-Pulse bridge produces ultra-low ripple (4.2%), serving as the standard industrial input stage.'
                              : rectifierType === 'full_bridge'
                              ? '1-Phase Full-Bridge achieves 48.2% ripple with PIV = Vm, standard for control supplies.'
                              : rectifierType === 'center_tap'
                              ? 'Center-Tap requires 2Vm PIV rating, common in dual-rail low-voltage supplies.'
                              : 'Half-Wave has 121% ripple and DC core saturation; never used in high-power industry.'}
                          </span>
                        </div>

                        <div className="p-3 rounded-xl bg-[#0d1117] border border-emerald-500/40 flex flex-col gap-1.5">
                          <span className="text-[13px] font-bold text-emerald-400 flex items-center gap-1">
                            <BookOpen className="w-4 h-4" /> <span>AVERAGE DC VOLTAGE:</span>
                          </span>
                          <div className="bg-[#161b22] p-2 rounded text-center text-[13.5px] font-bold font-mono text-white">
                            {rectifierType === 'three_phase' ? 'V_dc = 1.35 · V_LL(rms)' : rectifierType === 'half' ? 'V_dc = 0.45 · V_ac(rms)' : 'V_dc = 0.90 · V_ac(rms)'}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* ========================================================================= */}
                {/* TOPIC 3: TRANSISTOR CONTROLS */}
                {/* ========================================================================= */}
                {activeTopic === 'transistor' && (
                  <div className="flex flex-col gap-3.5 text-[13.5px] font-mono">
                    {leftControlsTab === 'params' && (
                      <>
                        {/* Gate Drive Trigger Button */}
                        <button
                          onClick={() => setGateDriveOn(!gateDriveOn)}
                          className={`w-full py-2.5 px-3 rounded-xl font-black text-[13px] flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
                            transistorFault === 'gate_open'
                              ? 'bg-red-950 border border-red-500 text-red-400 cursor-not-allowed'
                              : gateDriveOn
                              ? 'bg-[#238636] border-2 border-[#3fb950] text-white'
                              : 'bg-[#21262d] border border-[#30363d] text-[#c9d1d9] hover:text-white'
                          }`}
                        >
                          <span className={`w-3.5 h-3.5 rounded-full ${gateDriveOn && transistorFault !== 'gate_open' && !liveSimState.deviceStates.gateOvervoltageFault ? 'bg-[#3fb950] animate-pulse' : 'bg-[#da3633]'}`} />
                          {liveSimState.deviceStates.gateOvervoltageFault
                            ? '⚠️ GATE OVERVOLTAGE — DEVICE FAILED'
                            : transistorFault === 'gate_open'
                            ? '⚠️ GATE DRIVE OPEN (FAULT)'
                            : gateDriveOn
                            ? `GATE DRIVE: ACTIVE (${gateDriveV.toFixed(1)}V / ON)`
                            : 'CLICK TO TRIGGER GATE DRIVE [OFF]'}
                        </button>

                        {/* Per-Device Gate Drive Voltage Slider (Datasheet Limits) */}
                        <div className="p-2 rounded-xl bg-[#0d1117] border border-purple-500/30 flex flex-col gap-1">
                          <div className="flex justify-between text-[11.5px] font-bold">
                            <span className="text-slate-300">GATE DRIVE (Vgs/Vge):</span>
                            <span className={liveSimState.deviceStates.gateOvervoltageFault ? 'text-rose-400 font-black' : 'text-purple-300 font-black'}>
                              {gateDriveV.toFixed(1)} V (Max {DEVICE_DATASHEETS[transistorType].vgsAbsMax}V)
                            </span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="20"
                            step="0.5"
                            value={gateDriveV}
                            onChange={(e) => setGateDriveV(parseFloat(e.target.value))}
                            className="w-full accent-purple-400 cursor-pointer h-1.5"
                          />
                        </div>

                        {/* Drive Mode Selector */}
                        <div className="grid grid-cols-2 gap-1.5">
                          {[
                            { id: 'manual', label: 'Manual Drive' },
                            { id: 'pwm', label: 'PWM Generator' }
                          ].map((gm) => (
                            <button
                              key={gm.id}
                              onClick={() => {
                                setGateMode(gm.id as any);
                                if (gm.id === 'manual') setGateDriveOn(true);
                              }}
                              className={`py-2 px-2 rounded-xl text-[12.5px] font-bold transition-all cursor-pointer ${
                                gateMode === gm.id
                                  ? 'bg-[#1f6beb] text-white border-2 border-[#58a6ff]'
                                  : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d]'
                              }`}
                            >
                              {gm.label}
                            </button>
                          ))}
                        </div>

                        {/* PWM Frequency & Duty */}
                        {gateMode === 'pwm' && (
                          <div className="grid grid-cols-2 gap-2">
                            <div className="p-2.5 rounded-xl bg-[#0d1117] border border-purple-500/30 flex flex-col gap-1.5">
                              <div className="flex justify-between text-[12.5px] font-bold">
                                <span className="text-slate-300">f_sw:</span>
                                <span className="text-purple-300 font-black">{pwmFreq} kHz</span>
                              </div>
                              <input
                                type="range"
                                min="1"
                                max="50"
                                step="1"
                                value={pwmFreq}
                                onChange={(e) => setPwmFreq(parseFloat(e.target.value))}
                                className="w-full accent-[#8957e5] h-2 cursor-pointer"
                              />
                            </div>
                            <div className="p-2.5 rounded-xl bg-[#0d1117] border border-purple-500/30 flex flex-col gap-1.5">
                              <div className="flex justify-between text-[12.5px] font-bold">
                                <span className="text-slate-300">Duty (D):</span>
                                <span className="text-purple-300 font-black">{pwmDuty} %</span>
                              </div>
                              <input
                                type="range"
                                min="0"
                                max="100"
                                step="5"
                                value={pwmDuty}
                                onChange={(e) => setPwmDuty(parseInt(e.target.value))}
                                className="w-full accent-[#8957e5] h-2 cursor-pointer"
                              />
                            </div>
                          </div>
                        )}

                        {/* DC Bus Voltage & Load Current */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-sky-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">DC BUS VOLTAGE (Vdc):</span>
                            <span className="text-sky-300 font-black">{busVoltage} V</span>
                          </div>
                          <input
                            type="range"
                            min="50"
                            max="600"
                            step="25"
                            value={busVoltage}
                            onChange={(e) => setBusVoltage(parseInt(e.target.value))}
                            className="w-full accent-[#58a6ff] h-2.5 cursor-pointer"
                          />
                        </div>

                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-amber-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">LOAD CURRENT (Id):</span>
                            <span className="text-amber-400 font-black">{transistorCurrent} A</span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max="30"
                            step="1"
                            value={transistorCurrent}
                            onChange={(e) => setTransistorCurrent(parseFloat(e.target.value))}
                            className="w-full accent-[#e3b341] h-2.5 cursor-pointer"
                          />
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'hardware' && (
                      <>
                        {/* Device Technology */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[11.5px] text-slate-400 font-bold uppercase tracking-wider">Device Technology:</label>
                          <div className="grid grid-cols-5 gap-1.5">
                            {[
                              { id: 'bjt', label: 'BJT' },
                              { id: 'mosfet', label: 'Si MOS' },
                              { id: 'igbt', label: 'Si IGBT' },
                              { id: 'sic_mosfet', label: 'SiC' },
                              { id: 'gan_hemt', label: 'GaN' }
                            ].map((t) => (
                              <button
                                key={t.id}
                                onClick={() => setTransistorType(t.id as any)}
                                className={`py-2.5 px-1 rounded-lg text-center text-[11px] font-black uppercase transition-all cursor-pointer ${
                                  transistorType === t.id
                                    ? 'bg-[#8957e5] text-white border-2 border-[#d2a8ff] shadow-md'
                                    : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d] hover:text-white'
                                }`}
                              >
                                {t.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Junction Temperature */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-emerald-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">JUNCTION TEMP (Tj):</span>
                            <span className="text-emerald-400 font-black">{transistorTemp} °C</span>
                          </div>
                          <input
                            type="range"
                            min="25"
                            max="150"
                            step="5"
                            value={transistorTemp}
                            onChange={(e) => setTransistorTemp(parseInt(e.target.value))}
                            className="w-full accent-[#3fb950] h-2.5 cursor-pointer"
                          />
                        </div>

                        {/* Miller Step Toggle */}
                        <button
                          onClick={() => setShowMillerPlateau(!showMillerPlateau)}
                          className={`w-full py-2.5 px-3 rounded-xl text-[12.5px] font-bold transition-all cursor-pointer flex justify-between items-center ${
                            showMillerPlateau ? 'bg-[#8957e5]/20 text-[#d2a8ff] border border-[#8957e5]' : 'bg-[#161b22] text-slate-400 border border-[#30363d]'
                          }`}
                        >
                          <span>MILLER PLATEAU STEP SIMULATION:</span>
                          <span className="font-black">{showMillerPlateau ? 'ON' : 'OFF'}</span>
                        </button>
                      </>
                    )}

                    {leftControlsTab === 'faults' && (
                      <>
                        {/* Fault Injection */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[11.5px] text-slate-400 font-bold uppercase tracking-wider">Gate Fault Injection:</label>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => setTransistorFault('none')}
                              className={`py-2.5 px-2.5 rounded-xl text-[12.5px] font-bold cursor-pointer ${
                                transistorFault === 'none'
                                  ? 'bg-[#238636] text-white border-2 border-[#3fb950]'
                                  : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d]'
                              }`}
                            >
                              Normal (Healthy)
                            </button>
                            <button
                              onClick={() => setTransistorFault('gate_open')}
                              className={`py-2.5 px-2.5 rounded-xl text-[12.5px] font-bold cursor-pointer ${
                                transistorFault === 'gate_open'
                                  ? 'bg-[#da3633] text-white border-2 border-[#f85149]'
                                  : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d]'
                              }`}
                            >
                              ⚠️ Gate Open Fault
                            </button>
                          </div>
                        </div>

                        {/* Modals trigger */}
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setShowLabReportModal(true)}
                            className="py-2.5 px-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600 text-[12.5px] font-bold cursor-pointer"
                          >
                            📄 Lab Report
                          </button>
                          <button
                            onClick={() => setShowMillerModal(true)}
                            className="py-2.5 px-2 rounded-xl bg-purple-950/60 hover:bg-purple-900 text-purple-300 border border-purple-500/50 text-[12.5px] font-bold cursor-pointer"
                          >
                            ⚡ Miller Plateau
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* ========================================================================= */}
                {/* TOPIC 4: SCR THYRISTOR CONTROLS */}
                {/* ========================================================================= */}
                {activeTopic === 'scr' && (
                  <div className="flex flex-col gap-3.5 text-[13.5px] font-mono">
                    {leftControlsTab === 'params' && (
                      <>
                        {/* Firing Angle Slider */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-amber-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">FIRING ANGLE (α):</span>
                            <span className="text-amber-400 font-black">{scrFiringAlpha}°</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="180"
                            step="1"
                            value={scrFiringAlpha}
                            onChange={(e) => setScrFiringAlpha(parseInt(e.target.value))}
                            className="w-full accent-[#e3b341] h-2.5 cursor-pointer"
                          />
                        </div>

                        {/* Trigger Pulse Button */}
                        <button
                          onClick={() => {
                            setScrGatePulse(true);
                            setScrLatched(true);
                            setTimeout(() => setScrGatePulse(false), 400);
                          }}
                          className="w-full py-3 px-3.5 bg-[#e3b341] text-black font-black rounded-xl shadow-lg hover:bg-[#f2cc60] flex items-center justify-center gap-2 text-[13.5px] cursor-pointer active:scale-95"
                        >
                          <Zap className="w-4.5 h-4.5 fill-current" />
                          <span>INJECT GATE PULSE ({scrGateCurrent}mA)</span>
                        </button>

                        {/* Supply Voltage & Load */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2.5 rounded-xl bg-[#0d1117] border border-sky-500/30 flex flex-col gap-1.5">
                            <div className="flex justify-between text-[12px] font-bold">
                              <span className="text-slate-300">Vac:</span>
                              <span className="text-sky-300 font-black">{scrAnodeVin} V</span>
                            </div>
                            <input
                              type="range"
                              min="50"
                              max="250"
                              step="5"
                              value={scrAnodeVin}
                              onChange={(e) => setScrAnodeVin(parseInt(e.target.value))}
                              className="w-full accent-[#e3b341] h-2 cursor-pointer"
                            />
                          </div>
                          <div className="p-2.5 rounded-xl bg-[#0d1117] border border-amber-500/30 flex flex-col gap-1.5">
                            <div className="flex justify-between text-[12px] font-bold">
                              <span className="text-slate-300">Rl:</span>
                              <span className="text-amber-400 font-black">{scrLoadRes} Ω</span>
                            </div>
                            <input
                              type="range"
                              min="10"
                              max="100"
                              step="5"
                              value={scrLoadRes}
                              onChange={(e) => setScrLoadRes(parseInt(e.target.value))}
                              className="w-full accent-[#e3b341] h-2 cursor-pointer"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'hardware' && (
                      <>
                        {/* Gate Current Slider */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-pink-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">GATE CURRENT (Ig):</span>
                            <span className="text-pink-300 font-black">{scrGateCurrent} mA</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            step="1"
                            value={scrGateCurrent}
                            onChange={(e) => setScrGateCurrent(parseInt(e.target.value))}
                            className="w-full accent-[#f778ba] h-2.5 cursor-pointer"
                          />
                        </div>

                        {/* Commutation Time tq */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-sky-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">COMMUTATION TIME (t_q):</span>
                            <span className="text-sky-300 font-black">{scrCommutationTime} µs</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="100"
                            step="5"
                            value={scrCommutationTime}
                            onChange={(e) => setScrCommutationTime(parseInt(e.target.value))}
                            className="w-full accent-[#58a6ff] h-2.5 cursor-pointer"
                          />
                        </div>

                        {/* Snubber Toggle */}
                        <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#0d1117] border border-[#30363d]">
                          <span className="text-[13px] text-white font-bold">RC SNUBBER FILTER:</span>
                          <button
                            onClick={() => setScrSnubber(!scrSnubber)}
                            className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer ${
                              scrSnubber ? 'bg-[#238636] text-white' : 'bg-[#da3633] text-white'
                            }`}
                          >
                            {scrSnubber ? 'ENABLED' : 'DISABLED'}
                          </button>
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'faults' && (
                      <>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { id: 'none', label: 'Normal (OK)' },
                            { id: 'gate_open', label: 'Gate Open' },
                            { id: 'scr_short', label: 'SCR Short' },
                            { id: 'dv_dt', label: 'dv/dt Spike' }
                          ].map((f) => (
                            <button
                              key={f.id}
                              onClick={() => setScrFault(f.id as any)}
                              className={`py-2.5 px-2 rounded-xl text-[12.5px] font-bold cursor-pointer ${
                                scrFault === f.id
                                  ? f.id === 'none' ? 'bg-[#238636] text-white shadow' : 'bg-[#da3633] text-white shadow'
                                  : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d]'
                              }`}
                            >
                              {f.label}
                            </button>
                          ))}
                        </div>

                        <div className="p-3 rounded-xl bg-[#0d1117] border border-amber-500/40 flex flex-col gap-1.5">
                          <span className="text-[13px] font-bold text-amber-400">OUTPUT FORMULA:</span>
                          <div className="bg-[#161b22] p-2 rounded text-center text-[13.5px] font-bold font-mono text-white">
                            V_dc = 0.45 · V_ac · (1 + cos α) / 2
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* ========================================================================= */}
                {/* TOPIC 5: CONTROLLED RECTIFIER CONTROLS */}
                {/* ========================================================================= */}
                {activeTopic === 'controlled' && (
                  <div className="flex flex-col gap-3.5 text-[13.5px] font-mono">
                    {leftControlsTab === 'params' && (
                      <>
                        {/* Topology Select */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[12px] text-slate-300 font-bold uppercase">Converter Topology:</label>
                          <select
                            value={ctrlRectType}
                            onChange={(e) => setCtrlRectType(e.target.value as any)}
                            className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg p-2.5 text-white font-mono text-[13px] font-bold outline-none"
                          >
                            <option value="1ph_half">1-Phase Half-Wave SCR</option>
                            <option value="1ph_full">1-Phase Full-Bridge SCR</option>
                            <option value="3ph_6pulse">3-Phase 6-Pulse SCR Bridge</option>
                          </select>
                        </div>

                        {/* Firing Angle */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-emerald-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">FIRING ANGLE (α):</span>
                            <span className="text-emerald-400 font-black">{firingAngle}°</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="170"
                            step="1"
                            value={firingAngle}
                            onChange={(e) => setFiringAngle(parseInt(e.target.value))}
                            className="w-full accent-[#3fb950] h-2.5 cursor-pointer"
                          />
                        </div>

                        {/* Load Current */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-amber-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">LOAD CURRENT (Idc):</span>
                            <span className="text-amber-400 font-black">{ctrlLoadCurrent} A</span>
                          </div>
                          <input
                            type="range"
                            min="5"
                            max="50"
                            step="1"
                            value={ctrlLoadCurrent}
                            onChange={(e) => setCtrlLoadCurrent(parseInt(e.target.value))}
                            className="w-full accent-[#e3b341] h-2.5 cursor-pointer"
                          />
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'hardware' && (
                      <>
                        {/* Commutation Inductance Lc */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-sky-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">COMMUTATION INDUCTANCE (Lc):</span>
                            <span className="text-sky-400 font-black">{commutationLc} mH</span>
                          </div>
                          <input
                            type="range"
                            min="0.1"
                            max="5.0"
                            step="0.1"
                            value={commutationLc}
                            onChange={(e) => setCommutationLc(parseFloat(e.target.value))}
                            className="w-full accent-[#58a6ff] h-2.5 cursor-pointer"
                          />
                        </div>

                        {/* Load Type & Back-EMF */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[11.5px] text-slate-400 font-bold uppercase">Load Type:</label>
                          <div className="grid grid-cols-3 gap-1.5">
                            {(['r', 'rl', 'rle'] as const).map((l) => (
                              <button
                                key={l}
                                onClick={() => setCtrlLoadType(l)}
                                className={`py-2 px-2 rounded-xl text-[12.5px] font-bold uppercase cursor-pointer ${
                                  ctrlLoadType === l ? 'bg-[#238636] text-white shadow' : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d]'
                                }`}
                              >
                                {l}
                              </button>
                            ))}
                          </div>
                        </div>

                        {ctrlLoadType === 'rle' && (
                          <div className="p-2.5 rounded-xl bg-[#0d1117] border border-emerald-500/30 flex flex-col gap-1.5">
                            <div className="flex justify-between text-[13px] font-bold">
                              <span className="text-slate-300">BATTERY BACK-EMF (E):</span>
                              <span className="text-emerald-400 font-black">{batteryEbat} V DC</span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="200"
                              step="1"
                              value={batteryEbat}
                              onChange={(e) => setBatteryEbat(parseInt(e.target.value))}
                              className="w-full accent-[#3fb950] h-2.5 cursor-pointer"
                            />
                          </div>
                        )}
                      </>
                    )}

                    {leftControlsTab === 'faults' && (
                      <>
                        <div className="p-3 rounded-xl bg-[#0d1117] border border-[#58a6ff]/40 flex flex-col gap-2">
                          <span className="text-[13px] font-bold text-[#58a6ff]">PLANT CHARGER INTEGRATION:</span>
                          <span className="text-[12px] text-slate-300 leading-relaxed">
                            Apply these 6x SCR firing and harmonics principles in the Single 6-Pulse Battery Charger!
                          </span>
                          <button
                            onClick={() => onNavigateToCharger && onNavigateToCharger()}
                            className="w-full py-2.5 px-3 bg-[#238636] hover:bg-[#2ea043] text-white font-mono text-[12.5px] font-bold rounded-xl cursor-pointer"
                          >
                            Open Single 6-Pulse Charger →
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {/* ========================================================================= */}
                {/* TOPIC 6: PULSE WIDTH MODULATION (PWM) INVERTER CONTROLS */}
                {/* ========================================================================= */}
                {activeTopic === 'pwm' && (
                  <div className="flex flex-col gap-3 text-xs font-mono">
                    {leftControlsTab === 'params' && (
                      <>
                        {/* Modulation Type Selector */}
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[11.5px] text-slate-400 font-bold uppercase">Modulation Topology:</label>
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              { id: 'spwm', label: 'Half-Bridge SPWM (2-Sw)' },
                              { id: 'bipolar', label: 'Full-Bridge Bipolar (4-Sw)' },
                              { id: 'unipolar', label: 'Full Unipolar 3-Level (4-Sw)' },
                              { id: 'svpwm', label: 'Space Vector SVPWM (3-Ph 6-Sw)' }
                            ].map((m) => (
                              <button
                                key={m.id}
                                onClick={() => setPwmModulationType(m.id as any)}
                                className={`py-2 px-1.5 rounded-xl text-[12px] font-black transition-all cursor-pointer ${
                                  pwmModulationType === m.id
                                    ? 'bg-[#f472b6] text-slate-950 border border-white shadow-md'
                                    : 'bg-[#0d1117] text-[#c9d1d9] border border-[#30363d] hover:border-[#f472b6]'
                                }`}
                              >
                                {m.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Modulation Index Ma */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-pink-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">MODULATION INDEX (Ma):</span>
                            <span className={`text-[13.5px] font-black ${pwmMa > 1.0 ? 'text-amber-400' : 'text-pink-300'}`}>
                              {pwmMa.toFixed(2)} {pwmMa > 1.0 ? '(Overmod)' : '(Linear)'}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setPwmMa((v) => Math.max(0.05, parseFloat((v - 0.01).toFixed(2))))}
                              className="w-8 h-8 rounded-lg bg-[#161b22] text-pink-400 text-base font-black border border-[#30363d] flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              -
                            </button>
                            <input
                              type="range"
                              min="0.05"
                              max="1.50"
                              step="0.01"
                              value={pwmMa}
                              onChange={(e) => setPwmMa(parseFloat(e.target.value))}
                              className="w-full accent-[#f472b6] h-2.5 cursor-pointer"
                            />
                            <button
                              onClick={() => setPwmMa((v) => Math.min(1.50, parseFloat((v + 0.01).toFixed(2))))}
                              className="w-8 h-8 rounded-lg bg-[#161b22] text-pink-400 text-base font-black border border-[#30363d] flex items-center justify-center cursor-pointer active:scale-95"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Carrier Freq fc & Fundamental Freq f1 */}
                        <div className="grid grid-cols-2 gap-2">
                          <div className="p-2.5 rounded-xl bg-[#0d1117] border border-sky-500/30 flex flex-col gap-1.5">
                            <div className="flex justify-between text-[12px] font-bold">
                              <span className="text-slate-300">Carrier fc:</span>
                              <span className="text-sky-300 font-black text-[12.5px]">{pwmFc} Hz</span>
                            </div>
                            <input
                              type="range"
                              min="1000"
                              max="20000"
                              step="500"
                              value={pwmFc}
                              onChange={(e) => setPwmFc(parseInt(e.target.value))}
                              className="w-full accent-[#38bdf8] h-2 cursor-pointer"
                            />
                          </div>

                          <div className="p-2.5 rounded-xl bg-[#0d1117] border border-emerald-500/30 flex flex-col gap-1.5">
                            <div className="flex justify-between text-[12px] font-bold">
                              <span className="text-slate-300">Fund f1:</span>
                              <span className="text-emerald-300 font-black text-[12.5px]">{pwmF1} Hz</span>
                            </div>
                            <input
                              type="range"
                              min="10"
                              max="100"
                              step="1"
                              value={pwmF1}
                              onChange={(e) => setPwmF1(parseInt(e.target.value))}
                              className="w-full accent-[#3fb950] h-2 cursor-pointer"
                            />
                          </div>
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'hardware' && (
                      <>
                        {/* Dead Time */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-amber-500/30 flex flex-col gap-1.5">
                          <div className="flex justify-between text-[13px] font-bold">
                            <span className="text-slate-300">DEAD-TIME (t_dead):</span>
                            <span className={`text-[13.5px] font-black ${pwmDeadTime === 0 ? 'text-red-400 animate-pulse' : 'text-amber-300'}`}>
                              {pwmDeadTime.toFixed(1)} µs {pwmDeadTime === 0 ? '⚠️ TRIP RISK' : ''}
                            </span>
                          </div>
                          <input
                            type="range"
                            min="0.0"
                            max="5.0"
                            step="0.1"
                            value={pwmDeadTime}
                            onChange={(e) => setPwmDeadTime(parseFloat(e.target.value))}
                            className="w-full accent-[#f59e0b] h-2.5 cursor-pointer"
                          />
                        </div>

                        {/* LC Filter */}
                        <div className="p-3 rounded-xl bg-[#0d1117] border border-cyan-500/30 flex flex-col gap-2">
                          <div className="flex justify-between text-[12.5px] text-cyan-300 font-bold">
                            <span>LC FILTER TUNER:</span>
                            <span className="text-emerald-400 font-black text-[12px]">f0 = {pwmPhysics.filterCutoffHz.toFixed(0)} Hz</span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-[11.5px] text-slate-400 font-semibold">Lf: {pwmFilterL.toFixed(1)} mH</span>
                              <input
                                type="range"
                                min="0.5"
                                max="10.0"
                                step="0.1"
                                value={pwmFilterL}
                                onChange={(e) => setPwmFilterL(parseFloat(e.target.value))}
                                className="w-full accent-[#06b6d4] h-2 cursor-pointer"
                              />
                            </div>
                            <div>
                              <span className="text-[11.5px] text-slate-400 font-semibold">Cf: {pwmFilterC.toFixed(0)} µF</span>
                              <input
                                type="range"
                                min="5"
                                max="100"
                                step="5"
                                value={pwmFilterC}
                                onChange={(e) => setPwmFilterC(parseFloat(e.target.value))}
                                className="w-full accent-[#38bdf8] h-2 cursor-pointer"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Presets Button Row */}
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => {
                              setPwmMa(0.85);
                              setPwmFc(16000);
                              setPwmDeadTime(1.2);
                              setPwmModulationType('unipolar');
                            }}
                            className="p-2 rounded-xl bg-[#161b22] border border-[#30363d] text-emerald-400 font-bold text-[11.5px] text-left cursor-pointer hover:border-emerald-400 transition-colors"
                          >
                            ⚡ Solar (16kHz Unipolar)
                          </button>
                          <button
                            onClick={() => {
                              setPwmMa(0.95);
                              setPwmFc(8000);
                              setPwmDeadTime(2.0);
                              setPwmModulationType('bipolar');
                            }}
                            className="p-2 rounded-xl bg-[#161b22] border border-[#30363d] text-sky-400 font-bold text-[11.5px] text-left cursor-pointer hover:border-sky-400 transition-colors"
                          >
                            🚗 EV Traction (8kHz)
                          </button>
                        </div>
                      </>
                    )}

                    {leftControlsTab === 'faults' && (
                      <>
                        {/* Model Mode Toggle */}
                        <div className="flex justify-between items-center p-2.5 rounded-xl bg-[#0d1117] border border-[#30363d]">
                          <span className="text-[12.5px] text-slate-300 font-bold">SIMULATION MODE:</span>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => setPwmSimModelMode('ideal')}
                              className={`px-2.5 py-1.5 rounded-lg text-[11.5px] font-bold cursor-pointer ${pwmSimModelMode === 'ideal' ? 'bg-[#3fb950] text-slate-950 font-black' : 'bg-[#161b22] text-slate-400'}`}
                            >
                              IDEAL (0 Loss)
                            </button>
                            <button
                              onClick={() => setPwmSimModelMode('practical')}
                              className={`px-2.5 py-1.5 rounded-lg text-[11.5px] font-bold cursor-pointer ${pwmSimModelMode === 'practical' ? 'bg-[#f472b6] text-slate-950 font-black' : 'bg-[#161b22] text-slate-400'}`}
                            >
                              PRACTICAL
                            </button>
                          </div>
                        </div>

                        {/* DSO Channel Selector */}
                        <div className="p-2.5 rounded-xl bg-[#0d1117] border border-[#38bdf8]/40 flex flex-col gap-1.5">
                          <span className="text-[11.5px] text-sky-300 font-bold uppercase">DSO Channel Focus:</span>
                          <div className="grid grid-cols-3 gap-1.5">
                            {[
                              { id: 'all', label: 'All Waves' },
                              { id: 'ref_carrier', label: 'Ref & Tri' },
                              { id: 'gates', label: 'Gate Pulses' },
                              { id: 'vsw', label: 'Vsw Node' },
                              { id: 'vout', label: 'Vout Sine' },
                              { id: 'iout', label: 'Load Current' }
                            ].map((ch) => (
                              <button
                                key={ch.id}
                                onClick={() => setPwmScopeChannel(ch.id as any)}
                                className={`py-1.5 px-1 rounded-lg text-[11px] font-bold cursor-pointer ${pwmScopeChannel === ch.id ? 'bg-[#38bdf8] text-slate-950 font-black' : 'bg-[#161b22] text-slate-400'}`}
                              >
                                {ch.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Shoot-Through Test */}
                        <button
                          onClick={() => setPwmDeadTime(0.0)}
                          className="w-full py-3 px-3 rounded-xl bg-red-950/60 border border-red-500 text-red-300 font-black text-[13px] cursor-pointer hover:bg-red-900/60 transition-all"
                        >
                          ⚠️ Test 0µs Shoot-Through Cross Conduction
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* Theory & Governing Formula Card (displayed in Faults & Th tab) */}
                {leftControlsTab === 'faults' && (
                  <div className="bg-[#0d1117] border border-[#30363d] p-3.5 rounded-xl flex flex-col gap-2.5 shrink-0">
                    <div className="flex items-center gap-1.5 text-[12.5px] font-black text-[#e3b341] font-mono">
                      <BookOpen className="w-4 h-4" />
                      <span>THEORY &amp; GOVERNING FORMULA</span>
                    </div>
                    <div className="text-base bg-[#161b22] p-2.5 rounded-xl border border-[#21262d] overflow-x-auto text-center font-bold">
                      <MathLatex tex={activeMeta.formula} block={true} />
                    </div>
                    <p className="text-[12.5px] text-[#8b949e] leading-relaxed">
                      {activeMeta.shortDesc}
                    </p>
                  </div>
                )}
              </div>

        {/* MOBILE GUIDED NEXT STEP BUTTON (<1024px) */}
        <div className="p-2 border-t border-[#1e293b] bg-[#0a0e14] lg:hidden shrink-0">
          <button
            onClick={() => setActiveMobileTab('schematic')}
            className="w-full py-3 px-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-mono font-black text-[13.5px] shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 cursor-pointer transition-all border border-emerald-400"
          >
            <span>👉 Next: View Circuit Schematic &amp; SLD</span>
            <span>➔</span>
          </button>
        </div>
      </div>

        {/* COLUMN 2 (CENTER 5 COLS): INTERACTIVE CIRCUIT SCHEMATIC & IEC 60617 SLD */}
        <div className={`${(activeMobileTab === 'schematic' || activeMobileTab === 'circuit') ? 'flex' : 'hidden lg:flex'} flex-col bg-[#141a24] border border-[#1e293b] rounded-2xl shadow-xl border-t-4 border-t-[#10b981] flex-1 w-full min-w-0 lg:h-full lg:min-h-0 lg:overflow-hidden`}>
          <div className="flex items-center justify-between border-b border-[#1e293b] bg-[#0a0e14] px-2.5 py-1.5 rounded-t-xl shrink-0 border-l-4 border-l-[#10b981] gap-2 overflow-x-auto scrollbar-none">
            <h3 className="text-[11px] font-extrabold text-white font-mono uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap m-0 shrink-0">
              <Cpu className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
              <span>SLD Workbench</span>
            </h3>
            <div className="flex items-center gap-1.5 shrink-0">
              {/* OPERATING STATUS SYSTEM BADGE */}
              {activeTopic === 'pwm' && (() => {
                const isShootThrough = pwmDeadTime === 0.0;
                const isOvercurrent = (pwmMa * (busVoltage / 2) / Math.SQRT2 / Math.max(1, rectifierLoad)) > 25.0;
                const isOvervoltage = busVoltage > 500;
                const isOvermod = pwmMa > 1.0;
                const isWarning = isOvermod || pwmDeadTime < 0.5;

                if (isShootThrough || isOvercurrent || isOvervoltage) {
                  return (
                    <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500 font-extrabold text-[9.5px] animate-pulse">
                      🔴 FAULT / ALARM
                    </span>
                  );
                } else if (isOvermod) {
                  return (
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500 font-extrabold text-[9.5px] animate-pulse">
                      🟠 OVERMODULATION
                    </span>
                  );
                } else if (isWarning) {
                  return (
                    <span className="px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500 font-extrabold text-[9.5px]">
                      🟡 WARNING
                    </span>
                  );
                } else {
                  return (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500 font-extrabold text-[9.5px]">
                      🟢 NORMAL (LINEAR)
                    </span>
                  );
                }
              })()}

              {/* VIEW SWITCHER TABS */}
              <div className="flex items-center gap-1 bg-[#111620] p-1 rounded-xl border border-[#1e293b]">
                <button
                  onClick={() => { setCenterWorkbenchTab('schematic'); setShowTheoryDrawer(false); }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    centerWorkbenchTab === 'schematic' && !showTheoryDrawer
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black shadow-md shadow-emerald-900/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                  title="View Interactive Circuit Schematic & Single Line Diagram"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>⚡ Circuit Canvas</span>
                </button>

                <button
                  onClick={() => { setCenterWorkbenchTab('theory'); setShowTheoryDrawer(true); }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    centerWorkbenchTab === 'theory' || showTheoryDrawer
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black shadow-md shadow-amber-900/30'
                      : 'text-amber-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                  title="View Academic Governing Formulas & Physics"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>📖 Theory &amp; Formulas</span>
                </button>

                {(activeTopic === 'rectifiers' || activeTopic === 'transistor' || activeTopic === 'pwm') && (
                  <button
                    onClick={() => { setCenterWorkbenchTab('matrix'); setShowTheoryDrawer(false); }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      centerWorkbenchTab === 'matrix' && !showTheoryDrawer
                        ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white font-black shadow-md shadow-purple-900/30'
                        : 'text-purple-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                    title="View Technology & Topology Comparison Matrix"
                  >
                    <span>📋 Matrix</span>
                  </button>
                )}
              </div>

              {/* ZOOM & SCALE STEPPER CONTROLS */}
              <div className="flex items-center gap-1 bg-[#0a0e14] px-2 py-1 rounded-lg border border-[#1e293b]">
                <span className="text-[10px] text-slate-400 font-mono hidden sm:inline mr-0.5">Scale:</span>
                <button
                  onClick={() => setControlledZoom((z) => Math.max(0.6, Math.round((z - 0.1) * 10) / 10))}
                  className="w-5 h-5 rounded bg-[#161b22] hover:bg-slate-800 text-slate-200 border border-[#30363d] font-mono text-xs flex items-center justify-center cursor-pointer transition-all active:scale-95"
                  title="Zoom Out (scale down schematic)"
                >
                  -
                </button>
                <button
                  onClick={() => setControlledZoom(1.0)}
                  className="px-1.5 py-0.5 rounded hover:bg-slate-800 text-[#58a6ff] font-mono font-bold text-[10px] cursor-pointer transition-all"
                  title="Reset Zoom to 100%"
                >
                  {Math.round(controlledZoom * 100)}%
                </button>
                <button
                  onClick={() => setControlledZoom((z) => Math.min(1.5, Math.round((z + 0.1) * 10) / 10))}
                  className="w-5 h-5 rounded bg-[#161b22] hover:bg-slate-800 text-slate-200 border border-[#30363d] font-mono text-xs flex items-center justify-center cursor-pointer transition-all active:scale-95"
                  title="Zoom In (scale up schematic)"
                >
                  +
                </button>
              </div>

              {/* EXPAND / COLLAPSE CANVAS TO FULL-WIDTH */}
              <button
                onClick={() => setExpandSldView(!expandSldView)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border cursor-pointer min-h-[32px] flex items-center gap-1.5 ${
                  expandSldView
                    ? 'bg-emerald-600 text-white border-emerald-400 font-black shadow-md'
                    : 'bg-[#0a0e14] text-emerald-400 border-emerald-500/40 hover:bg-emerald-950/40 hover:text-emerald-200'
                }`}
                title={expandSldView ? 'Collapse to standard 3-column view' : 'Expand schematic & SLD canvas to full screen width'}
              >
                <span>{expandSldView ? '🗗 Restore View' : '🗖 Expand View'}</span>
              </button>

              {/* WORKBENCH FULL SCREEN (LEFT + SIMULATOR + RIGHT ONLY) */}
              <button
                type="button"
                onClick={toggleWorkbenchFullscreen}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-black transition-all border cursor-pointer min-h-[32px] flex items-center gap-1.5 shadow-lg ${
                  isWorkbenchFullscreen
                    ? 'bg-rose-600 text-white border-rose-400'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400'
                }`}
                title={isWorkbenchFullscreen ? 'Exit Full Screen' : 'Enter Full Screen (Left + Simulator + Right Only)'}
              >
                {isWorkbenchFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                <span>{isWorkbenchFullscreen ? 'Exit Full Screen' : 'Enter Full Screen'}</span>
              </button>

              {/* VECTOR DIRECTION MODE TOGGLE (Rec 1 & 4) */}
              <button
                onClick={() => setCurrentVectorMode(currentVectorMode === 'electron' ? 'conventional' : 'electron')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border cursor-pointer min-h-[32px] flex items-center gap-1.5 shadow-sm ${
                  currentVectorMode === 'electron'
                    ? 'bg-cyan-950 text-cyan-300 border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.35)]'
                    : 'bg-emerald-950 text-emerald-300 border-emerald-600'
                }`}
                title="Toggle between Conventional Current (High to Low) and True Electron Journey (Negative to Positive)"
              >
                <span>{currentVectorMode === 'electron' ? 'e⁻ Electron Journey' : 'I Conventional Current'}</span>
              </button>

              {/* SLD VIEW MODE TOGGLE (System SLD vs Detailed Schematic) */}
              <button
                onClick={() => setSldMode(sldMode === 'schematic' ? 'iec60617' : 'schematic')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border cursor-pointer min-h-[32px] ${
                  sldMode === 'iec60617'
                    ? 'bg-[#10b981] text-slate-950 border-2 border-emerald-450 shadow-md shadow-emerald-950/20'
                    : 'bg-[#0a0e14] text-[#c9d1d9] border-[#1e293b] hover:text-white'
                }`}
                title="Toggle between System SLD (IEC 60617 Single-Line) and Detailed Power Schematic"
              >
                {sldMode === 'iec60617' ? '✔ SYSTEM SLD (IEC 60617)' : 'DETAILED SCHEMATIC'}
              </button>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3 py-1.5 rounded-lg bg-[#0a0e14] text-white border border-[#1e293b] hover:bg-slate-800 text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer min-h-[32px]"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 text-amber-400" /> : <Play className="w-3.5 h-3.5 text-[#10b981]" />}
                <span>{isPlaying ? 'PAUSE' : 'RESUME'}</span>
              </button>
            </div>
          </div>

          {/* DEDICATED SUB-LAB TOP HEADER BAR WITH RETURN & FULL-WIDTH TOGGLE */}
          {isDedicatedSubLab && (
            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 border border-indigo-500/30 rounded-xl mb-1 shadow-md">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[10px] font-mono font-extrabold uppercase">
                  {activeTopic === 'controlled' ? 'Topic 5 Sub-Lab' : activeTopic === 'scr' ? 'Topic 4 Sub-Lab' : 'Topic 6 Sub-Lab'}
                </span>
                <span className="text-xs font-mono font-bold text-white">
                  {activeTopic === 'controlled' && (
                    controlledSubView === 'ccm_dcm_boundary' ? 'CCM vs. DCM Boundary (β Tracer)' :
                    controlledSubView === 'semi_vs_full' ? 'Semi vs. Full Converter Analysis' :
                    controlledSubView === 'power_factor_pqs' ? 'P-Q-S Power Factor & Phasor Triangle' :
                    controlledSubView === 'overlap_notching' ? 'Commutation Overlap & Notching (IEEE 519)' :
                    controlledSubView === 'harmonics_fft' ? 'Harmonics Spectrum FFT & Trap Filter' :
                    controlledSubView === 'twelve_pulse' ? '12-Pulse Dual Bridge & Y-Δ Cancellation' :
                    controlledSubView === 'inversion_regen' ? 'Inversion Mode & Commutation Failure Margin' :
                    controlledSubView === 'dual_converter' ? 'Dual Converter 4-Quadrant Reversible Drive' :
                    controlledSubView === 'faults_drift' ? 'Phase-Loss, Asymmetry & Core Saturation' :
                    controlledSubView === 'classroom_drills' ? 'Professor Classroom Numerical Drills' : 'Phase Controlled Rectifier'
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setForceFullWidthSubLab(!forceFullWidthSubLab)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                    forceFullWidthSubLab
                      ? 'bg-indigo-600 text-white border-indigo-400 shadow-sm'
                      : 'bg-[#0d1117] text-slate-300 border-[#30363d] hover:text-white'
                  }`}
                  title={forceFullWidthSubLab ? 'Switch to Split-Pane View (Show Controls & Scope side panels)' : 'Switch to Full-Width View (Hide side panels for maximum canvas room)'}
                >
                  <span>{forceFullWidthSubLab ? '🔲 Split-Pane View' : '🖥️ Full-Width View'}</span>
                </button>
                <button
                  onClick={() => {
                    if (activeTopic === 'controlled') setControlledSubView('sld');
                    else if (activeTopic === 'scr') setScrSubView('sld');
                    else if (activeTopic === 'pwm') setPwmSubView('spwm');
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-[#161b22] hover:bg-slate-800 text-sky-400 border border-sky-500/40 cursor-pointer transition-all flex items-center gap-1"
                  title="Return to Main Schematic SLD"
                >
                  <span>← Back to Schematic SLD</span>
                </button>
              </div>
            </div>
          )}

          {/* SPWM SIGNAL CHAIN TRACKER BAR */}
          {activeTopic === 'pwm' && (
            <div className="w-full bg-[#0a0e14] border border-[#1e293b] rounded-xl p-1.5 flex items-center justify-between gap-1 font-mono text-[9px] overflow-x-auto">
              <span className="text-[#8b949e] font-bold shrink-0">SIGNAL CHAIN:</span>
              {[
                { step: 1, name: 'vref Sine', icon: '〰️' },
                { step: 2, name: 'vtri Carrier', icon: '🔺' },
                { step: 3, name: 'PWM Compare', icon: '⚖️' },
                { step: 4, name: 't_dead Driver', icon: '⏱️' },
                { step: 5, name: 'Q1/Q2 Legs', icon: '⚡' },
                { step: 6, name: 'VSW Node', icon: '📍' },
                { step: 7, name: 'LC Filter', icon: '🌀' },
                { step: 8, name: 'VOUT Load', icon: '💡' }
              ].map((st, idx) => (
                <React.Fragment key={st.step}>
                  <div className="flex items-center gap-1 bg-[#161b22] px-2 py-0.5 rounded border border-[#30363d] text-emerald-300 font-semibold shrink-0 shadow-sm hover:border-[#10b981] transition-all">
                    <span>{st.icon}</span>
                    <span>{st.step}. {st.name}</span>
                  </div>
                  {idx < 7 && <span className="text-slate-600 font-extrabold shrink-0">→</span>}
                </React.Fragment>
              ))}
            </div>
          )}

          {/* SCR TOPIC SUB-VIEW SELECTION TABS */}
          {activeTopic === 'scr' && (
            <div className="w-full flex items-center gap-1.5 p-1.5 bg-[#0a0e14] border border-[#1e293b] rounded-xl overflow-x-auto shrink-0 mb-1">
              <button
                onClick={() => setScrSubView('vi_curve_carrier')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'vi_curve_carrier'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md font-black ring-1 ring-emerald-400'
                    : 'bg-[#141a24] text-emerald-400 hover:text-white'
                }`}
              >
                📈 DYNAMIC V-I TRACER &amp; CARRIER
              </button>
              <button
                onClick={() => setScrSubView('five_turn_on')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'five_turn_on'
                    ? 'bg-amber-600 text-white shadow-md font-black'
                    : 'bg-[#141a24] text-amber-400 hover:text-white'
                }`}
              >
                ⚡ 5 TURN-ON MODES
              </button>
              <button
                onClick={() => setScrSubView('didt_spreading')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'didt_spreading'
                    ? 'bg-rose-600 text-white shadow-md font-black'
                    : 'bg-[#141a24] text-rose-400 hover:text-white'
                }`}
              >
                🔥 di/dt SPREADING
              </button>
              <button
                onClick={() => setScrSubView('forced_commutation')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'forced_commutation'
                    ? 'bg-sky-600 text-white shadow-md font-black'
                    : 'bg-[#141a24] text-sky-400 hover:text-white'
                }`}
              >
                🛡️ FORCED COMMUTATION (A-F)
              </button>
              <button
                onClick={() => setScrSubView('reverse_recovery_tq')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'reverse_recovery_tq'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md font-black ring-1 ring-purple-400'
                    : 'bg-[#141a24] text-purple-400 hover:text-white'
                }`}
              >
                ⏱️ REVERSE RECOVERY (tq vs tc)
              </button>
              <button
                onClick={() => setScrSubView('six_pulse_bridge')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'six_pulse_bridge'
                    ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md font-black ring-1 ring-amber-400'
                    : 'bg-[#141a24] text-amber-400 hover:text-white'
                }`}
              >
                🔄 6-PULSE GRAETZ BRIDGE (Ls &amp; µ)
              </button>
              <button
                onClick={() => setScrSubView('inverter_regeneration')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'inverter_regeneration'
                    ? 'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md font-black ring-1 ring-rose-400'
                    : 'bg-[#141a24] text-rose-400 hover:text-white'
                }`}
              >
                ⚡ INVERTER REGENERATION (α &gt; 90°)
              </button>
              <button
                onClick={() => setScrSubView('gate_picket_fence')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'gate_picket_fence'
                    ? 'bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white shadow-md font-black ring-1 ring-pink-400'
                    : 'bg-[#141a24] text-pink-400 hover:text-white'
                }`}
              >
                📡 PICKET-FENCE GATE DRIVE
              </button>
              <button
                onClick={() => setScrSubView('classroom_drills')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'classroom_drills'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md font-black ring-1 ring-emerald-400'
                    : 'bg-[#141a24] text-emerald-400 hover:text-white'
                }`}
              >
                🎓 PROFESSOR LAB DRILLS (PDF)
              </button>
              <button
                onClick={() => setScrSubView('two_transistor_latch')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'two_transistor_latch'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-[#141a24] text-indigo-400 hover:text-white'
                }`}
              >
                🔁 2-TRANSISTOR LATCH
              </button>
              <button
                onClick={() => setScrSubView('snubber_dvdt')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'snubber_dvdt'
                    ? 'bg-purple-600 text-white shadow-md font-extrabold'
                    : 'bg-[#141a24] text-purple-400 hover:text-white'
                }`}
              >
                ⏱️ dv/dt &amp; RC SNUBBER
              </button>
              <button
                onClick={() => setScrSubView('sld')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  scrSubView === 'sld'
                    ? 'bg-[#1f6beb] text-white shadow-md'
                    : 'bg-[#141a24] text-slate-400 hover:text-white'
                }`}
              >
                🎛️ IEC SCHEMATIC
              </button>
            </div>
          )}

          {/* PHASE CONTROL TOPIC SUB-VIEW SELECTION TABS */}
          {activeTopic === 'controlled' && (
            <div className="w-full flex items-center gap-1.5 p-1.5 bg-[#0a0e14] border border-[#1e293b] rounded-xl overflow-x-auto shrink-0 mb-1">
              <button
                onClick={() => setControlledSubView('ccm_dcm_boundary')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'ccm_dcm_boundary'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md font-black ring-1 ring-purple-400'
                    : 'bg-[#141a24] text-purple-400 hover:text-white'
                }`}
              >
                📈 CCM vs. DCM BOUNDARY (β TRACER)
              </button>
              <button
                onClick={() => setControlledSubView('semi_vs_full')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'semi_vs_full'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md font-black ring-1 ring-emerald-400'
                    : 'bg-[#141a24] text-emerald-400 hover:text-white'
                }`}
              >
                ⚡ SEMI vs. FULL CONVERTER
              </button>
              <button
                onClick={() => setControlledSubView('power_factor_pqs')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'power_factor_pqs'
                    ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md font-black ring-1 ring-blue-400'
                    : 'bg-[#141a24] text-blue-400 hover:text-white'
                }`}
              >
                📊 P-Q-S POWER FACTOR &amp; PHASOR
              </button>
              <button
                onClick={() => setControlledSubView('overlap_notching')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'overlap_notching'
                    ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md font-black ring-1 ring-amber-400'
                    : 'bg-[#141a24] text-amber-400 hover:text-white'
                }`}
              >
                ⚡ OVERLAP &amp; NOTCHING (IEEE 519)
              </button>
              <button
                onClick={() => setControlledSubView('harmonics_fft')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'harmonics_fft'
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-md font-black ring-1 ring-cyan-400'
                    : 'bg-[#141a24] text-cyan-400 hover:text-white'
                }`}
              >
                🎵 HARMONICS FFT &amp; TRAP FILTER
              </button>
              <button
                onClick={() => setControlledSubView('twelve_pulse')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'twelve_pulse'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md font-black ring-1 ring-indigo-400'
                    : 'bg-[#141a24] text-indigo-400 hover:text-white'
                }`}
              >
                🌀 12-PULSE &amp; Y-Δ CANCELLATION
              </button>
              <button
                onClick={() => setControlledSubView('inversion_regen')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'inversion_regen'
                    ? 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-md font-black ring-1 ring-rose-400'
                    : 'bg-[#141a24] text-rose-400 hover:text-white'
                }`}
              >
                ⚡ INVERSION &amp; COMMUTATION FAILURE
              </button>
              <button
                onClick={() => setControlledSubView('dual_converter')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'dual_converter'
                    ? 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md font-black ring-1 ring-teal-400'
                    : 'bg-[#141a24] text-teal-400 hover:text-white'
                }`}
              >
                🔄 DUAL CONVERTER 4-QUADRANT DRIVE
              </button>
              <button
                onClick={() => setControlledSubView('faults_drift')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'faults_drift'
                    ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-md font-black ring-1 ring-rose-400'
                    : 'bg-[#141a24] text-rose-400 hover:text-white'
                }`}
              >
                ⚠️ FAULTS, ASYMMETRY &amp; SATURATION
              </button>
              <button
                onClick={() => setControlledSubView('classroom_drills')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'classroom_drills'
                    ? 'bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 shadow-md font-black ring-1 ring-amber-400'
                    : 'bg-[#141a24] text-amber-400 hover:text-white'
                }`}
              >
                🎓 PROFESSOR CLASSROOM DRILLS
              </button>
              <button
                onClick={() => setControlledSubView('sld')}
                className={`px-2.5 py-1 rounded text-[11px] font-bold font-mono transition-all whitespace-nowrap cursor-pointer ${
                  controlledSubView === 'sld'
                    ? 'bg-[#1f6beb] text-white shadow-md'
                    : 'bg-[#141a24] text-slate-400 hover:text-white'
                }`}
              >
                🎛️ 3-PHASE 6-PULSE SCHEMATIC
              </button>
            </div>
          )}

          {activeTopic === 'scr' && scrSubView === 'vi_curve_carrier' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRDynamicVICurveAndCarrierLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'five_turn_on' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRFiveTurnOnModesLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'didt_spreading' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRDiDtCurrentSpreadingLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'forced_commutation' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRForcedCommutationLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'reverse_recovery_tq' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRReverseRecoveryTqLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'six_pulse_bridge' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRSixPulseBridgeExplorerLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'inverter_regeneration' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRInverterRegenerationLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'gate_picket_fence' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRGateDrivePicketFenceLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'classroom_drills' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRProfessorClassroomDrillsLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'two_transistor_latch' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRRegenerativeLatchLab />
            </div>
          ) : activeTopic === 'scr' && scrSubView === 'snubber_dvdt' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <SCRSnubberDvDtLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'ccm_dcm_boundary' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlCcmDcmBoundaryLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'semi_vs_full' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlSemiVsFullConverterLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'power_factor_pqs' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlPowerFactorPhasorLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'overlap_notching' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlOverlapNotchingLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'harmonics_fft' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlHarmonicsFftLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'twelve_pulse' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlTwelvePulseBridgeLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'inversion_regen' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlInversionRegenLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'dual_converter' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlDualConverterLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'faults_drift' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlFaultsDriftLab />
            </div>
          ) : activeTopic === 'controlled' && controlledSubView === 'classroom_drills' ? (
            <div className="w-full flex-1 overflow-y-auto min-h-[400px]">
              <PhaseControlProfessorDrillsLab />
            </div>
          ) : (
            /* SVG SCHEMATIC CONTAINER */
            <div className="w-full flex-1 bg-[#0f141e] border border-[#1e293b] rounded-2xl p-4 relative flex items-center justify-center overflow-auto min-h-[350px]">
              <div
                className="w-full h-full flex items-center justify-center transition-transform duration-200 origin-center"
                style={{ transform: `scale(${controlledZoom})` }}
              >
                <svg viewBox="0 0 500 320" className="w-full h-full max-h-[360px]">
                <defs>
                  {/* Glow filters */}
                  <filter id="glow-green" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* BACKGROUND GRID */}
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e293b" strokeWidth="0.5" strokeOpacity="0.4" />
              </pattern>
              <rect width="500" height="320" fill="url(#grid)" />

              {/* DOMAIN 5: IEC 60617 / IEEE 315 STANDARDIZED SINGLE LINE DIAGRAM (SLD) VIEW */}
              {sldMode === 'iec60617' ? (
                <g>
                  <text x="250" y="22" textAnchor="middle" fill="#58a6ff" fontSize="11" fontFamily="monospace" fontWeight="bold">
                    IEC 60617 / IEEE 315 STANDARDIZED SINGLE-LINE DIAGRAM (SLD)
                  </text>

                  {/* 100% CONTINUOUS MAIN POWER BUSBAR LINE - ZERO BREAKS */}
                  <line x1="20" y1="60" x2="480" y2="60" stroke={fuseBlown ? '#f85149' : '#3fb950'} strokeWidth="3" strokeDasharray={fuseBlown ? '6 4' : 'none'} />

                  {/* ANIMATED ELECTRON / CURRENT FLOW DOTS ALONG CONTINUOUS BUSBAR */}
                  {isPlaying && !fuseBlown && (
                    <g>
                      <circle cx={(20 + (time * 120) % 460)} cy="60" r="3.5" fill="#58a6ff" />
                      <circle cx={(20 + ((time + 0.33) * 120) % 460)} cy="60" r="3.5" fill="#3fb950" />
                      <circle cx={(20 + ((time + 0.66) * 120) % 460)} cy="60" r="3.5" fill="#e3b341" />
                    </g>
                  )}

                  {/* 1. AC Grid Supply Symbol (IEC 60617-2) */}
                  <g transform="translate(40, 60)" className="cursor-pointer" onClick={() => setSelectedSldSymbol('grid_supply')}>
                    <circle cx="0" cy="0" r="18" fill="#161b22" stroke="#58a6ff" strokeWidth="2.5" />
                    <path d="M -7 0 Q -3.5 -7 0 0 T 7 0" fill="none" stroke="#58a6ff" strokeWidth="2" />
                    <text x="0" y="32" textAnchor="middle" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      {activeTopic === 'controlled' || (activeTopic === 'rectifiers' && rectifierType === 'three_phase') ? 'G1 415V 3~' : 'G1 230V 1~'}
                    </text>
                  </g>

                  {/* 2. IEC Semiconductor Fuse F1 Symbol (IEC 60269-4 / IEC 60617-7) */}
                  <g transform="translate(105, 60)" className="cursor-pointer" onClick={() => { setSelectedSldSymbol('fuse'); setFuseBlown(!fuseBlown); }}>
                    <rect x="-15" y="-9" width="30" height="18" fill={fuseBlown ? '#da3633' : '#161b22'} stroke={fuseBlown ? '#f85149' : '#e3b341'} strokeWidth="2" rx="2" />
                    <line x1="-22" y1="0" x2="22" y2="0" stroke={fuseBlown ? '#f85149' : '#e3b341'} strokeWidth="2" />
                    <text x="0" y="-14" textAnchor="middle" fill={fuseBlown ? '#f85149' : '#e3b341'} fontSize="9" fontFamily="monospace" fontWeight="bold">
                      F1 {fuseBlown ? 'TRIPPED' : '100A I²t'}
                    </text>
                  </g>

                  {/* 3. IEC Circuit Breaker / Disconnector Q1 Symbol (IEC 60617-7) */}
                  <g transform="translate(170, 60)" className="cursor-pointer" onClick={() => setSelectedSldSymbol('breaker')}>
                    <rect x="-12" y="-12" width="24" height="24" fill="#161b22" stroke="#3fb950" strokeWidth="2" rx="3" />
                    <line x1="-8" y1="8" x2="8" y2="-8" stroke="#3fb950" strokeWidth="2" />
                    <text x="0" y="-16" textAnchor="middle" fill="#3fb950" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      Q1 BREAKER
                    </text>
                  </g>

                  {/* 4. IEC Isolation Transformer T1 Symbol (IEC 60617-6) */}
                  <g transform="translate(235, 60)" className="cursor-pointer" onClick={() => setSelectedSldSymbol('transformer')}>
                    <circle cx="-8" cy="0" r="13" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
                    <circle cx="8" cy="0" r="13" fill="#161b22" stroke="#3fb950" strokeWidth="2" />
                    <text x="0" y="-18" textAnchor="middle" fill="#3fb950" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      T1 Dyn11
                    </text>
                  </g>

                  {/* 5. IEC Power Converter Symbol (IEC 60617-6/7 - Topic Responsive) */}
                  <g transform="translate(320, 60)" className="cursor-pointer" onClick={() => setSelectedSldSymbol('converter')}>
                    <rect x="-30" y="-28" width="60" height="56" fill="#161b22" stroke="#d2a8ff" strokeWidth="2.5" rx="5" />
                    <line x1="-30" y1="28" x2="30" y2="-28" stroke="#d2a8ff" strokeWidth="1.5" />
                    {/* Topic-specific IEC Symbol Overlay inside Converter Block */}
                    {activeTopic === 'diode' ? (
                      <g transform="translate(-2, -2)">
                        <polygon points="-8,-8 -8,8 8,0" fill="#3fb950" stroke="#3fb950" strokeWidth="1.5" />
                        <line x1="8" y1="-8" x2="8" y2="8" stroke="#3fb950" strokeWidth="2" />
                      </g>
                    ) : activeTopic === 'scr' || activeTopic === 'controlled' ? (
                      <g transform="translate(-2, -2)">
                        <polygon points="-8,-8 -8,8 8,0" fill="#3fb950" stroke="#3fb950" strokeWidth="1.5" />
                        <line x1="8" y1="-8" x2="8" y2="8" stroke="#3fb950" strokeWidth="2" />
                        <line x1="0" y1="0" x2="6" y2="-10" stroke="#e3b341" strokeWidth="1.5" />
                      </g>
                    ) : activeTopic === 'transistor' ? (
                      <g transform="translate(-2, -2)">
                        <line x1="-6" y1="-8" x2="-6" y2="8" stroke="#e3b341" strokeWidth="2" />
                        <line x1="-2" y1="-8" x2="6" y2="-8" stroke="#e3b341" strokeWidth="1.5" />
                        <line x1="-2" y1="8" x2="6" y2="8" stroke="#e3b341" strokeWidth="1.5" />
                        <line x1="-2" y1="0" x2="6" y2="0" stroke="#e3b341" strokeWidth="1.5" />
                      </g>
                    ) : (
                      <g transform="translate(-2, -2)">
                        <path d="M -8 -4 Q -4 -8 0 -4 T 8 -4" fill="none" stroke="#58a6ff" strokeWidth="1.5" />
                        <line x1="-8" y1="4" x2="8" y2="4" stroke="#3fb950" strokeWidth="1.5" />
                      </g>
                    )}
                    <text x="0" y="42" textAnchor="middle" fill="#d2a8ff" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      {activeTopic === 'diode' ? 'IEC DIODE' : activeTopic === 'scr' || activeTopic === 'controlled' ? 'IEC THYRISTOR' : `IEC ${transistorType.toUpperCase()}`}
                    </text>
                  </g>

                  {/* 6. IEC Filter Inductor L1 (IEC 60617-4) */}
                  <g transform="translate(395, 60)" className="cursor-pointer" onClick={() => setSelectedSldSymbol('filter')}>
                    <path d="M -15 0 Q -10 -10 -5 0 Q 0 -10 5 0 Q 10 -10 15 0" fill="none" stroke="#39c5cf" strokeWidth="2.5" />
                    <text x="0" y="-14" textAnchor="middle" fill="#39c5cf" fontSize="9" fontFamily="monospace" fontWeight="bold">L1 1.5mH</text>
                  </g>

                  {/* 7. IEC Load / Battery Symbol (IEC 60617-3) */}
                  <g transform="translate(455, 60)" className="cursor-pointer" onClick={() => setSelectedSldSymbol('load')}>
                    <rect x="-14" y="-18" width="28" height="36" fill="#161b22" stroke="#e3b341" strokeWidth="2" rx="3" />
                    <text x="0" y="4" textAnchor="middle" fill="#e3b341" fontSize="9" fontFamily="monospace" fontWeight="bold">LOAD</text>
                    <text x="0" y="30" textAnchor="middle" fill="#e3b341" fontSize="8" fontFamily="monospace">
                      {activeTopic === 'controlled' && ctrlLoadType === 'rle' ? `E ${batteryEbat}V` : 'R_load'}
                    </text>
                  </g>

                  {/* 8. Distinct Reference Symbols: Circuit Common (0V), Protective Earth (PE), Chassis & Title Block */}
                  <g transform="translate(455, 105)">
                    <line x1="0" y1="0" x2="0" y2="12" stroke="#8b949e" strokeWidth="2" />
                    <line x1="-10" y1="12" x2="10" y2="12" stroke="#8b949e" strokeWidth="2" />
                    <line x1="-6" y1="16" x2="6" y2="16" stroke="#8b949e" strokeWidth="1.5" />
                    <text x="0" y="27" textAnchor="middle" fill="#8b949e" fontSize="7.5" fontFamily="monospace">0V / GND</text>
                  </g>
                  {/* Protective Earth (PE in circle - IEC 60617) */}
                  <g transform="translate(385, 118)">
                    <circle cx="0" cy="4" r="11" fill="none" stroke="#10b981" strokeWidth="1.2" />
                    <line x1="0" y1="-4" x2="0" y2="3" stroke="#10b981" strokeWidth="1.5" />
                    <line x1="-6" y1="3" x2="6" y2="3" stroke="#10b981" strokeWidth="1.5" />
                    <line x1="-4" y1="6" x2="4" y2="6" stroke="#10b981" strokeWidth="1.2" />
                    <line x1="-2" y1="9" x2="2" y2="9" stroke="#10b981" strokeWidth="1" />
                    <text x="0" y="24" textAnchor="middle" fill="#10b981" fontSize="7" fontFamily="monospace">PE</text>
                  </g>
                  {/* IEC 60617 Title Block */}
                  <g transform="translate(15, 250)">
                    <rect x="0" y="0" width="470" height="22" fill="#0a0e14" stroke="#30363d" strokeWidth="1" rx="3" />
                    <text x="8" y="14" fill="#94a3b8" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                      DWG: PE-LAB-{activeTopic?.toUpperCase()} | STD: IEC 60617 / IEEE 315 | REV: 4.0 | DATE: 2026-12-02
                    </text>
                  </g>

                  {/* INTERACTIVE IEC STANDARDS INSPECTOR OVERLAY PANEL */}
                  <g transform="translate(20, 140)">
                    <rect x="0" y="0" width="460" height="155" fill="#0d1117" stroke="#58a6ff" strokeWidth="1.5" rx="8" />
                    <text x="15" y="24" fill="#58a6ff" fontSize="11" fontFamily="monospace" fontWeight="bold">
                      IEC 60617 / IEEE 315 STANDARDS & SCHEMATIC INSPECTOR
                    </text>
                    <line x1="15" y1="32" x2="445" y2="32" stroke="#21262d" strokeWidth="1" />

                    {selectedSldSymbol === 'fuse' ? (
                      <g>
                        <text x="15" y="52" fill="#e3b341" fontSize="10" fontFamily="monospace" fontWeight="bold">COMPONENT: High-Speed Semiconductor Protection Fuse (F1)</text>
                        <text x="15" y="68" fill="#c9d1d9" fontSize="9" fontFamily="monospace">Standard: IEC 60269-4 / IEEE 315 Section 4.2</text>
                        <text x="15" y="84" fill="#c9d1d9" fontSize="9" fontFamily="monospace">Rating: 100A RMS, 1000V AC/DC, Melting I²t = 500 A²s</text>
                        <text x="15" y="100" fill="#3fb950" fontSize="9" fontFamily="monospace">Function: Ultra-fast clearance of short-circuit faults before semiconductor melting.</text>
                        <text x="15" y="125" fill="#f85149" fontSize="9" fontFamily="monospace" fontWeight="bold">Status: {fuseBlown ? '⚠️ TRIPPED (Open Circuit) - Click symbol to reset' : '✔ Normal Conduction (Click symbol to trip)'}</text>
                      </g>
                    ) : selectedSldSymbol === 'breaker' ? (
                      <g>
                        <text x="15" y="52" fill="#3fb950" fontSize="10" fontFamily="monospace" fontWeight="bold">COMPONENT: Air Circuit Breaker / Disconnector (Q1)</text>
                        <text x="15" y="68" fill="#c9d1d9" fontSize="9" fontFamily="monospace">Standard: IEC 60947-2 / IEEE C37.13</text>
                        <text x="15" y="84" fill="#c9d1d9" fontSize="9" fontFamily="monospace">Rating: 630A frame, Icu = 50kA short-circuit breaking capacity</text>
                        <text x="15" y="100" fill="#3fb950" fontSize="9" fontFamily="monospace">Function: Primary isolation switch for safe maintenance and overcurrent protection.</text>
                        <text x="15" y="125" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">Status: CLOSED (Full busbar power continuity intact)</text>
                      </g>
                    ) : selectedSldSymbol === 'transformer' ? (
                      <g>
                        <text x="15" y="52" fill="#3fb950" fontSize="10" fontFamily="monospace" fontWeight="bold">COMPONENT: Isolation Transformer (T1)</text>
                        <text x="15" y="68" fill="#c9d1d9" fontSize="9" fontFamily="monospace">Standard: IEC 60076 / Vector Group Dyn11</text>
                        <text x="15" y="84" fill="#c9d1d9" fontSize="9" fontFamily="monospace">Ratio: 415V Delta / 415V Wye + Neutral, Leakage L_c = {commutationLc} mH</text>
                        <text x="15" y="100" fill="#3fb950" fontSize="9" fontFamily="monospace">Function: Galvanic isolation &amp; suppression of grid common-mode harmonics.</text>
                        <text x="15" y="125" fill="#e3b341" fontSize="9" fontFamily="monospace" fontWeight="bold">Commutation Overlap μ: {Math.max(0, Math.acos(Math.max(-1, Math.min(1, Math.cos((firingAngle * Math.PI) / 180) - (2 * 2 * Math.PI * 50 * (commutationLc / 1000) * ctrlLoadCurrent) / (415 * Math.SQRT2)))) * (180 / Math.PI) - firingAngle).toFixed(1)}°</text>
                      </g>
                    ) : selectedSldSymbol === 'converter' ? (
                      <g>
                        <text x="15" y="52" fill="#d2a8ff" fontSize="10" fontFamily="monospace" fontWeight="bold">COMPONENT: Power Semiconductor Converter Bridge</text>
                        <text x="15" y="68" fill="#c9d1d9" fontSize="9" fontFamily="monospace">Standard: IEC 60747-6 (Thyristors) / IEC 60747-8 (MOSFETs/IGBTs)</text>
                        <text x="15" y="84" fill="#c9d1d9" fontSize="9" fontFamily="monospace">Active Topology: {activeTopic === 'diode' ? 'Uncontrolled Diode' : activeTopic === 'scr' || activeTopic === 'controlled' ? 'Controlled SCR Thyristor' : transistorType.toUpperCase()}</text>
                        <text x="15" y="100" fill="#3fb950" fontSize="9" fontFamily="monospace">Efficiency: 98.4% | Thermal Resistance R_th(j-a) = {heatsinkRth} °C/W</text>
                        <text x="15" y="125" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">Operating Junction Temp T_j = {(ambientTemp + 3.2 * heatsinkRth).toFixed(1)} °C</text>
                      </g>
                    ) : (
                      <g>
                        <text x="15" y="52" fill="#58a6ff" fontSize="10" fontFamily="monospace" fontWeight="bold">IEC 60617 / IEEE 315 STANDARDIZED SLD OVERVIEW</text>
                        <text x="15" y="68" fill="#c9d1d9" fontSize="9" fontFamily="monospace">Click any symbol above (Grid, Fuse, Breaker, Transformer, Converter, Filter, Load)</text>
                        <text x="15" y="84" fill="#c9d1d9" fontSize="9" fontFamily="monospace">to inspect compliance standards, rating equations, and live parameters.</text>
                        <text x="15" y="105" fill="#e3b341" fontSize="9" fontFamily="monospace">System Frequency: 50.0 Hz | Power Factor: {(0.955 * Math.cos((firingAngle * Math.PI) / 180)).toFixed(3)}</text>
                        <text x="15" y="125" fill="#3fb950" fontSize="9" fontFamily="monospace" fontWeight="bold">✔ Complete Power Continuity Verified: No broken wiring connections</text>
                      </g>
                    )}
                  </g>
                </g>
              ) : (
                /* EXISTING SCHEMATIC VIEW */
                <g>
                  {activeTopic === 'diode' && (() => {
                    const simTheta = (time * 4) % (2 * Math.PI);
                    const instantV = Math.sin(simTheta) * (diodeAcVac * Math.SQRT2) + diodeBias;
                    const vfThreshold = diodeType === 'schottky' ? 0.35 : 0.7;
                    const isForwardNow = (instantV > vfThreshold && diodeFault !== 'open') || diodeFault === 'short';
                    const isPosSource = Math.sin(simTheta) >= 0;
                    const diodePart = diodeType === 'schottky' ? 'MBR20100 (Schottky)' : diodeType === 'fast' ? 'UF4007 (Fast)' : '1N4007 (Std Si)';
                    const wireColor = diodeFault === 'short' ? '#f85149' : isForwardNow ? '#3fb950' : '#484f58';
                    return (
                <g>
                  {/* Voltage Source Left (V1: AC Source + DC Bias + Live Polarity) */}
                  <g transform="translate(60, 160)">
                    <circle cx="0" cy="0" r="26" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
                    <path d="M -12 0 Q -6 -12 0 0 T 12 0" fill="none" stroke="#58a6ff" strokeWidth="2" />
                    <text x="-34" y="-16" textAnchor="middle" fill={isPosSource ? '#3fb950' : '#f59e0b'} fontSize="11" fontFamily="monospace" fontWeight="bold">
                      {isPosSource ? '+' : '−'}
                    </text>
                    <text x="-34" y="22" textAnchor="middle" fill={isPosSource ? '#f59e0b' : '#3fb950'} fontSize="11" fontFamily="monospace" fontWeight="bold">
                      {isPosSource ? '−' : '+'}
                    </text>
                    <text x="-34" y="4" textAnchor="middle" fill="#8b949e" fontSize="9" fontFamily="monospace" fontWeight="bold">V1</text>
                    <text x="0" y="38" textAnchor="middle" fill="#58a6ff" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                      {diodeAcVac}V AC 50Hz
                    </text>
                    <text x="0" y="50" textAnchor="middle" fill="#e3b341" fontSize="9.5" fontFamily="monospace">
                      Bias: {diodeBias > 0 ? `+${diodeBias.toFixed(1)}` : diodeBias.toFixed(1)}V
                    </text>
                  </g>

                  {/* Top Wire */}
                  <path d="M 60 134 L 60 80 L 234 80" fill="none" stroke={diodeFault === 'open' ? '#484f58' : isPosSource ? '#58a6ff' : '#f59e0b'} strokeWidth="3" />

                  {/* IEC 60617 Diode Symbol D1 (Center) */}
                  <g transform="translate(250, 80)">
                    <polygon
                      points="-16,-16 -16,16 16,0"
                      fill={diodeFault === 'short' ? '#da3633' : diodeFault === 'open' ? '#21262d' : isForwardNow ? '#238636' : '#161b22'}
                      stroke={diodeFault === 'short' ? '#f85149' : diodeFault === 'open' ? '#da3633' : isForwardNow ? '#3fb950' : '#f59e0b'}
                      strokeWidth="2.5"
                      filter={isForwardNow && diodeFault !== 'open' ? 'url(#glow-green)' : undefined}
                    />
                    {diodeType === 'schottky' ? (
                      <path
                        d="M 11 -16 L 16 -16 L 16 16 L 21 16 M 11 -16 L 11 -12 M 21 16 L 21 12"
                        fill="none"
                        stroke={diodeFault === 'short' ? '#f85149' : isForwardNow ? '#3fb950' : '#f59e0b'}
                        strokeWidth="2.5"
                      />
                    ) : (
                      <line x1="16" y1="-16" x2="16" y2="16" stroke={diodeFault === 'short' ? '#f85149' : isForwardNow ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                    )}
                    <text x="-22" y="-6" textAnchor="end" fill="#8b949e" fontSize="9" fontFamily="monospace" fontWeight="bold">A</text>
                    <text x="24" y="-6" textAnchor="start" fill="#8b949e" fontSize="9" fontFamily="monospace" fontWeight="bold">K</text>
                    <text x="0" y="-23" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                      D1: {diodePart}
                    </text>
                    {diodeFault !== 'none' && (
                      <text x="0" y="28" textAnchor="middle" fill="#f85149" fontSize="10" fontFamily="monospace" fontWeight="bold">
                        [{diodeFault.toUpperCase()}]
                      </text>
                    )}
                  </g>

                  {/* Wire from Cathode to Load Resistor (seamless connection to y=135) */}
                  <path d="M 266 80 L 440 80 L 440 135" fill="none" stroke={wireColor} strokeWidth="3" />

                  {/* IEC 60617 Resistor Load R1 Right */}
                  <g transform="translate(440, 160)">
                    <rect x="-12" y="-25" width="24" height="50" fill="#161b22" stroke={isForwardNow ? '#3fb950' : '#e3b341'} strokeWidth="2" />
                    <text x="-18" y="-12" textAnchor="end" fill="#8b949e" fontSize="9" fontFamily="monospace" fontWeight="bold">R1</text>
                    <text x="20" y="5" fill="#e3b341" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                      {diodeLoad}Ω
                    </text>
                  </g>

                  {/* Bottom Return Wire and GND (seamless connection from y=185) */}
                  <path d="M 440 185 L 440 240 L 250 240 M 250 240 L 60 240 L 60 186" fill="none" stroke={wireColor} strokeWidth="3" />
                  <g transform="translate(250, 240)">
                    <line x1="0" y1="0" x2="0" y2="15" stroke="#484f58" strokeWidth="3" />
                    <line x1="-15" y1="15" x2="15" y2="15" stroke="#58a6ff" strokeWidth="3" />
                    <line x1="-10" y1="20" x2="10" y2="20" stroke="#58a6ff" strokeWidth="2" />
                    <line x1="-5" y1="25" x2="5" y2="25" stroke="#58a6ff" strokeWidth="1" />
                    <text x="0" y="38" textAnchor="middle" fill="#8b949e" fontSize="9" fontFamily="monospace">GND</text>
                  </g>

                  {/* PN Junction Semiconductor Layer Representation in Center Bottom */}
                  {(() => {
                    const simTheta = (time * 4) % (2 * Math.PI);
                    const instantV = Math.sin(simTheta) * (diodeAcVac * Math.SQRT2) + diodeBias;
                    const isForward = instantV > 0.7 && diodeFault !== 'open';
                    const depWidth = diodeFault === 'short' ? 2 : isForward ? 4 : Math.min(45, 18 + Math.abs(instantV) * 4);

                    return (
                      <g transform="translate(180, 155)">
                        {/* P-Type Region */}
                        <rect x="0" y="0" width="70" height="42" fill="#1f6beb" opacity="0.4" stroke="#58a6ff" strokeWidth="1" rx="4" />
                        <text x="35" y="25" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">P-Type</text>

                        {/* Depletion Region Layer */}
                        <rect
                          x="70"
                          y="0"
                          width={depWidth}
                          height="42"
                          fill={diodeFault === 'short' ? '#f85149' : diodeFault === 'leaky' ? '#d29922' : '#e3b341'}
                          opacity={diodeFault === 'short' ? 0.9 : 0.6}
                          stroke="#e3b341"
                        />

                        {/* N-Type Region */}
                        <rect
                          x={70 + depWidth}
                          y="0"
                          width="70"
                          height="42"
                          fill="#8957e5"
                          opacity="0.4"
                          stroke="#d2a8ff"
                          strokeWidth="1"
                          rx="4"
                        />
                        <text
                          x={70 + depWidth + 35}
                          y="25"
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="11"
                          fontWeight="bold"
                        >
                          N-Type
                        </text>

                        <text x="70" y="-6" textAnchor="middle" fill="#e3b341" fontSize="10" fontFamily="monospace" fontWeight="bold">
                          Depletion Width: {depWidth.toFixed(0)}nm ({isForward ? 'FORWARD - THIN' : 'REVERSE - THICK'})
                        </text>

                        {diodeFault === 'short' && (
                          <text x="70" y="55" textAnchor="middle" fill="#f85149" fontSize="10" fontFamily="monospace" fontWeight="bold">
                            ⚠️ FUSE BLOWN / DIODE SHORT
                          </text>
                        )}
                      </g>
                    );
                  })()}

                  {/* Animated Current Dots with Vector Mode Support (Conventional vs Electron Journey) */}
                  {diodeFault !== 'open' && (() => {
                    const simTheta = (time * 4) % (2 * Math.PI);
                    const instantV = Math.sin(simTheta) * (diodeAcVac * Math.SQRT2) + diodeBias;
                    const isForwardBiased = (instantV > 0.6) || diodeFault === 'short';
                    // Closed-loop piecewise linear path: Source -> Top Wire -> Diode -> Load -> Return Wire -> Source
                    const diodeLoopSegments = [
                      { x1: 60, y1: 134, x2: 60, y2: 80 },
                      { x1: 60, y1: 80, x2: 250, y2: 80 },
                      { x1: 250, y1: 80, x2: 440, y2: 80 },
                      { x1: 440, y1: 80, x2: 440, y2: 135 },
                      { x1: 440, y1: 135, x2: 440, y2: 185 }, // Traverse through load resistor
                      { x1: 440, y1: 185, x2: 440, y2: 240 },
                      { x1: 440, y1: 240, x2: 60, y2: 240 },
                      { x1: 60, y1: 240, x2: 60, y2: 186 },
                    ];

                    const segments = currentVectorMode === 'electron'
                      ? [...diodeLoopSegments].reverse().map(s => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                      : diodeLoopSegments;

                    let totalLength = 0;
                    const segLengths = segments.map((s) => {
                      const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                      totalLength += len;
                      return len;
                    });

                    const count = 9;
                    const color = currentVectorMode === 'electron' ? '#38bdf8' : '#3fb950';
                    const speedMultiplier = isForwardBiased ? 1.2 : 0;
                    const particleOpacity = isForwardBiased ? 0.95 : 0.28;

                    return (
                      <g opacity={particleOpacity} className="transition-opacity duration-300">
                        {Array.from({ length: count }).map((_, i) => {
                          const pNorm = ((time * speedMultiplier + i / count) % 1 + 1) % 1;
                          let targetDist = pNorm * totalLength;
                          let curX = segments[0].x1;
                          let curY = segments[0].y1;

                          for (let j = 0; j < segments.length; j++) {
                            const segLen = segLengths[j];
                            if (targetDist <= segLen) {
                              const frac = segLen > 0 ? targetDist / segLen : 0;
                              curX = segments[j].x1 + frac * (segments[j].x2 - segments[j].x1);
                              curY = segments[j].y1 + frac * (segments[j].y2 - segments[j].y1);
                              break;
                            }
                            targetDist -= segLen;
                          }

                          return (
                            <g key={i} transform={`translate(${curX}, ${curY})`}>
                              <circle cx="0" cy="0" r="3.5" fill={color} filter={isForwardBiased ? 'url(#glow-green)' : undefined} />
                              {currentVectorMode === 'electron' && (
                                <text x="0" y="2.5" textAnchor="middle" fill="#040812" fontSize="5" fontWeight="black">
                                  e⁻
                                </text>
                              )}
                            </g>
                          );
                        })}
                      </g>
                    );
                  })()}
                </g>
                  );
                  })()}

              {activeTopic === 'rectifiers' && (
                <g>
                  <text x="250" y="22" textAnchor="middle" fill="#58a6ff" fontSize="13" fontFamily="monospace" fontWeight="bold">
                    {rectifierType === 'half'
                      ? '1-PHASE HALF-WAVE RECTIFIER (1 LIVE DIODE)'
                      : rectifierType === 'center_tap'
                      ? '1-PHASE CENTER-TAPPED RECTIFIER (2 LIVE DIODES)'
                      : rectifierType === 'full_bridge'
                      ? '1-PHASE GRAETZ BRIDGE RECTIFIER (4 LIVE DIODES)'
                      : '3-PHASE 6-PULSE DIODE BRIDGE (6 LIVE DIODES)'}
                  </text>

                  {/* SCHEMATIC BY TOPOLOGY WITH PHYSICAL DIODES & COMPLETE CLOSED LOOP WIRING */}
                  {(() => {
                    const radTime = (time * 3) % (Math.PI * 2);
                    const degTime = Math.round((radTime * 180) / Math.PI);
                    const isPosHalf = Math.sin(radTime) >= 0;

                    if (rectifierType === 'half') {
                      const isD1On = isPosHalf;
                      return (
                        <g>
                          {/* AC Vin Source */}
                          <g transform="translate(50, 140)">
                            <circle cx="0" cy="0" r="20" fill="#161b22" stroke="#ef4444" strokeWidth="2.5" />
                            <path d="M -8 0 Q -4 -7 0 0 T 8 0" fill="none" stroke="#ef4444" strokeWidth="2.5" />
                            <text x="-32" y="4" fill="#ef4444" fontSize="13" fontFamily="monospace" fontWeight="bold">Vin</text>
                            <text x="0" y="34" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace">{rectifierVac}V AC</text>
                            <text x="0" y="-26" textAnchor="middle" fill="#3fb950" fontSize="10" fontFamily="monospace">θ={degTime}°</text>
                          </g>

                          {/* Top Wire from Vin to Anode of D1 */}
                          <path
                            d="M 50 120 L 50 75 L 180 75"
                            stroke={isD1On ? '#3fb950' : '#ef4444'}
                            strokeWidth="2.5"
                            fill="none"
                          />

                          {/* Live Diode D1 */}
                          <g transform="translate(200, 75)">
                            <polygon
                              points="-11,-13 -11,13 11,0"
                              fill={isD1On ? '#238636' : '#161b22'}
                              stroke={isD1On ? '#3fb950' : '#f59e0b'}
                              strokeWidth="2.5"
                            />
                            <line x1="11" y1="-13" x2="11" y2="13" stroke={isD1On ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                            <text x="0" y="-20" textAnchor="middle" fill={isD1On ? '#3fb950' : '#f59e0b'} fontSize="12" fontFamily="monospace" fontWeight="bold">
                              D1: {isD1On ? 'ON (VF=0.7V)' : 'OFF (VR=-Vm)'}
                            </text>
                          </g>

                          {/* Wire from Cathode of D1 to Vout / Load (360, 75) */}
                          <path d="M 211 75 L 360 75" stroke={isD1On ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                          <text x="305" y="65" fill="#3fb950" fontSize="12" fontFamily="monospace" fontWeight="bold">Vout</text>

                          {/* Bottom DC- Return Wire from Load (360, 205) back to Vin (50, 160) */}
                          <path d="M 360 205 L 50 205 L 50 160" stroke={isD1On ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />

                          {/* Junction Node Dots */}
                          <circle cx="50" cy="75" r="4" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                          <circle cx="50" cy="205" r="4" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />

                          {/* Animated Complete Closed Loop Electron Flow */}
                          {(() => {
                            const halfLoop = [
                              { x1: 50, y1: 140, x2: 50, y2: 75 },
                              { x1: 50, y1: 75, x2: 180, y2: 75 },
                              { x1: 180, y1: 75, x2: 211, y2: 75 },
                              { x1: 211, y1: 75, x2: 440, y2: 75 },
                              { x1: 440, y1: 75, x2: 440, y2: 205 },
                              { x1: 440, y1: 205, x2: 50, y2: 205 },
                              { x1: 50, y1: 205, x2: 50, y2: 140 },
                            ];

                            const segments = currentVectorMode === 'electron'
                              ? [...halfLoop].reverse().map((s) => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                              : halfLoop;

                            let totalLength = 0;
                            const segLengths = segments.map((s) => {
                              const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                              totalLength += len;
                              return len;
                            });

                            const count = 8;
                            const color = currentVectorMode === 'electron' ? '#38bdf8' : '#3fb950';
                            const speed = isD1On ? 1.2 : 0;
                            const opacity = isD1On ? 0.95 : 0.28;

                            return (
                              <g opacity={opacity} className="transition-opacity duration-300">
                                {Array.from({ length: count }).map((_, i) => {
                                  const pNorm = ((time * speed + i / count) % 1 + 1) % 1;
                                  let targetDist = pNorm * totalLength;
                                  let curX = segments[0].x1;
                                  let curY = segments[0].y1;

                                  for (let j = 0; j < segments.length; j++) {
                                    const segLen = segLengths[j];
                                    if (targetDist <= segLen) {
                                      const frac = segLen > 0 ? targetDist / segLen : 0;
                                      curX = segments[j].x1 + frac * (segments[j].x2 - segments[j].x1);
                                      curY = segments[j].y1 + frac * (segments[j].y2 - segments[j].y1);
                                      break;
                                    }
                                    targetDist -= segLen;
                                  }

                                  return (
                                    <g key={i} transform={`translate(${curX}, ${curY})`}>
                                      <circle cx="0" cy="0" r="3.5" fill={color} filter={isD1On ? 'url(#glow-green)' : undefined} />
                                      {currentVectorMode === 'electron' && (
                                        <text x="0" y="2.5" textAnchor="middle" fill="#040812" fontSize="5" fontWeight="black">
                                          e⁻
                                        </text>
                                      )}
                                    </g>
                                  );
                                })}
                              </g>
                            );
                          })()}
                        </g>
                      );
                    }

                    if (rectifierType === 'center_tap') {
                      const d1On = isPosHalf;
                      const d2On = !isPosHalf;

                      return (
                        <g>
                          {/* AC Vin Primary Source */}
                          <g transform="translate(35, 140)">
                            <circle cx="0" cy="0" r="18" fill="#161b22" stroke="#ef4444" strokeWidth="2.5" />
                            <path d="M -7 0 Q -3.5 -6 0 0 T 7 0" fill="none" stroke="#ef4444" strokeWidth="2.5" />
                            <text x="-28" y="4" fill="#ef4444" fontSize="12" fontFamily="monospace" fontWeight="bold">Vin</text>
                            <text x="0" y="32" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace">{rectifierVac}V AC</text>
                          </g>

                          {/* Primary Winding Coils (Inductor loops from Y=85 to Y=195) */}
                          <path
                            d="M 35 122 L 35 85 Q 52 85 52 98 Q 52 111 35 111 Q 52 111 52 124 Q 52 137 35 137 Q 52 137 52 150 Q 52 163 35 163 Q 52 163 52 176 Q 52 189 35 189 L 35 158"
                            fill="none"
                            stroke="#ef4444"
                            strokeWidth="2.5"
                          />

                          {/* Parallel Iron Core Lines + IEC 60617 Polarity Dots (T1) */}
                          <text x="70" y="54" textAnchor="middle" fill="#8b949e" fontSize="8.5" fontFamily="monospace" fontWeight="bold">T1</text>
                          <circle cx="44" cy="90" r="2.2" fill="#ef4444" />
                          <circle cx="98" cy="81" r="2.2" fill="#58a6ff" />
                          <circle cx="98" cy="146" r="2.2" fill="#58a6ff" />
                          <line x1="68" y1="75" x2="68" y2="205" stroke="#8b949e" strokeWidth="2" />
                          <line x1="73" y1="75" x2="73" y2="205" stroke="#8b949e" strokeWidth="2" />

                          {/* Secondary Winding Coils (Top: 75 to 140, Bottom: 140 to 205) */}
                          {/* Top Secondary Coil */}
                          <path
                            d="M 105 75 Q 88 75 88 88 Q 88 101 105 101 Q 88 101 88 114 Q 88 127 105 127 Q 88 127 88 140 L 105 140"
                            fill="none"
                            stroke={d1On ? '#3fb950' : '#58a6ff'}
                            strokeWidth="2.5"
                          />
                          {/* Bottom Secondary Coil */}
                          <path
                            d="M 105 140 Q 88 140 88 153 Q 88 166 105 166 Q 88 166 88 179 Q 88 192 105 192 Q 88 192 88 205 L 105 205"
                            fill="none"
                            stroke={d2On ? '#3fb950' : '#58a6ff'}
                            strokeWidth="2.5"
                          />
                          <text x="70" y="65" fill="#58a6ff" fontSize="10" fontFamily="monospace">vs1</text>
                          <text x="70" y="220" fill="#58a6ff" fontSize="10" fontFamily="monospace">vs2</text>

                          {/* Center Tap Wire from (105, 140) -> RIGHT to (135, 140) -> DOWN to (135, 205) -> Load Return (360, 205) */}
                          <path d="M 105 140 L 135 140 L 135 235 L 330 235 L 330 205 L 360 205" stroke="#3fb950" strokeWidth="2.5" fill="none" />
                          <text x="140" y="132" fill="#3fb950" fontSize="10" fontFamily="monospace" fontWeight="bold">CT (GND Return)</text>

                          {/* Wires from Secondary Terminals to Diodes D1 & D2 */}
                          <path d="M 105 75 L 170 75" stroke={d1On ? '#3fb950' : '#58a6ff'} strokeWidth="2.5" fill="none" />
                          <path d="M 105 205 L 170 205" stroke={d2On ? '#3fb950' : '#58a6ff'} strokeWidth="2.5" fill="none" />

                          {/* Diode D1 (Top) */}
                          <g transform="translate(185, 75)">
                            <polygon points="-11,-13 -11,13 11,0" fill={d1On ? '#238636' : '#161b22'} stroke={d1On ? '#3fb950' : '#f59e0b'} strokeWidth="2.5" />
                            <line x1="11" y1="-13" x2="11" y2="13" stroke={d1On ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                            <text x="0" y="-18" textAnchor="middle" fill={d1On ? '#3fb950' : '#f59e0b'} fontSize="11" fontFamily="monospace" fontWeight="bold">
                              D1: {d1On ? 'ON (VF=0.7V)' : 'OFF'}
                            </text>
                          </g>

                          {/* Diode D2 (Bottom) */}
                          <g transform="translate(185, 205)">
                            <polygon points="-11,-13 -11,13 11,0" fill={d2On ? '#238636' : '#161b22'} stroke={d2On ? '#3fb950' : '#f59e0b'} strokeWidth="2.5" />
                            <line x1="11" y1="-13" x2="11" y2="13" stroke={d2On ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                            <text x="0" y="26" textAnchor="middle" fill={d2On ? '#3fb950' : '#f59e0b'} fontSize="11" fontFamily="monospace" fontWeight="bold">
                              D2: {d2On ? 'ON (VF=0.7V)' : 'OFF'}
                            </text>
                          </g>

                          {/* Common Cathode Junction Connection */}
                          {/* D1 Cathode (196, 75) -> RIGHT to (270, 75) */}
                          <path d="M 196 75 L 270 75" stroke={d1On ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                          {/* D2 Cathode (196, 205) -> RIGHT to (270, 205) -> UP to (270, 75) */}
                          <path d="M 196 205 L 270 205 L 270 75" stroke={d2On ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                          
                          {/* Common Cathode to Vout / Load (360, 75) */}
                          <path d="M 270 75 L 360 75" stroke={d1On || d2On ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                          <text x="290" y="65" fill="#3fb950" fontSize="12" fontFamily="monospace" fontWeight="bold">Vout</text>

                          {/* Junction Node Dots */}
                          <circle cx="105" cy="75" r="4" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                          <circle cx="105" cy="205" r="4" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                          <circle cx="105" cy="140" r="4" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                          <circle cx="270" cy="75" r="4.5" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />

                          {/* Animated Complete Closed Loop Current / Electron Flow */}
                          {(() => {
                            const loopD1 = [
                              { x1: 105, y1: 140, x2: 105, y2: 75 },
                              { x1: 105, y1: 75, x2: 185, y2: 75 },
                              { x1: 185, y1: 75, x2: 196, y2: 75 },
                              { x1: 196, y1: 75, x2: 270, y2: 75 },
                              { x1: 270, y1: 75, x2: 440, y2: 75 },
                              { x1: 440, y1: 75, x2: 440, y2: 205 },
                              { x1: 440, y1: 205, x2: 360, y2: 205 },
                              { x1: 360, y1: 205, x2: 330, y2: 205 },
                              { x1: 330, y1: 205, x2: 330, y2: 235 },
                              { x1: 330, y1: 235, x2: 135, y2: 235 },
                              { x1: 135, y1: 235, x2: 135, y2: 140 },
                              { x1: 135, y1: 140, x2: 105, y2: 140 },
                            ];

                            const loopD2 = [
                              { x1: 105, y1: 140, x2: 105, y2: 205 },
                              { x1: 105, y1: 205, x2: 185, y2: 205 },
                              { x1: 185, y1: 205, x2: 196, y2: 205 },
                              { x1: 196, y1: 205, x2: 270, y2: 205 },
                              { x1: 270, y1: 205, x2: 270, y2: 75 },
                              { x1: 270, y1: 75, x2: 440, y2: 75 },
                              { x1: 440, y1: 75, x2: 440, y2: 205 },
                              { x1: 440, y1: 205, x2: 360, y2: 205 },
                              { x1: 360, y1: 205, x2: 330, y2: 205 },
                              { x1: 330, y1: 205, x2: 330, y2: 235 },
                              { x1: 330, y1: 235, x2: 135, y2: 235 },
                              { x1: 135, y1: 235, x2: 135, y2: 140 },
                              { x1: 135, y1: 140, x2: 105, y2: 140 },
                            ];

                            const rawSegs = d1On ? loopD1 : loopD2;
                            const segments = currentVectorMode === 'electron'
                              ? [...rawSegs].reverse().map((s) => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                              : rawSegs;

                            let totalLength = 0;
                            const segLengths = segments.map((s) => {
                              const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                              totalLength += len;
                              return len;
                            });

                            const count = 9;
                            const color = currentVectorMode === 'electron' ? '#38bdf8' : '#3fb950';

                            return (
                              <g>
                                {Array.from({ length: count }).map((_, i) => {
                                  const pNorm = ((time * 1.3 + i / count) % 1 + 1) % 1;
                                  let targetDist = pNorm * totalLength;
                                  let curX = segments[0].x1;
                                  let curY = segments[0].y1;

                                  for (let j = 0; j < segments.length; j++) {
                                    const segLen = segLengths[j];
                                    if (targetDist <= segLen) {
                                      const frac = segLen > 0 ? targetDist / segLen : 0;
                                      curX = segments[j].x1 + frac * (segments[j].x2 - segments[j].x1);
                                      curY = segments[j].y1 + frac * (segments[j].y2 - segments[j].y1);
                                      break;
                                    }
                                    targetDist -= segLen;
                                  }

                                  return (
                                    <g key={i} transform={`translate(${curX}, ${curY})`}>
                                      <circle cx="0" cy="0" r="3.5" fill={color} filter="url(#glow-green)" />
                                      {currentVectorMode === 'electron' && (
                                        <text x="0" y="2.5" textAnchor="middle" fill="#040812" fontSize="5" fontWeight="black">
                                          e⁻
                                        </text>
                                      )}
                                    </g>
                                  );
                                })}
                              </g>
                            );
                          })()}
                        </g>
                      );
                    }

                    if (rectifierType === 'full_bridge') {
                      // Classic 1-Phase Graetz Bridge SLD Diagram (Exact Match to Textbook Schematic)
                      const d1d2On = isPosHalf; // D1 & D2 conduct on positive cycle
                      const d3d4On = !isPosHalf; // D3 & D4 conduct on negative cycle

                      return (
                        <g>
                          {/* Vin AC Source Circle on the Left */}
                          <g transform="translate(50, 120)">
                            <circle cx="0" cy="0" r="20" fill="#161b22" stroke="#ef4444" strokeWidth="2.5" />
                            <path d="M -8 0 Q -4 -7 0 0 T 8 0" fill="none" stroke="#ef4444" strokeWidth="2.5" />
                            <text x="-32" y="4" fill="#ef4444" fontSize="13" fontFamily="monospace" fontWeight="bold">Vin</text>
                            <text x="0" y="34" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace">{rectifierVac}V AC</text>
                            <text x="0" y="-26" textAnchor="middle" fill="#3fb950" fontSize="10" fontFamily="monospace">θ={degTime}°</text>
                          </g>

                          {/* Top Wire from Vin to Top Vertex (230, 50) */}
                          <path
                            d="M 50 100 L 50 40 L 230 40 L 230 50"
                            stroke={d1d2On ? '#3fb950' : '#ef4444'}
                            strokeWidth="2.5"
                            fill="none"
                          />
                          {/* Bottom Wire from Vin to Bottom Vertex (230, 200) */}
                          <path
                            d="M 50 140 L 50 200 L 230 200"
                            stroke={d3d4On ? '#3fb950' : '#ef4444'}
                            strokeWidth="2.5"
                            fill="none"
                          />

                          {/* DIAMOND BRIDGE 4 ARMS (WIRES) */}
                          {/* Top-Left Arm: Left Vertex (160,125) to Top Vertex (230,50) */}
                          <path d="M 160 125 L 230 50" stroke={d3d4On ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                          {/* Top-Right Arm: Top Vertex (230,50) to Right Vertex (300,125) */}
                          <path d="M 230 50 L 300 125" stroke={d1d2On ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                          {/* Bottom-Left Arm: Bottom Vertex (230,200) to Left Vertex (160,125) */}
                          <path d="M 230 200 L 160 125" stroke={d1d2On ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                          {/* Bottom-Right Arm: Bottom Vertex (230,200) to Right Vertex (300,125) */}
                          <path d="M 230 200 L 300 125" stroke={d3d4On ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />

                          {/* 4 DIODES PLACED ON THE DIAMOND ARMS (Exact Textbook Orientation) */}
                          {/* D1 (Top-Right Arm): Anode at Top Vertex (230,50), Cathode at Right Vertex (300,125) */}
                          <g transform="translate(265, 87.5) rotate(45)">
                            <polygon points="-9,-11 -9,11 9,0" fill={d1d2On ? '#238636' : '#161b22'} stroke={d1d2On ? '#3fb950' : '#f59e0b'} strokeWidth="2.5" />
                            <line x1="9" y1="-11" x2="9" y2="11" stroke={d1d2On ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                          </g>
                          <text x="280" y="72" fill={d1d2On ? '#3fb950' : '#f59e0b'} fontSize="12" fontFamily="monospace" fontWeight="bold">D1</text>

                          {/* D3 (Top-Left Arm): Anode at Left Vertex (160,125), Cathode at Top Vertex (230,50) */}
                          <g transform="translate(195, 87.5) rotate(-45)">
                            <polygon points="-9,-11 -9,11 9,0" fill={d3d4On ? '#238636' : '#161b22'} stroke={d3d4On ? '#3fb950' : '#f59e0b'} strokeWidth="2.5" />
                            <line x1="9" y1="-11" x2="9" y2="11" stroke={d3d4On ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                          </g>
                          <text x="175" y="72" fill={d3d4On ? '#3fb950' : '#f59e0b'} fontSize="12" fontFamily="monospace" fontWeight="bold">D3</text>

                          {/* D2 (Bottom-Left Arm): Anode at Bottom Vertex (230,200), Cathode at Left Vertex (160,125) */}
                          <g transform="translate(195, 162.5) rotate(225)">
                            <polygon points="-9,-11 -9,11 9,0" fill={d1d2On ? '#238636' : '#161b22'} stroke={d1d2On ? '#3fb950' : '#f59e0b'} strokeWidth="2.5" />
                            <line x1="9" y1="-11" x2="9" y2="11" stroke={d1d2On ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                          </g>
                          <text x="175" y="185" fill={d1d2On ? '#3fb950' : '#f59e0b'} fontSize="12" fontFamily="monospace" fontWeight="bold">D2</text>

                          {/* D4 (Bottom-Right Arm): Anode at Bottom Vertex (230,200), Cathode at Right Vertex (300,125) */}
                          <g transform="translate(265, 162.5) rotate(-45)">
                            <polygon points="-9,-11 -9,11 9,0" fill={d3d4On ? '#238636' : '#161b22'} stroke={d3d4On ? '#3fb950' : '#f59e0b'} strokeWidth="2.5" />
                            <line x1="9" y1="-11" x2="9" y2="11" stroke={d3d4On ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                          </g>
                          <text x="280" y="185" fill={d3d4On ? '#3fb950' : '#f59e0b'} fontSize="12" fontFamily="monospace" fontWeight="bold">D4</text>

                          {/* 4 JUNCTION NODE DOTS (Matching Textbook Schematic) */}
                          <circle cx="230" cy="50" r="4.5" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                          <circle cx="300" cy="125" r="4.5" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                          <circle cx="230" cy="200" r="4.5" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                          <circle cx="160" cy="125" r="4.5" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />

                          {/* OUTPUT CONNECTIONS TO Vout AND LOAD SECTION */}
                          {/* Right Vertex (300, 125) -> Vout Wire -> Load DC+ Bus (360, 75) */}
                          <path d="M 300 125 L 330 125 L 330 75 L 360 75" stroke="#3fb950" strokeWidth="2.5" fill="none" />
                          <text x="305" y="115" fill="#3fb950" fontSize="12" fontFamily="monospace" fontWeight="bold">Vout</text>

                          {/* DC- Return Wire from Load (360, 205) -> LEFT -> UP to Left Vertex (160, 125) */}
                          <path
                            d="M 360 205 L 330 205 L 330 235 L 160 235 L 160 125"
                            stroke="#3fb950"
                            strokeWidth="2.5"
                            fill="none"
                          />

                          {/* ACTIVE CLOSED-LOOP CURRENT FLOW ANIMATION (Rec 1 & 4) */}
                          {(() => {
                            // Path D1+D2: Vin(+) (50, 100 -> 50, 40 -> 230, 40 -> 230, 50) -> D1 (300, 125) -> Load (360, 75 -> 440, 75 -> 440, 205 -> 360, 205) -> Return (160, 235 -> 160, 125) -> D2 (230, 200) -> Vin(-) (50, 200 -> 50, 140)
                            const pathD1D2 = [
                              { x1: 50, y1: 100, x2: 50, y2: 40 },
                              { x1: 50, y1: 40, x2: 230, y2: 40 },
                              { x1: 230, y1: 40, x2: 230, y2: 50 },
                              { x1: 230, y1: 50, x2: 300, y2: 125 },
                              { x1: 300, y1: 125, x2: 330, y2: 125 },
                              { x1: 330, y1: 125, x2: 330, y2: 75 },
                              { x1: 330, y1: 75, x2: 360, y2: 75 },
                              { x1: 360, y1: 75, x2: 440, y2: 75 },
                              { x1: 440, y1: 75, x2: 440, y2: 205 },
                              { x1: 440, y1: 205, x2: 360, y2: 205 },
                              { x1: 360, y1: 205, x2: 330, y2: 205 },
                              { x1: 330, y1: 205, x2: 330, y2: 235 },
                              { x1: 330, y1: 235, x2: 160, y2: 235 },
                              { x1: 160, y1: 235, x2: 160, y2: 125 },
                              { x1: 160, y1: 125, x2: 230, y2: 200 },
                              { x1: 230, y1: 200, x2: 50, y2: 200 },
                              { x1: 50, y1: 200, x2: 50, y2: 140 },
                            ];

                            // Path D3+D4: Vin(-) (50, 140 -> 50, 200 -> 230, 200) -> D4 (300, 125) -> Load -> Return -> D3 (230, 50) -> Vin(+)
                            const pathD3D4 = [
                              { x1: 50, y1: 140, x2: 50, y2: 200 },
                              { x1: 50, y1: 200, x2: 230, y2: 200 },
                              { x1: 230, y1: 200, x2: 300, y2: 125 },
                              { x1: 300, y1: 125, x2: 330, y2: 125 },
                              { x1: 330, y1: 125, x2: 330, y2: 75 },
                              { x1: 330, y1: 75, x2: 360, y2: 75 },
                              { x1: 360, y1: 75, x2: 440, y2: 75 },
                              { x1: 440, y1: 75, x2: 440, y2: 205 },
                              { x1: 440, y1: 205, x2: 360, y2: 205 },
                              { x1: 360, y1: 205, x2: 330, y2: 205 },
                              { x1: 330, y1: 205, x2: 330, y2: 235 },
                              { x1: 330, y1: 235, x2: 160, y2: 235 },
                              { x1: 160, y1: 235, x2: 160, y2: 125 },
                              { x1: 160, y1: 125, x2: 230, y2: 50 },
                              { x1: 230, y1: 50, x2: 230, y2: 40 },
                              { x1: 230, y1: 40, x2: 50, y2: 40 },
                              { x1: 50, y1: 40, x2: 50, y2: 100 },
                            ];

                            const rawSegs = d1d2On ? pathD1D2 : pathD3D4;
                            const segments = currentVectorMode === 'electron'
                              ? [...rawSegs].reverse().map(s => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                              : rawSegs;

                            let totalLength = 0;
                            const segLengths = segments.map((s) => {
                              const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                              totalLength += len;
                              return len;
                            });

                            const count = 9;
                            const color = currentVectorMode === 'electron' ? '#38bdf8' : '#3fb950';

                            return (
                              <g>
                                {Array.from({ length: count }).map((_, i) => {
                                  const pNorm = ((time * 1.3 + i / count) % 1 + 1) % 1;
                                  let targetDist = pNorm * totalLength;
                                  let curX = segments[0].x1;
                                  let curY = segments[0].y1;

                                  for (let j = 0; j < segments.length; j++) {
                                    const segLen = segLengths[j];
                                    if (targetDist <= segLen) {
                                      const frac = segLen > 0 ? targetDist / segLen : 0;
                                      curX = segments[j].x1 + frac * (segments[j].x2 - segments[j].x1);
                                      curY = segments[j].y1 + frac * (segments[j].y2 - segments[j].y1);
                                      break;
                                    }
                                    targetDist -= segLen;
                                  }

                                  return (
                                    <g key={i} transform={`translate(${curX}, ${curY})`}>
                                      <circle cx="0" cy="0" r="3.5" fill={color} filter="url(#glow-green)" />
                                      {currentVectorMode === 'electron' && (
                                        <text x="0" y="2.5" textAnchor="middle" fill="#040812" fontSize="5" fontWeight="black">
                                          e⁻
                                        </text>
                                      )}
                                    </g>
                                  );
                                })}

                                {/* RC Filter Discharging Loop: C(+) (400, 75) -> Load (440, 75 -> 440, 205) -> C(-) (400, 205 -> 400, 75) */}
                                {rectifierLoadType === 'RC' && filterCapacitance > 0 && (() => {
                                  const capDischargeLoop = [
                                    { x1: 400, y1: 75, x2: 440, y2: 75 },
                                    { x1: 440, y1: 75, x2: 440, y2: 205 },
                                    { x1: 440, y1: 205, x2: 400, y2: 205 },
                                    { x1: 400, y1: 205, x2: 400, y2: 75 },
                                  ];

                                  const cSegments = currentVectorMode === 'electron'
                                    ? [...capDischargeLoop].reverse().map(s => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                                    : capDischargeLoop;

                                  let cTotalLength = 0;
                                  const cSegLengths = cSegments.map((s) => {
                                    const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                                    cTotalLength += len;
                                    return len;
                                  });

                                  const cCount = 4;
                                  return (
                                    <g>
                                      {Array.from({ length: cCount }).map((_, k) => {
                                        const pC = ((time * 1.5 + k / cCount) % 1 + 1) % 1;
                                        let targetDist = pC * cTotalLength;
                                        let curX = cSegments[0].x1;
                                        let curY = cSegments[0].y1;

                                        for (let j = 0; j < cSegments.length; j++) {
                                          const segLen = cSegLengths[j];
                                          if (targetDist <= segLen) {
                                            const frac = segLen > 0 ? targetDist / segLen : 0;
                                            curX = cSegments[j].x1 + frac * (cSegments[j].x2 - cSegments[j].x1);
                                            curY = cSegments[j].y1 + frac * (cSegments[j].y2 - cSegments[j].y1);
                                            break;
                                          }
                                          targetDist -= segLen;
                                        }

                                        return (
                                          <g key={k} transform={`translate(${curX}, ${curY})`}>
                                            <circle cx="0" cy="0" r="3" fill={color} filter="url(#glow-green)" />
                                            {currentVectorMode === 'electron' && (
                                              <text x="0" y="2.5" textAnchor="middle" fill="#040812" fontSize="4.5" fontWeight="black">
                                                e⁻
                                              </text>
                                            )}
                                          </g>
                                        );
                                      })}
                                    </g>
                                  );
                                })()}
                              </g>
                            );
                          })()}
                        </g>
                      );
                    }

                    // 3-Phase 6-Pulse Diode Bridge (6 Physical Diodes D1 - D6)
                    const seq3p = Math.floor((degTime / 60) % 6);
                    const pairs3p = [
                      { p: 'D1 + D6 (Vab)', top: 0, bot: 1 }, // Vab
                      { p: 'D1 + D2 (Vac)', top: 0, bot: 2 }, // Vac
                      { p: 'D3 + D2 (Vbc)', top: 1, bot: 2 }, // Vbc
                      { p: 'D3 + D4 (Vba)', top: 1, bot: 0 }, // Vba
                      { p: 'D5 + D4 (Vca)', top: 2, bot: 0 }, // Vca
                      { p: 'D5 + D6 (Vcb)', top: 2, bot: 1 }, // Vcb
                    ];
                    const active3p = pairs3p[seq3p] || pairs3p[0];

                    // Legs X positions: Leg A = 150, Leg B = 220, Leg C = 290
                    const legXs = [150, 220, 290];

                    return (
                      <g>
                        {/* 3-Phase Neutral Line and Ground Symbol (Left Side) */}
                        <path d="M 18 100 L 18 180 M 18 180 L 18 208" stroke="#8b949e" strokeWidth="2" fill="none" />
                        {/* Ground Symbol ⏚ */}
                        <g transform="translate(18, 208)">
                          <line x1="-12" y1="0" x2="12" y2="0" stroke="#8b949e" strokeWidth="2.5" />
                          <line x1="-8" y1="4" x2="8" y2="4" stroke="#8b949e" strokeWidth="2" />
                          <line x1="-4" y1="8" x2="4" y2="8" stroke="#8b949e" strokeWidth="1.5" />
                        </g>

                        {/* Wires connecting Ground Neutral Line to Left of Va, Vb, Vc */}
                        <path d="M 18 100 L 26 100" stroke="#8b949e" strokeWidth="2" fill="none" />
                        <path d="M 18 140 L 26 140" stroke="#8b949e" strokeWidth="2" fill="none" />
                        <path d="M 18 180 L 26 180" stroke="#8b949e" strokeWidth="2" fill="none" />

                        {/* 3 Phase AC Voltage Sources Va, Vb, Vc */}
                        {/* Va Source (Top: Y=100) */}
                        <g transform="translate(38, 100)">
                          <circle cx="0" cy="0" r="12" fill="#161b22" stroke="#f85149" strokeWidth="2" />
                          <path d="M -5 0 Q -2.5 -4 0 0 T 5 0" fill="none" stroke="#f85149" strokeWidth="2" />
                          <text x="0" y="-16" textAnchor="middle" fill="#f85149" fontSize="11" fontFamily="monospace" fontWeight="bold">Va</text>
                        </g>

                        {/* Vb Source (Middle: Y=140) */}
                        <g transform="translate(38, 140)">
                          <circle cx="0" cy="0" r="12" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
                          <path d="M -5 0 Q -2.5 -4 0 0 T 5 0" fill="none" stroke="#58a6ff" strokeWidth="2" />
                          <text x="-20" y="4" fill="#58a6ff" fontSize="11" fontFamily="monospace" fontWeight="bold">Vb</text>
                        </g>

                        {/* Vc Source (Bottom: Y=180) */}
                        <g transform="translate(38, 180)">
                          <circle cx="0" cy="0" r="12" fill="#161b22" stroke="#e3b341" strokeWidth="2" />
                          <path d="M -5 0 Q -2.5 -4 0 0 T 5 0" fill="none" stroke="#e3b341" strokeWidth="2" />
                          <text x="0" y="24" textAnchor="middle" fill="#e3b341" fontSize="11" fontFamily="monospace" fontWeight="bold">Vc</text>
                        </g>

                        {/* Top DC+ Bus Rail (Y=65) -> Load (360, 75 via drop) */}
                        <path d="M 150 65 L 330 65 L 330 75 L 360 75" stroke="#3fb950" strokeWidth="2.5" fill="none" />
                        <text x="305" y="58" fill="#3fb950" fontSize="12" fontFamily="monospace" fontWeight="bold">Vout</text>

                        {/* Bottom DC- Bus Rail (Y=215) -> Load (360, 205 via rise) */}
                        <path d="M 150 215 L 330 215 L 330 205 L 360 205" stroke="#3fb950" strokeWidth="2.5" fill="none" />

                        {/* Straight Horizontal Phase Input Wires from Va, Vb, Vc directly to Leg 1, Leg 2, Leg 3 */}
                        {/* Phase A (f85149): Straight from Va (50, 100) -> Leg 1 (150, 100) */}
                        <path d="M 50 100 L 150 100" stroke="#f85149" strokeWidth="2" fill="none" />
                        {/* Phase B (58a6ff): Straight from Vb (50, 140) -> Leg 2 (220, 140) */}
                        <path d="M 50 140 L 220 140" stroke="#58a6ff" strokeWidth="2" fill="none" />
                        {/* Phase C (e3b341): Straight from Vc (50, 180) -> Leg 3 (290, 180) */}
                        <path d="M 50 180 L 290 180" stroke="#e3b341" strokeWidth="2" fill="none" />

                        {/* 3 Legs with Vertical Diodes */}
                        {[
                          { col: 0, x: 150, midY: 100, topName: 'D1', botName: 'D4', label: 'Leg A' },
                          { col: 1, x: 220, midY: 140, topName: 'D3', botName: 'D6', label: 'Leg B' },
                          { col: 2, x: 290, midY: 180, topName: 'D5', botName: 'D2', label: 'Leg C' },
                        ].map((leg) => {
                          const isTopOn = active3p.top === leg.col;
                          const isBotOn = active3p.bot === leg.col;

                          return (
                            <g key={leg.col}>
                              {/* Leg Vertical Wire from Top Rail (Y=65) to Bottom Rail (Y=215) */}
                              <path d={`M ${leg.x} 65 L ${leg.x} ${leg.midY}`} stroke={isTopOn ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                              <path d={`M ${leg.x} ${leg.midY} L ${leg.x} 215`} stroke={isBotOn ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />

                              {/* Top Diode (Pointing UP: Anode at bottom, Cathode at top) at Y=80 */}
                              <g transform={`translate(${leg.x}, 82)`}>
                                <polygon
                                  points="-9,9 9,9 0,-9"
                                  fill={isTopOn ? '#238636' : '#161b22'}
                                  stroke={isTopOn ? '#3fb950' : '#f59e0b'}
                                  strokeWidth="2.5"
                                />
                                <line x1="-9" y1="-9" x2="9" y2="-9" stroke={isTopOn ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                                <text x="14" y="3" fill={isTopOn ? '#3fb950' : '#f59e0b'} fontSize="11" fontFamily="monospace" fontWeight="bold">
                                  {leg.topName}
                                </text>
                              </g>

                              {/* Bottom Diode (Pointing UP: Anode at bottom, Cathode at top) at Y=198 */}
                              <g transform={`translate(${leg.x}, 198)`}>
                                <polygon
                                  points="-9,9 9,9 0,-9"
                                  fill={isBotOn ? '#238636' : '#161b22'}
                                  stroke={isBotOn ? '#3fb950' : '#f59e0b'}
                                  strokeWidth="2.5"
                                />
                                <line x1="-9" y1="-9" x2="9" y2="-9" stroke={isBotOn ? '#3fb950' : '#f59e0b'} strokeWidth="3" />
                                <text x="14" y="3" fill={isBotOn ? '#3fb950' : '#f59e0b'} fontSize="11" fontFamily="monospace" fontWeight="bold">
                                  {leg.botName}
                                </text>
                              </g>

                              {/* Junction Node Dots */}
                              <circle cx={leg.x} cy="65" r="4" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                              <circle cx={leg.x} cy={leg.midY} r="4.5" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                              <circle cx={leg.x} cy="215" r="4" fill="#0d1117" stroke="#e6edf3" strokeWidth="2" />
                            </g>
                          );
                        })}

                        {/* Active Conducting Pair Banner */}
                        <g transform="translate(130, 230)">
                          <rect x="0" y="0" width="180" height="22" fill="#0d1117" stroke="#3fb950" strokeWidth="1.5" rx="4" />
                          <text x="90" y="15" textAnchor="middle" fill="#3fb950" fontSize="11" fontFamily="monospace" fontWeight="bold">
                            Active: {active3p.p}
                          </text>
                        </g>

                        {/* Animated Complete Closed Loop Current Flow for 3-Phase Bridge */}
                        {(() => {
                          const legTopX = legXs[active3p.top];
                          const legBotX = legXs[active3p.bot];
                          const legTopMidY = [100, 140, 180][active3p.top];
                          const legBotMidY = [100, 140, 180][active3p.bot];

                          const loop3p = [
                            { x1: 50, y1: legTopMidY, x2: legTopX, y2: legTopMidY },
                            { x1: legTopX, y1: legTopMidY, x2: legTopX, y2: 65 },
                            { x1: legTopX, y1: 65, x2: 330, y2: 65 },
                            { x1: 330, y1: 65, x2: 330, y2: 75 },
                            { x1: 330, y1: 75, x2: 440, y2: 75 },
                            { x1: 440, y1: 75, x2: 440, y2: 205 },
                            { x1: 440, y1: 205, x2: 330, y2: 205 },
                            { x1: 330, y1: 205, x2: 330, y2: 215 },
                            { x1: 330, y1: 215, x2: legBotX, y2: 215 },
                            { x1: legBotX, y1: 215, x2: legBotX, y2: legBotMidY },
                            { x1: legBotX, y1: legBotMidY, x2: 50, y2: legBotMidY },
                          ];

                          const segments = currentVectorMode === 'electron'
                            ? [...loop3p].reverse().map((s) => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                            : loop3p;

                          let totalLength = 0;
                          const segLengths = segments.map((s) => {
                            const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                            totalLength += len;
                            return len;
                          });

                          const count = 10;
                          const color = currentVectorMode === 'electron' ? '#38bdf8' : '#3fb950';

                          return (
                            <g>
                              {Array.from({ length: count }).map((_, i) => {
                                const pNorm = ((time * 1.5 + i / count) % 1 + 1) % 1;
                                let targetDist = pNorm * totalLength;
                                let curX = segments[0].x1;
                                let curY = segments[0].y1;

                                for (let j = 0; j < segments.length; j++) {
                                  const segLen = segLengths[j];
                                  if (targetDist <= segLen) {
                                    const frac = segLen > 0 ? targetDist / segLen : 0;
                                    curX = segments[j].x1 + frac * (segments[j].x2 - segments[j].x1);
                                    curY = segments[j].y1 + frac * (segments[j].y2 - segments[j].y1);
                                    break;
                                  }
                                  targetDist -= segLen;
                                }

                                return (
                                  <g key={i} transform={`translate(${curX}, ${curY})`}>
                                    <circle cx="0" cy="0" r="3.5" fill={color} filter="url(#glow-green)" />
                                    {currentVectorMode === 'electron' && (
                                      <text x="0" y="2.5" textAnchor="middle" fill="#040812" fontSize="5" fontWeight="black">
                                        e⁻
                                      </text>
                                    )}
                                  </g>
                                );
                              })}
                            </g>
                          );
                        })()}
                      </g>
                    );
                  })()}

                  {/* LOAD SECTION (DYNAMIC R / RL / RC SCHEMATIC SEAMLESSLY CONNECTED TO BRIDGE OUTPUT) */}
                  <g transform="translate(360, 0)">
                    {/* Top Bus Bar Line from Bridge output (360, 75) to Load (440, 75) */}
                    {rectifierLoadType === 'RL' ? (
                      <g>
                        <path d="M 0 75 L 20 75" stroke="#3fb950" strokeWidth="2.5" fill="none" />
                        {/* Series Inductor L */}
                        <path d="M 20 75 Q 27 60 35 75 Q 42 60 50 75 Q 57 60 65 75" fill="none" stroke="#39c5cf" strokeWidth="3" />
                        <text x="42" y="55" textAnchor="middle" fill="#39c5cf" fontSize="10" fontFamily="monospace">L={filterInductance}mH</text>
                        <path d="M 65 75 L 80 75 L 80 115" stroke="#3fb950" strokeWidth="2.5" fill="none" />
                      </g>
                    ) : (
                      <path d="M 0 75 L 80 75 L 80 115" stroke="#3fb950" strokeWidth="2.5" fill="none" />
                    )}

                    {/* Bottom Return Bus Bar Line from Load (440, 205) back to Bridge (360, 205) */}
                    <path d="M 0 205 L 80 205 L 80 165" stroke="#3fb950" strokeWidth="2.5" fill="none" />

                    {/* Capacitor C in Parallel at X = 40 (360+40 = 400) if RC Filter */}
                    {rectifierLoadType === 'RC' && filterCapacitance > 0 && (
                      <g>
                        {/* Wire from Top Bus down to Capacitor */}
                        <path d="M 40 75 L 40 125" stroke="#3fb950" strokeWidth="2.5" fill="none" />
                        {/* Capacitor Plates */}
                        <line x1="28" y1="125" x2="52" y2="125" stroke="#3fb950" strokeWidth="3" />
                        <line x1="28" y1="135" x2="52" y2="135" stroke="#3fb950" strokeWidth="3" />
                        {/* Wire from Capacitor bottom to Bottom Return Bus */}
                        <path d="M 40 135 L 40 205" stroke="#3fb950" strokeWidth="2.5" fill="none" />
                        {/* Junction Node Dots */}
                        <circle cx="40" cy="75" r="3.5" fill="#3fb950" />
                        <circle cx="40" cy="205" r="3.5" fill="#3fb950" />
                        <text x="56" y="133" fill="#3fb950" fontSize="10" fontFamily="monospace">{filterCapacitance}µF</text>
                      </g>
                    )}

                    {/* Load Resistor RL at X = 80 (360+80 = 440) */}
                    <g transform="translate(80, 140)">
                      <rect x="-10" y="-25" width="20" height="50" fill="#161b22" stroke="#3fb950" strokeWidth="2.5" rx="3" />
                      <text x="16" y="5" fill="#e3b341" fontSize="11" fontFamily="monospace" fontWeight="bold">RL={rectifierLoad}Ω</text>
                    </g>
                  </g>
                </g>
              )}

              {activeTopic === 'transistor' && (
                <g>
                  {/* CANVAS TOP VIEW TOGGLE HEADER (Junction Physics vs Circuit SLD) */}
                  <g transform="translate(15, 10)">
                    {/* Junction View Tab Button */}
                    <g className="cursor-pointer" onClick={() => setTransistorSubView('junction')}>
                      <rect
                        x="0"
                        y="0"
                        width="230"
                        height="24"
                        fill={transistorSubView === 'junction' ? '#8957e5' : '#161b22'}
                        stroke={transistorSubView === 'junction' ? '#d2a8ff' : '#30363d'}
                        strokeWidth="1.5"
                        rx="5"
                      />
                      <text x="115" y="16" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">
                        🔬 SEMICONDUCTOR JUNCTION PHYSICS
                      </text>
                    </g>
                    {/* Circuit SLD View Tab Button */}
                    <g className="cursor-pointer" onClick={() => setTransistorSubView('schematic')}>
                      <rect
                        x="240"
                        y="0"
                        width="230"
                        height="24"
                        fill={transistorSubView === 'schematic' ? '#8957e5' : '#161b22'}
                        stroke={transistorSubView === 'schematic' ? '#d2a8ff' : '#30363d'}
                        strokeWidth="1.5"
                        rx="5"
                      />
                      <text x="355" y="16" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">
                        {busVoltage}V DC SLD SCHEMATIC ({transistorType.toUpperCase()})
                      </text>
                    </g>
                  </g>

                  {transistorSubView === 'junction' ? (
                    <g transform="translate(10, 28) scale(0.95)">
                      {/* --- 1. BJT PHYSICAL SEMICONDUCTOR JUNCTION DIAGRAM --- */}
                      {transistorType === 'bjt' && (
                        <g>
                          <text x="250" y="32" textAnchor="middle" fill="#d2a8ff" fontSize="11" fontFamily="monospace" fontWeight="bold">
                            NPN BJT INTERNAL PN JUNCTIONS &amp; DEPLETION WIDTH DYNAMICS
                          </text>

                          {/* Outer Substrate Canvas Frame */}
                          <rect x="50" y="45" width="400" height="225" fill="#0d1117" stroke="#8957e5" strokeWidth="2" rx="8" />

                          {/* Top N+ Heavy Emitter Region */}
                          <rect x="150" y="55" width="200" height="38" fill="#1f6beb" opacity="0.35" stroke="#58a6ff" strokeWidth="1.5" rx="4" />
                          <text x="250" y="77" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace" fontWeight="bold">
                            N+ Heavy Emitter (n = 10¹⁹/cm³)
                          </text>

                          {/* Emitter Terminal Contact (E) */}
                          <path d="M 250 45 L 250 55" stroke="#58a6ff" strokeWidth="3" />
                          <circle cx="250" cy="45" r="4" fill="#58a6ff" />
                          <text x="250" y="40" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace" fontWeight="bold">EMITTER (E)</text>

                          {/* Emitter-Base Junction (J_EB) & Dynamic Depletion Layer */}
                          {(() => {
                            const isEBOn = gateDriveOn && transistorFault !== 'gate_open';
                            const depWidthEB = isEBOn ? 3 : 16;
                            return (
                              <g>
                                <rect
                                  x="150"
                                  y={93 - depWidthEB / 2}
                                  width="200"
                                  height={depWidthEB}
                                  fill={isEBOn ? '#3fb950' : '#e3b341'}
                                  opacity={isEBOn ? 0.95 : 0.6}
                                  filter={isEBOn ? 'url(#glow-green)' : undefined}
                                />
                                <line x1="150" y1="93" x2="350" y2="93" stroke={isEBOn ? '#3fb950' : '#e3b341'} strokeWidth="1.5" strokeDasharray="3 3" />
                                <text x="360" y="96" fill={isEBOn ? '#3fb950' : '#e3b341'} fontSize="9" fontFamily="monospace" fontWeight="bold">
                                  J_EB: {isEBOn ? 'Forward Biased (Vbe=0.7V) -> Narrow Depletion' : 'Cutoff (Wide Depletion Layer)'}
                                </text>
                              </g>
                            );
                          })()}

                          {/* P Thin Base Region */}
                          <rect x="110" y="97" width="280" height="36" fill="#da3633" opacity="0.35" stroke="#f85149" strokeWidth="1.5" rx="4" />
                          <text x="250" y="119" textAnchor="middle" fill="#f85149" fontSize="10" fontFamily="monospace" fontWeight="bold">
                            P Base Region (W_Base ≈ 1.0 µm)
                          </text>

                          {/* Base Terminal (B) Wire Input */}
                          <path d="M 50 115 L 110 115" stroke={gateDriveOn && transistorFault !== 'gate_open' ? '#3fb950' : '#8b949e'} strokeWidth="3" />
                          <circle cx="50" cy="115" r="4" fill="#f85149" />
                          <text x="65" y="108" fill="#f85149" fontSize="9" fontFamily="monospace" fontWeight="bold">
                            BASE (B): {gateDriveOn && transistorFault !== 'gate_open' ? 'Ib = 100mA' : 'Ib = 0mA'}
                          </text>

                          {/* Collector-Base Junction (J_CB) & Depletion Region */}
                          {(() => {
                            const isCBOn = gateDriveOn && transistorFault !== 'gate_open';
                            const depWidthCB = isCBOn ? 22 : 40;
                            return (
                              <g>
                                <rect
                                  x="90"
                                  y={133}
                                  width="320"
                                  height={depWidthCB}
                                  fill="#bb8009"
                                  opacity="0.35"
                                  stroke="#e3b341"
                                  strokeWidth="1"
                                />
                                <line x1="90" y1="133" x2="410" y2="133" stroke="#e3b341" strokeWidth="1.5" strokeDasharray="3 3" />
                                <text x="360" y="146" fill="#e3b341" fontSize="9" fontFamily="monospace" fontWeight="bold">
                                  J_CB: Reverse Biased (Vcb={isCBOn ? '11.3V' : '12V'})
                                </text>
                                {/* Electric Field Vectors in J_CB Depletion Region */}
                                <g stroke="#e3b341" strokeWidth="1.5" opacity="0.7">
                                  <line x1="180" y1="136" x2="180" y2="150" />
                                  <polygon points="180,152 177,147 183,147" fill="#e3b341" />
                                  <line x1="280" y1="136" x2="280" y2="150" />
                                  <polygon points="280,152 277,147 283,147" fill="#e3b341" />
                                </g>
                              </g>
                            );
                          })()}

                          {/* N- Collector Drift Layer */}
                          <rect x="90" y="176" width="320" height="50" fill="#388bfd" opacity="0.15" stroke="#58a6ff" strokeWidth="1.5" rx="4" />
                          <text x="250" y="205" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace" fontWeight="bold">
                            N- Collector Drift Layer (Voltage Blocking Region)
                          </text>

                          {/* N+ Collector Substrate & Collector Terminal (C) */}
                          <rect x="90" y="226" width="320" height="25" fill="#1f6beb" opacity="0.5" stroke="#58a6ff" strokeWidth="1" />
                          <text x="250" y="242" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">
                            N+ Collector Heavy Substrate
                          </text>
                          <path d="M 250 251 L 250 270" stroke="#58a6ff" strokeWidth="3" />
                          <circle cx="250" cy="270" r="4" fill="#58a6ff" />
                          <text x="250" y="280" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace" fontWeight="bold">COLLECTOR (C)</text>

                          {/* Carrier Motion Animations when ON */}
                          {gateDriveOn && transistorFault !== 'gate_open' && (
                            <g>
                              {/* Electrons e- injected from Emitter down through Base to Collector */}
                              {[0, 0.25, 0.5, 0.75].map((offset, i) => {
                                const p = (((time * 1.5 + offset) % 1 + 1) % 1);
                                return (
                                  <g key={i}>
                                    <circle cx={210 + (i % 2) * 40} cy={55 + p * 180} r="3.5" fill="#58a6ff" />
                                    <circle cx={250} cy={55 + (((p + 0.12) % 1 + 1) % 1) * 180} r="3" fill="#39c5cf" />
                                  </g>
                                );
                              })}
                              {/* Holes h+ injected into Base from left terminal */}
                              {[0, 0.5].map((offset, i) => {
                                const p = (((time * 2 + offset) % 1 + 1) % 1);
                                return (
                                  <circle key={i} cx={50 + p * 60} cy="115" r="3.5" fill="#f85149" />
                                );
                              })}
                            </g>
                          )}
                        </g>
                      )}

                      {/* --- 2. MOSFET & SiC PHYSICAL SEMICONDUCTOR JUNCTION DIAGRAM --- */}
                      {(transistorType === 'mosfet' || transistorType === 'sic_mosfet') && (
                        <g>
                          {/* Title Banner */}
                          <text x="250" y="24" textAnchor="middle" fill="#d2a8ff" fontSize="11" fontFamily="monospace" fontWeight="bold">
                            {transistorType === 'sic_mosfet'
                              ? 'SILICON CARBIDE (4H-SiC) MOSFET — WIDE BANDGAP 2.8 MV/cm CRITICAL FIELD'
                              : 'POWER MOSFET (VDMOS) INSULATED GATE & N-CHANNEL INVERSION PHYSICS'}
                          </text>

                          {(() => {
                            const isSiC = transistorType === 'sic_mosfet';
                            const isMOSOn = gateDriveOn && transistorFault !== 'gate_open';
                            const isAvalanche = busVoltage > 500 || transistorTemp > 130;
                            const vgsVal = isMOSOn ? (gateVoltage > 0 ? gateVoltage : (isSiC ? 18.0 : 10.0)) : 0.0;
                            const vthVal = isSiC ? 2.5 : 3.5;
                            const vdsVal = isMOSOn ? (isSiC ? 0.08 : 0.15) : 12.0;
                            const isPinchOff = isMOSOn && (vdsVal >= (vgsVal - vthVal));

                            return (
                              <g>
                                {/* 1. SWITCHING TRANSITION STAGE INDICATOR BAR */}
                                <g transform="translate(50, 32)">
                                  <rect x="0" y="0" width="400" height="16" fill="#161b22" stroke="#30363d" strokeWidth="1" rx="4" />
                                  
                                  {/* Stage 1: OFF */}
                                  <rect
                                    x="2"
                                    y="2"
                                    width="130"
                                    height="12"
                                    fill={!isMOSOn ? '#8957e5' : '#0d1117'}
                                    rx="3"
                                  />
                                  <text x="67" y="11" textAnchor="middle" fill={!isMOSOn ? '#ffffff' : '#8b949e'} fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    1. OFF (Vds=12V, Id=0A)
                                  </text>

                                  {/* Stage 2: TRANSITION */}
                                  <rect
                                    x="135"
                                    y="2"
                                    width="130"
                                    height="12"
                                    fill={isPwmMode ? '#d97706' : '#0d1117'}
                                    rx="3"
                                  />
                                  <text x="200" y="11" textAnchor="middle" fill={isPwmMode ? '#ffffff' : '#8b949e'} fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    2. TRANSITION (V*I Loss)
                                  </text>

                                  {/* Stage 3: ON */}
                                  <rect
                                    x="268"
                                    y="2"
                                    width="130"
                                    height="12"
                                    fill={isMOSOn && !isPwmMode ? '#238636' : '#0d1117'}
                                    rx="3"
                                  />
                                  <text x="333" y="11" textAnchor="middle" fill={isMOSOn && !isPwmMode ? '#ffffff' : '#8b949e'} fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    {isPinchOff ? '3. ON: SATURATION (Pinch-off)' : '3. ON: OHMIC (Low Vds)'}
                                  </text>
                                </g>

                                {/* Outer Frame */}
                                <rect x="50" y="52" width="400" height="218" fill="#0d1117" stroke={isSiC ? '#38bdf8' : '#8957e5'} strokeWidth="2" rx="8" />

                                {/* Interactive Hotspot: GATE (Poly-Si) */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('gate')}>
                                  <rect x="170" y="60" width="160" height="20" fill={isSiC ? '#0284c7' : '#8957e5'} opacity="0.85" stroke={isSiC ? '#38bdf8' : '#d2a8ff'} strokeWidth="1.5" rx="3" />
                                  <text x="250" y="74" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">
                                    {isSiC ? 'GATE (N+ Poly-Si / Metal) ℹ️' : 'GATE (N+ Poly-Si) ℹ️'}
                                  </text>
                                  <path d="M 250 52 L 250 60" stroke={isSiC ? '#38bdf8' : '#d2a8ff'} strokeWidth="2.5" />
                                  <circle cx="250" cy="52" r="3.5" fill={isSiC ? '#38bdf8' : '#d2a8ff'} />
                                </g>

                                {/* Interactive Hotspot: SiO2 Gate Oxide */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('oxide')}>
                                  <rect x="165" y="80" width="170" height="9" fill="#f59e0b" opacity="0.85" stroke="#fbbf24" strokeWidth="1" />
                                  <text x="250" y="87" textAnchor="middle" fill="#000000" fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    SiO₂ Gate Dielectric Oxide (t_ox = 50nm) ℹ️
                                  </text>
                                </g>

                                {/* Left & Right N+ Source Regions */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('source')}>
                                  <rect x="90" y="80" width="65" height="26" fill="#1f6beb" opacity="0.4" stroke="#58a6ff" strokeWidth="1.5" />
                                  <text x="122" y="96" textAnchor="middle" fill="#58a6ff" fontSize="8" fontFamily="monospace" fontWeight="bold">N+ Source ℹ️</text>

                                  <rect x="345" y="80" width="65" height="26" fill="#1f6beb" opacity="0.4" stroke="#58a6ff" strokeWidth="1.5" />
                                  <text x="377" y="96" textAnchor="middle" fill="#58a6ff" fontSize="8" fontFamily="monospace" fontWeight="bold">N+ Source ℹ️</text>
                                </g>

                                {/* Source Metal Connections (S) */}
                                <path d="M 80 52 L 80 80 M 80 66 L 122 66 L 122 80 M 80 66 L 420 66 L 420 80 M 420 66 L 377 66 L 377 80" stroke="#3fb950" strokeWidth="2" fill="none" />
                                <circle cx="80" cy="52" r="3.5" fill="#3fb950" />
                                <text x="80" y="47" textAnchor="middle" fill="#3fb950" fontSize="9" fontFamily="monospace" fontWeight="bold">SOURCE (S)</text>

                                {/* P-Body Regions (Left & Right) */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('pbody')}>
                                  <rect x="75" y="106" width="95" height="48" fill="#da3633" opacity="0.35" stroke="#f85149" strokeWidth="1" />
                                  <text x="110" y="132" textAnchor="middle" fill="#f85149" fontSize="8" fontFamily="monospace" fontWeight="bold">P-Body / Well ℹ️</text>

                                  <rect x="330" y="106" width="95" height="48" fill="#da3633" opacity="0.35" stroke="#f85149" strokeWidth="1" />
                                  <text x="380" y="132" textAnchor="middle" fill="#f85149" fontSize="8" fontFamily="monospace" fontWeight="bold">P-Body / Well ℹ️</text>
                                </g>

                                {/* 2. INTRINSIC BODY DIODE (P-Body to N- Drift) */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('body_diode')}>
                                  <g transform="translate(148, 138)">
                                    <line x1="0" y1="12" x2="0" y2="-10" stroke="#e3b341" strokeWidth="1.5" />
                                    <polygon points="0,-6 -6,6 6,6" fill="#da3633" stroke="#e3b341" strokeWidth="1" />
                                    <line x1="-6" y1="-6" x2="6" y2="-6" stroke="#e3b341" strokeWidth="1.5" />
                                  </g>
                                  <g transform="translate(348, 138)">
                                    <line x1="0" y1="12" x2="0" y2="-10" stroke="#e3b341" strokeWidth="1.5" />
                                    <polygon points="0,-6 -6,6 6,6" fill="#da3633" stroke="#e3b341" strokeWidth="1" />
                                    <line x1="-6" y1="-6" x2="6" y2="-6" stroke="#e3b341" strokeWidth="1.5" />
                                  </g>
                                  <text x="250" y="146" textAnchor="middle" fill="#e3b341" fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    ⚡ INTRINSIC BODY DIODE (P-Body → Drift) ℹ️
                                  </text>
                                </g>

                                {/* 3. DYNAMIC ON/OFF INVERSION CHANNEL WITH SATURATION PINCH-OFF */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('channel')}>
                                  {isMOSOn ? (
                                    <g>
                                      {/* Electrostatic Gate Field Lines (Vertical Vectors across Oxide) */}
                                      <g stroke="#38bdf8" strokeWidth="1.2" opacity="0.9">
                                        {[180, 205, 230, 255, 280, 305].map((fx, idx) => (
                                          <g key={idx}>
                                            <line x1={fx} y1="72" x2={fx} y2="88" />
                                            <polygon points={`${fx},88 ${fx - 2},84 ${fx + 2},84`} fill="#38bdf8" />
                                          </g>
                                        ))}
                                      </g>

                                      {/* Channel Inversion Profile: Uniform in Ohmic, Pinched in Saturation */}
                                      {isPinchOff ? (
                                        // Pinched Wedge Profile
                                        <g>
                                          <polygon points="155,89 175,89 175,93 155,107" fill="#39c5cf" opacity="0.95" filter="url(#glow-green)" />
                                          <polygon points="345,89 325,89 325,93 345,107" fill="#39c5cf" opacity="0.95" filter="url(#glow-green)" />
                                          <text x="250" y="103" textAnchor="middle" fill="#39c5cf" fontSize="8" fontFamily="monospace" fontWeight="bold">
                                            ✔ SATURATION PINCH-OFF (Vds ≥ Vgs - Vth) — Constant ID Saturation ℹ️
                                          </text>
                                        </g>
                                      ) : (
                                        // Full Conductive Rectangular Channel
                                        <g>
                                          <rect x="155" y="89" width="20" height="18" fill="#39c5cf" opacity="0.95" filter="url(#glow-green)" />
                                          <rect x="325" y="89" width="20" height="18" fill="#39c5cf" opacity="0.95" filter="url(#glow-green)" />
                                          <text x="250" y="103" textAnchor="middle" fill="#39c5cf" fontSize="8" fontFamily="monospace" fontWeight="bold">
                                            ✔ INVERSION CHANNEL (Vgs={gateDriveV.toFixed(1)}V &gt; Vth≈{vthVal.toFixed(1)}V) • e⁻: S→D | I: D→S
                                          </text>
                                        </g>
                                      )}
                                    </g>
                                  ) : (
                                    <g>
                                      {/* OFF Depletion Region extending into N- Drift Layer */}
                                      <rect x="85" y="148" width="330" height="24" fill="#e3b341" opacity="0.28" stroke="#e3b341" strokeDasharray="3 3" />
                                      <text x="250" y="123" textAnchor="middle" fill="#e3b341" fontSize="8" fontFamily="monospace" fontWeight="bold">
                                        OFF / DEPLETION IN N− DRIFT (Vgs={isMOSOn ? gateDriveV.toFixed(1) : '0.0'}V &lt; Vth≈{vthVal.toFixed(1)}V)
                                      </text>
                                    </g>
                                  )}

                                  {/* Compact IEC 60617 N-Channel MOSFET Symbol (G/D/S + Body Diode) beside cross-section */}
                                  <g transform="translate(458, 125)">
                                    <rect x="-24" y="-26" width="48" height="52" fill="#0d1117" stroke="#30363d" strokeWidth="1" rx="5" />
                                    <circle cx="2" cy="0" r="16" fill="#161b22" stroke="#58a6ff" strokeWidth="1.2" />
                                    <line x1="-8" y1="-9" x2="-8" y2="9" stroke="#fff" strokeWidth="1.8" />
                                    <line x1="-18" y1="0" x2="-8" y2="0" stroke="#d2a8ff" strokeWidth="1.5" />
                                    <line x1="-3" y1="-9" x2="-3" y2="-4" stroke="#fff" strokeWidth="1.8" />
                                    <line x1="-3" y1="-2" x2="-3" y2="2" stroke="#fff" strokeWidth="1.8" />
                                    <line x1="-3" y1="4" x2="-3" y2="9" stroke="#fff" strokeWidth="1.8" />
                                    <line x1="-3" y1="-7" x2="7" y2="-7" stroke="#58a6ff" strokeWidth="1.5" />
                                    <line x1="7" y1="-7" x2="7" y2="-15" stroke="#58a6ff" strokeWidth="1.5" />
                                    <line x1="-3" y1="7" x2="7" y2="7" stroke="#3fb950" strokeWidth="1.5" />
                                    <line x1="7" y1="7" x2="7" y2="15" stroke="#3fb950" strokeWidth="1.5" />
                                    <line x1="-3" y1="0" x2="7" y2="0" stroke="#fff" strokeWidth="1.2" />
                                    <line x1="7" y1="0" x2="7" y2="7" stroke="#fff" strokeWidth="1.2" />
                                    <polygon points="11,3 15,3 13,-2" fill="#e3b341" />
                                    <line x1="11" y1="-2" x2="15" y2="-2" stroke="#e3b341" strokeWidth="1" />
                                    <text x="-20" y="-6" fill="#d2a8ff" fontSize="6.5" fontFamily="monospace" fontWeight="bold">G</text>
                                    <text x="10" y="-12" fill="#58a6ff" fontSize="6.5" fontFamily="monospace" fontWeight="bold">D</text>
                                    <text x="10" y="17" fill="#3fb950" fontSize="6.5" fontFamily="monospace" fontWeight="bold">S</text>
                                  </g>
                                </g>

                                {/* 4. N- DRIFT LAYER (Si vs SiC Comparison) */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('drift')}>
                                  <rect
                                    x="75"
                                    y="154"
                                    width="350"
                                    height="65"
                                    fill={isAvalanche ? '#7f1d1d' : isSiC ? '#0369a1' : '#388bfd'}
                                    opacity={isAvalanche ? 0.45 : isSiC ? 0.22 : 0.15}
                                    stroke={isAvalanche ? '#ef4444' : isSiC ? '#38bdf8' : '#58a6ff'}
                                    strokeWidth={isAvalanche ? 2.5 : 1.5}
                                    rx="4"
                                  />
                                  <text x="250" y="180" textAnchor="middle" fill={isAvalanche ? '#f85149' : isSiC ? '#38bdf8' : '#58a6ff'} fontSize="9" fontFamily="monospace" fontWeight="bold">
                                    {isAvalanche
                                      ? '🚨 AVALANCHE BREAKDOWN (Critical Field Exceeded!) ℹ️'
                                      : isSiC
                                      ? '4H-SiC N- Drift Layer: 10× Thinner Epitaxy (Ecrit=2.8MV/cm) → 1/100th Rds(on) Area ℹ️'
                                      : 'Si N- Drift Layer (Voltage Blocking Region) ℹ️'}
                                  </text>
                                </g>

                                {/* 5. N+ DRAIN SUBSTRATE & DRAIN TERMINAL (D) */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('drain')}>
                                  <rect x="75" y="219" width="350" height="22" fill="#1f6beb" opacity="0.5" stroke="#58a6ff" strokeWidth="1" />
                                  <text x="250" y="234" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="monospace" fontWeight="bold">
                                    {isSiC ? '4H-SiC N+ Drain Substrate (High Thermal Conductivity 4.9 W/cm·K) ℹ️' : 'N+ Drain Heavy Substrate Layer ℹ️'}
                                  </text>
                                  <path d="M 250 241 L 250 258" stroke="#58a6ff" strokeWidth="2.5" />
                                  <circle cx="250" cy="258" r="3.5" fill="#58a6ff" />
                                  <text x="250" y="267" textAnchor="middle" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">DRAIN (D)</text>
                                </g>

                                {/* 6. CURRENT FLOW OVERLAY */}
                                {showCurrentFlow && isMOSOn && (
                                  <g>
                                    {currentVectorMode === 'electron' ? (
                                      <g>
                                        {[0, 0.25, 0.5, 0.75].map((offset, i) => {
                                          const p = (((time * (isSiC ? 2.2 : 1.5) + offset) % 1 + 1) % 1);
                                          return (
                                            <g key={i}>
                                              <circle cx="122" cy={80 + p * 140} r="2.5" fill="#39c5cf" />
                                              <circle cx="377" cy={80 + p * 140} r="2.5" fill="#39c5cf" />
                                              <circle cx={170 + p * 160} cy="180" r="2.5" fill="#39c5cf" />
                                            </g>
                                          );
                                        })}
                                        <g fill="#39c5cf" opacity="0.8">
                                          <polygon points="122,200 119,193 125,193" />
                                          <polygon points="377,200 374,193 380,193" />
                                        </g>
                                        <text x="250" y="196" textAnchor="middle" fill="#39c5cf" fontSize="7" fontFamily="monospace">
                                          e- Electron Flow: Source → Channel → Drift → Drain (↓)
                                        </text>
                                      </g>
                                    ) : (
                                      <g>
                                        {[0, 0.25, 0.5, 0.75].map((offset, i) => {
                                          const p = (((time * (isSiC ? 2.2 : 1.5) + offset) % 1 + 1) % 1);
                                          return (
                                            <g key={i}>
                                              <circle cx="122" cy={220 - p * 140} r="2.5" fill="#fbbf24" />
                                              <circle cx="377" cy={220 - p * 140} r="2.5" fill="#fbbf24" />
                                              <circle cx={330 - p * 160} cy="180" r="2.5" fill="#fbbf24" />
                                            </g>
                                          );
                                        })}
                                        <g fill="#fbbf24" opacity="0.8">
                                          <polygon points="122,80 119,87 125,87" />
                                          <polygon points="377,80 374,87 380,87" />
                                        </g>
                                        <text x="250" y="196" textAnchor="middle" fill="#fbbf24" fontSize="7" fontFamily="monospace">
                                          Id Conventional Current: Drain → Drift → Channel → Source (↑)
                                        </text>
                                      </g>
                                    )}
                                  </g>
                                )}

                                {/* 7. DYNAMIC MEASUREMENT LABELS */}
                                <g transform="translate(175, 45)">
                                  <rect x="-30" y="-8" width="60" height="14" fill="#161b22" stroke="#d2a8ff" strokeWidth="1" rx="3" />
                                  <text x="0" y="2" textAnchor="middle" fill="#d2a8ff" fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    VGS={vgsVal.toFixed(1)}V
                                  </text>
                                </g>

                                <g transform="translate(325, 45)">
                                  <rect x="-30" y="-8" width="60" height="14" fill="#161b22" stroke="#fbbf24" strokeWidth="1" rx="3" />
                                  <text x="0" y="2" textAnchor="middle" fill="#fbbf24" fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    VTH={vthVal.toFixed(1)}V
                                  </text>
                                </g>

                                <g transform="translate(425, 230)">
                                  <rect x="-30" y="-8" width="60" height="14" fill="#161b22" stroke="#e3b341" strokeWidth="1" rx="3" />
                                  <text x="0" y="2" textAnchor="middle" fill="#e3b341" fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    VDS={vdsVal.toFixed(2)}V
                                  </text>
                                </g>

                                {/* 8. KEY DEVICE PARAMETERS OVERLAY BOX */}
                                <g transform="translate(56, 175)">
                                  <rect x="0" y="0" width="145" height="42" fill="#161b22" fillOpacity="0.9" stroke="#30363d" strokeWidth="1" rx="4" />
                                  <text x="72" y="10" textAnchor="middle" fill="#d2a8ff" fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    {isSiC ? '4H-SiC WBG PARAMETERS' : 'Si MOSFET PARAMETERS'}
                                  </text>
                                  <text x="8" y="20" fill="#8b949e" fontSize="6.5" fontFamily="monospace">
                                    {isSiC ? 'VTH=2.5V | RDS(on)=0.025Ω' : 'VTH=3.5V | RDS(on)=0.050Ω'}
                                  </text>
                                  <text x="8" y="28" fill="#8b949e" fontSize="6.5" fontFamily="monospace">
                                    {isSiC ? 'Ecrit=2.8MV/cm | Tj=175°C' : 'Ecrit=0.3MV/cm | Tj=150°C'}
                                  </text>
                                  <text x="8" y="36" fill="#58a6ff" fontSize="6" fontFamily="monospace">
                                    {isSiC ? 'Baliga FOM: 50× Silicon' : 'Reference Figure of Merit: 1×'}
                                  </text>
                                </g>
                              </g>
                            );
                          })()}
                        </g>
                      )}

                      {/* --- 3. GaN HEMT 2DEG HETEROJUNCTION PHYSICAL DIAGRAM --- */}
                      {transistorType === 'gan_hemt' && (
                        <g>
                          <text x="250" y="24" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace" fontWeight="bold">
                            GALLIUM NITRIDE (GaN) HEMT — 2-DIMENSIONAL ELECTRON GAS (2DEG) QUANTUM WELL
                          </text>

                          {(() => {
                            const isGaNOn = gateDriveOn && transistorFault !== 'gate_open';
                            const vgsVal = isGaNOn ? 6.0 : 0.0;
                            const vdsVal = isGaNOn ? 0.04 : 12.0;

                            return (
                              <g>
                                {/* Stage Bar */}
                                <g transform="translate(50, 32)">
                                  <rect x="0" y="0" width="400" height="16" fill="#161b22" stroke="#30363d" strokeWidth="1" rx="4" />
                                  <rect x="2" y="2" width="130" height="12" fill={!isGaNOn ? '#8957e5' : '#0d1117'} rx="3" />
                                  <text x="67" y="11" textAnchor="middle" fill={!isGaNOn ? '#ffffff' : '#8b949e'} fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    1. OFF (2DEG Depleted, Vds=12V)
                                  </text>
                                  <rect x="135" y="2" width="130" height="12" fill={isPwmMode ? '#d97706' : '#0d1117'} rx="3" />
                                  <text x="200" y="11" textAnchor="middle" fill={isPwmMode ? '#ffffff' : '#8b949e'} fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    2. ULTRA-FAST SW (5ns Rise)
                                  </text>
                                  <rect x="268" y="2" width="130" height="12" fill={isGaNOn && !isPwmMode ? '#059669' : '#0d1117'} rx="3" />
                                  <text x="333" y="11" textAnchor="middle" fill={isGaNOn && !isPwmMode ? '#ffffff' : '#8b949e'} fontSize="7" fontFamily="monospace" fontWeight="bold">
                                    3. ON (2DEG Restored, Vds=0.04V)
                                  </text>
                                </g>

                                {/* Frame */}
                                <rect x="50" y="52" width="400" height="218" fill="#0d1117" stroke="#34d399" strokeWidth="2" rx="8" />

                                {/* Source Terminal & Metal Contact */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('source')}>
                                  <rect x="70" y="70" width="45" height="25" fill="#3fb950" opacity="0.4" stroke="#3fb950" strokeWidth="1.5" rx="2" />
                                  <text x="92" y="85" textAnchor="middle" fill="#3fb950" fontSize="8" fontFamily="monospace" fontWeight="bold">SOURCE (S)</text>
                                </g>

                                {/* Drain Terminal & Metal Contact */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('drain')}>
                                  <rect x="385" y="70" width="45" height="25" fill="#58a6ff" opacity="0.4" stroke="#58a6ff" strokeWidth="1.5" rx="2" />
                                  <text x="407" y="85" textAnchor="middle" fill="#58a6ff" fontSize="8" fontFamily="monospace" fontWeight="bold">DRAIN (D)</text>
                                </g>

                                {/* p-GaN Gate (Normally-off Enhancement Mode) */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('p_gan')}>
                                  <rect x="220" y="65" width="60" height="25" fill="#8957e5" opacity="0.9" stroke="#d2a8ff" strokeWidth="1.5" rx="3" />
                                  <text x="250" y="77" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontFamily="monospace" fontWeight="bold">p-GaN GATE</text>
                                  <text x="250" y="86" textAnchor="middle" fill="#d2a8ff" fontSize="6.5" fontFamily="monospace">(E-Mode) ℹ️</text>
                                  <path d="M 250 52 L 250 65" stroke="#d2a8ff" strokeWidth="2" />
                                  <circle cx="250" cy="52" r="3" fill="#d2a8ff" />
                                </g>

                                {/* AlGaN Barrier Layer (~25nm) */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('algan')}>
                                  <rect x="70" y="95" width="360" height="24" fill="#0284c7" opacity="0.35" stroke="#38bdf8" strokeWidth="1" />
                                  <text x="250" y="108" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="bold">
                                    AlGaN Barrier Layer (t = 25nm, Eg = 4.0 eV) ℹ️
                                  </text>
                                  {/* Polarization Charge Dipoles */}
                                  <text x="130" y="117" fill="#fbbf24" fontSize="7" fontFamily="monospace">+σ_pol</text>
                                  <text x="350" y="117" fill="#fbbf24" fontSize="7" fontFamily="monospace">+σ_pol</text>
                                </g>

                                {/* 2-DIMENSIONAL ELECTRON GAS (2DEG) SHEET */}
                                <g className="cursor-pointer" onClick={() => setActivePhysicsHotspot('2deg')}>
                                  {isGaNOn ? (
                                    // Gate ON: Continuous 2DEG channel connecting S to D
                                    <g>
                                      <rect x="70" y="119" width="360" height="8" fill="#34d399" opacity="0.95" filter="url(#glow-green)" />
                                      <text x="250" y="138" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace" fontWeight="bold">
                                        ✔ 2DEG SHEET CONDUCTION (ns ≈ 10¹³ cm⁻², μ ≈ 2000 cm²/V·s) ℹ️
                                      </text>
                                      {/* High-speed carrier animation */}
                                      {[0, 0.2, 0.4, 0.6, 0.8].map((offset, i) => {
                                        const p = (((time * 3 + offset) % 1 + 1) % 1);
                                        return (
                                          <circle key={i} cx={85 + p * 330} cy="123" r="2.5" fill="#ffffff" />
                                        );
                                      })}
                                    </g>
                                  ) : (
                                    // Gate OFF: 2DEG depleted under p-GaN gate
                                    <g>
                                      <rect x="70" y="119" width="145" height="8" fill="#34d399" opacity="0.5" />
                                      <rect x="215" y="119" width="70" height="8" fill="#e3b341" opacity="0.4" stroke="#e3b341" strokeDasharray="2 2" />
                                      <rect x="285" y="119" width="145" height="8" fill="#34d399" opacity="0.5" />
                                      <text x="250" y="138" textAnchor="middle" fill="#e3b341" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                                        ✕ 2DEG DEPLETED UNDER p-GaN GATE (Vgs=0V &lt; 1.4V VTH) ℹ️
                                      </text>
                                    </g>
                                  )}
                                </g>

                                {/* GaN Buffer Layer (~2µm) */}
                                <rect x="70" y="145" width="360" height="70" fill="#047857" opacity="0.18" stroke="#059669" strokeWidth="1" />
                                <text x="250" y="165" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace" fontWeight="bold">
                                  GaN Semi-Insulating Buffer Layer (Eg = 3.4 eV)
                                </text>
                                <text x="250" y="180" textAnchor="middle" fill="#8b949e" fontSize="7" fontFamily="monospace">
                                  High Breakdown Electric Field Ecrit = 3.3 MV/cm (11× Silicon)
                                </text>

                                {/* Substrate (Si / SiC) */}
                                <rect x="70" y="215" width="360" height="24" fill="#1e293b" stroke="#475569" strokeWidth="1" />
                                <text x="250" y="230" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
                                  Substrate (Silicon or SiC Wafer)
                                </text>

                                {/* GaN Killer Feature Callout */}
                                <g transform="translate(70, 243)">
                                  <rect x="0" y="0" width="360" height="22" fill="#064e3b" opacity="0.9" stroke="#34d399" strokeWidth="1" rx="4" />
                                  <text x="180" y="14" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace" fontWeight="bold">
                                    ⚡ ZERO REVERSE RECOVERY (Qrr = 0): No PN body diode minority stored charge!
                                  </text>
                                </g>
                              </g>
                            );
                          })()}
                        </g>
                      )}

                      {/* --- 3. IGBT PHYSICAL SEMICONDUCTOR JUNCTION DIAGRAM --- */}
                      {transistorType === 'igbt' && (
                        <g>
                          <text x="250" y="32" textAnchor="middle" fill="#d2a8ff" fontSize="11" fontFamily="monospace" fontWeight="bold">
                            IGBT DUAL-CARRIER INJECTION &amp; CONDUCTIVITY MODULATION PHYSICS
                          </text>

                          {/* Outer Frame */}
                          <rect x="50" y="45" width="400" height="225" fill="#0d1117" stroke="#8957e5" strokeWidth="2" rx="8" />

                          {/* Poly-Silicon Gate Terminal Block */}
                          <rect x="170" y="55" width="160" height="20" fill="#8957e5" opacity="0.8" stroke="#d2a8ff" strokeWidth="1.5" rx="3" />
                          <text x="250" y="69" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">
                            GATE (N+ Poly-Si)
                          </text>
                          <path d="M 250 45 L 250 55" stroke="#d2a8ff" strokeWidth="3" />
                          <circle cx="250" cy="45" r="4" fill="#d2a8ff" />
                          <text x="250" y="40" textAnchor="middle" fill="#d2a8ff" fontSize="10" fontFamily="monospace" fontWeight="bold">GATE (G)</text>

                          {/* SiO2 Gate Oxide Layer */}
                          <rect x="165" y="75" width="170" height="8" fill="#f59e0b" opacity="0.85" stroke="#fbbf24" strokeWidth="1" />

                          {/* Left & Right N+ Emitter Regions */}
                          <rect x="90" y="75" width="65" height="25" fill="#1f6beb" opacity="0.4" stroke="#58a6ff" strokeWidth="1.5" />
                          <text x="122" y="91" textAnchor="middle" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">N+ Emitter</text>

                          <rect x="345" y="75" width="65" height="25" fill="#1f6beb" opacity="0.4" stroke="#58a6ff" strokeWidth="1.5" />
                          <text x="377" y="91" textAnchor="middle" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">N+ Emitter</text>

                          {/* P-Body Regions */}
                          <rect x="75" y="100" width="95" height="45" fill="#da3633" opacity="0.35" stroke="#f85149" strokeWidth="1" />
                          <text x="120" y="125" textAnchor="middle" fill="#f85149" fontSize="9" fontFamily="monospace" fontWeight="bold">P-Body Region</text>

                          <rect x="330" y="100" width="95" height="45" fill="#da3633" opacity="0.35" stroke="#f85149" strokeWidth="1" />
                          <text x="380" y="125" textAnchor="middle" fill="#f85149" fontSize="9" fontFamily="monospace" fontWeight="bold">P-Body Region</text>

                          {/* N- Drift Layer with Conductivity Modulation */}
                          {(() => {
                            const isIGBTOn = gateDriveOn && transistorFault !== 'gate_open';
                            return (
                              <g>
                                <rect x="75" y="145" width="350" height="75" fill={isIGBTOn ? '#238636' : '#388bfd'} opacity={isIGBTOn ? 0.25 : 0.15} stroke={isIGBTOn ? '#3fb950' : '#58a6ff'} strokeWidth="1.5" rx="4" />
                                <text x="250" y="175" textAnchor="middle" fill={isIGBTOn ? '#3fb950' : '#58a6ff'} fontSize="10" fontFamily="monospace" fontWeight="bold">
                                  {isIGBTOn ? '⚡ CONDUCTIVITY MODULATED DRIFT LAYER (High Hole + Electron Density)' : 'N- Drift Layer (High Voltage Blocking Region)'}
                                </text>
                              </g>
                            );
                          })()}

                          {/* CRITICAL DIFFERENCE: P+ Collector Anode Injector Substrate Layer */}
                          <rect x="75" y="220" width="350" height="30" fill="#f85149" opacity="0.65" stroke="#da3633" strokeWidth="2" />
                          <text x="250" y="238" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">
                            P+ COLLECTOR / ANODE INJECTOR SUBSTRATE (Key IGBT Feature!)
                          </text>

                          {/* Collector Terminal (C) */}
                          <path d="M 250 250 L 250 270" stroke="#f85149" strokeWidth="3" />
                          <circle cx="250" cy="270" r="4" fill="#f85149" />
                          <text x="250" y="280" textAnchor="middle" fill="#f85149" fontSize="10" fontFamily="monospace" fontWeight="bold">COLLECTOR / ANODE (C)</text>

                          {/* Dual Carrier Injection Animations when ON */}
                          {gateDriveOn && transistorFault !== 'gate_open' && (
                            <g>
                              {/* Hole (h+) injection UPWARDS from P+ Collector Substrate */}
                              <circle cx="180" cy={(220 - (time * 40) % 70)} r="3.5" fill="#f85149" />
                              <circle cx="250" cy={(220 - ((time + 0.3) * 40) % 70)} r="3.5" fill="#f85149" />
                              <circle cx="320" cy={(220 - ((time + 0.6) * 40) % 70)} r="3.5" fill="#f85149" />

                              {/* Electron (e-) flow DOWNWARDS from Gate N-Channel */}
                              <circle cx="150" cy={(100 + (time * 50) % 110)} r="3" fill="#39c5cf" />
                              <circle cx="350" cy={(100 + (time * 50) % 110)} r="3" fill="#39c5cf" />
                            </g>
                          )}
                        </g>
                      )}
                    </g>
                  ) : (
                    <g transform="translate(0, 10)">
                    {/* --- EDUCATIONAL IEC 60617 / IEC 61082-1 SLD SCHEMATIC VIEW --- */}
                    {(() => {
                      const isPwmMode = gateMode === 'pwm';
                      let isConduction = false;
                      if (transistorFault === 'gate_open') {
                        isConduction = false;
                      } else if (isPwmMode) {
                        const pwmPeriodSec = 1 / Math.max(10, pwmFreq * 1000);
                        const tModTrans = ((time % pwmPeriodSec) + pwmPeriodSec) % pwmPeriodSec;
                        const duty = pwmDuty / 100;
                        isConduction = tModTrans < (duty * pwmPeriodSec);
                      } else {
                        isConduction = gateDriveOn;
                      }
                      const isGateFault = transistorFault === 'gate_open';
                      const vSupply = 12.0;
                      const currentVal = isConduction ? (transistorCurrent > 0 ? transistorCurrent : 1.0) : 0.0;

                      let vSwitch = 12.0;
                      let vDrive = 0.0;
                      let rGateText = '10 Ω';
                      let deviceName = 'Power MOSFET (N-Channel)';
                      let vSwitchLabel = 'VDS';
                      let vDriveLabel = 'VGS';
                      let term1 = 'Drain (D)';
                      let term2 = 'Gate (G)';
                      let term3 = 'Source (S)';

                      if (transistorType === 'mosfet') {
                        deviceName = 'Power MOSFET (N-Channel Enhancement)';
                        vSwitchLabel = 'VDS';
                        vDriveLabel = 'VGS';
                        rGateText = '10 Ω';
                        vSwitch = isConduction ? 0.15 : 12.0;
                        vDrive = isConduction ? (gateVoltage > 0 ? gateVoltage : 10.0) : 0.0;
                        term1 = 'Drain (D)';
                        term2 = 'Gate (G)';
                        term3 = 'Source (S)';
                      } else if (transistorType === 'bjt') {
                        deviceName = 'NPN Transistor (BJT)';
                        vSwitchLabel = 'VCE';
                        vDriveLabel = 'VBE';
                        rGateText = '1.0 kΩ';
                        vSwitch = isConduction ? 0.30 : 12.0;
                        vDrive = isConduction ? 0.70 : 0.0;
                        term1 = 'Collector (C)';
                        term2 = 'Base (B)';
                        term3 = 'Emitter (E)';
                      } else if (transistorType === 'igbt') {
                        deviceName = 'N-Channel IGBT';
                        vSwitchLabel = 'VCE';
                        vDriveLabel = 'VGE';
                        rGateText = '10 Ω';
                        vSwitch = isConduction ? 1.50 : 12.0;
                        vDrive = isConduction ? (gateVoltage > 0 ? gateVoltage : 15.0) : 0.0;
                        term1 = 'Collector (C)';
                        term2 = 'Gate (G)';
                        term3 = 'Emitter (E)';
                      }

                      const vLoad = isConduction ? (vSupply - vSwitch).toFixed(2) : '0.00';

                      return (
                        <g transform="translate(8, 26) scale(0.96)">
                          {/* 1. SCHEMATIC HEADER BANNER */}
                          <text x="250" y="20" textAnchor="middle" fill="#d2a8ff" fontSize="11" fontFamily="monospace" fontWeight="bold">
                            EDUCATIONAL IEC 60617 / IEC 61082-1 SCHEMATIC — {busVoltage}V DC SWITCHING CIRCUIT
                          </text>

                          <text x="250" y="35" textAnchor="middle" fill={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#8b949e'} fontSize="10" fontFamily="monospace" fontWeight="bold">
                            Q1: {deviceName} [{isGateFault ? '🚨 GATE OPEN FAULT' : isPwmMode ? `⚡ PWM SWITCHING (${pwmDuty}% DUTY @ ${pwmFreq}Hz)` : isConduction ? '✓ CONDUCTION (ON)' : 'OFF (CUTOFF)'}]
                          </text>

                          {/* 2. ORTHOGONAL CONDUCTOR WIRES (IEC 61082-1) */}
                          {/* Top +12V Rail: Supply (50, 60) -> Load (340, 60) -> FWD Cathode (420, 60) */}
                          <path
                            d="M 50 115 L 50 60 L 420 60"
                            stroke={isConduction ? '#3fb950' : '#58a6ff'}
                            strokeWidth={isConduction ? '3' : '2.5'}
                            fill="none"
                          />
                          
                          {/* Electrical Junction Nodes */}
                          <circle cx="50" cy="60" r="3.5" fill="#58a6ff" />
                          <circle cx="340" cy="60" r="3.5" fill={isConduction ? '#3fb950' : '#58a6ff'} />
                          <circle cx="420" cy="60" r="3.5" fill={isConduction ? '#3fb950' : '#58a6ff'} />

                          {/* Wire from Load (340, 115) -> Ammeter A1 (340, 135) -> Node (340, 150) -> Switch (250, 150) */}
                          <path
                            d="M 340 115 L 340 150 L 250 150 L 250 162"
                            stroke={isConduction ? '#3fb950' : '#484f58'}
                            strokeWidth={isConduction ? '3' : '2.5'}
                            fill="none"
                          />

                          {/* Wire from FWD Anode (420, 115) -> Node (420, 150) -> Node (340, 150) */}
                          <path
                            d="M 420 115 L 420 150 L 340 150"
                            stroke={isConduction ? '#3fb950' : '#484f58'}
                            strokeWidth={isConduction ? '3' : '2.5'}
                            fill="none"
                          />
                          <circle cx="340" cy="150" r="3.5" fill={isConduction ? '#3fb950' : '#484f58'} />
                          <circle cx="420" cy="150" r="3.5" fill={isConduction ? '#3fb950' : '#484f58'} />

                          {/* Return Wire from Switch Source (250, 218) -> Ground Rail (250, 240) -> Supply Return (50, 240) */}
                          <path
                            d="M 250 218 L 250 240 L 50 240 L 50 145"
                            stroke={isConduction ? '#3fb950' : '#8b949e'}
                            strokeWidth={isConduction ? '3' : '2.5'}
                            fill="none"
                          />
                          <circle cx="250" cy="240" r="3.5" fill="#8b949e" />
                          <circle cx="50" cy="240" r="3.5" fill="#8b949e" />

                          {/* 3. V1 — 12 V DC POWER SUPPLY */}
                          <g transform="translate(50, 130)">
                            <circle cx="0" cy="0" r="15" fill="#161b22" stroke="#58a6ff" strokeWidth="2" />
                            <text x="0" y="-4" textAnchor="middle" fill="#f85149" fontSize="10" fontFamily="monospace" fontWeight="bold">+</text>
                            <text x="0" y="8" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace" fontWeight="bold">−</text>
                            <text x="-25" y="-2" textAnchor="end" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">V1</text>
                            <text x="-25" y="10" textAnchor="end" fill="#8b949e" fontSize="8" fontFamily="monospace">12 V DC</text>
                          </g>
                          <text x="50" y="52" textAnchor="middle" fill="#f85149" fontSize="8" fontFamily="monospace" fontWeight="bold">+12V</text>
                          <text x="50" y="253" textAnchor="middle" fill="#58a6ff" fontSize="8" fontFamily="monospace" fontWeight="bold">0V / GND</text>

                          {/* 4. GATE DRIVER U1 & RESISTOR R1 */}
                          {/* Driver Block U1 */}
                          <g transform="translate(90, 190)">
                            <rect x="-24" y="-16" width="48" height="32" fill="#161b22" stroke={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#30363d'} strokeWidth="1.5" rx="4" />
                            <text x="0" y="-3" textAnchor="middle" fill="#58a6ff" fontSize="8" fontFamily="monospace" fontWeight="bold">U1 DRIVE</text>
                            <text x="0" y="9" textAnchor="middle" fill={isConduction ? '#3fb950' : '#8b949e'} fontSize="8" fontFamily="monospace">
                              {isPwmMode ? `PWM ${pwmDuty}%` : isConduction ? 'HIGH' : 'LOW'}
                            </text>
                          </g>

                          {/* Conductor from Driver U1 -> Resistor R1 */}
                          <line x1="114" y1="190" x2="135" y2="190" stroke={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#484f58'} strokeWidth="2" />

                          {/* Gate/Base Resistor R1 */}
                          <g transform="translate(150, 190)">
                            <rect x="-15" y="-8" width="30" height="16" fill="#161b22" stroke="#d2a8ff" strokeWidth="1.5" rx="2" />
                            <text x="0" y="3" textAnchor="middle" fill="#d2a8ff" fontSize="8" fontFamily="monospace" fontWeight="bold">R1</text>
                            <text x="0" y="-12" textAnchor="middle" fill="#e3b341" fontSize="8" fontFamily="monospace">{rGateText}</text>
                          </g>

                          {/* Conductor from Resistor R1 -> Gate Terminal */}
                          <line
                            x1="165"
                            y1="190"
                            x2="222"
                            y2="190"
                            stroke={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#484f58'}
                            strokeWidth="2"
                            strokeDasharray={isGateFault ? '3 3' : 'none'}
                          />

                          {/* Open Gate Fault Indicator */}
                          {isGateFault && (
                            <g transform="translate(193, 190)">
                              <circle cx="0" cy="0" r="7" fill="#da3633" />
                              <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">✕</text>
                            </g>
                          )}

                          {/* 5. LOAD (RL) & FREEWHEEL DIODE (D1) */}
                          {/* Load RL (Lamp / Resistor) */}
                          <g transform="translate(340, 88)">
                            <circle
                              cx="0"
                              cy="0"
                              r="16"
                              fill={isConduction ? '#f59e0b' : '#161b22'}
                              stroke={isConduction ? '#fbbf24' : '#484f58'}
                              strokeWidth="2"
                            />
                            <path
                              d="M -7 5 L -3 -4 L 0 3 L 3 -4 L 7 5"
                              fill="none"
                              stroke={isConduction ? '#ffffff' : '#8b949e'}
                              strokeWidth="1.5"
                            />
                            {isConduction && (
                              <g stroke="#fbbf24" strokeWidth="1.5">
                                <line x1="-22" y1="0" x2="-18" y2="0" />
                                <line x1="18" y1="0" x2="22" y2="0" />
                                <line x1="0" y1="-22" x2="0" y2="-18" />
                                <line x1="-15" y1="-15" x2="-12" y2="-12" />
                                <line x1="15" y1="-15" x2="12" y2="-12" />
                              </g>
                            )}
                            <text x="-24" y="-3" textAnchor="end" fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold">RL</text>
                            <text x="-24" y="9" textAnchor="end" fill="#8b949e" fontSize="8" fontFamily="monospace">12V 12Ω</text>
                            <text x="24" y="3" textAnchor="start" fill={isConduction ? '#3fb950' : '#8b949e'} fontSize="8" fontFamily="monospace" fontWeight="bold">
                              V_load = {vLoad}V
                            </text>
                          </g>

                          {/* Freewheel Diode D1 (In parallel across Load) */}
                          <g transform="translate(420, 88)">
                            {/* Cathode Top Line */}
                            <line x1="-10" y1="-10" x2="10" y2="-10" stroke="#e3b341" strokeWidth="2" />
                            {/* Anode Triangle pointing UP */}
                            <polygon points="0,-10 -10,10 10,10" fill="#161b22" stroke="#e3b341" strokeWidth="1.5" />
                            <line x1="0" y1="-10" x2="0" y2="-28" stroke={isConduction ? '#3fb950' : '#58a6ff'} strokeWidth="2" />
                            <line x1="0" y1="10" x2="0" y2="27" stroke={isConduction ? '#3fb950' : '#484f58'} strokeWidth="2" />
                            <text x="14" y="-2" textAnchor="start" fill="#e3b341" fontSize="8" fontFamily="monospace" fontWeight="bold">D1 (FWD)</text>
                            <text x="14" y="9" textAnchor="start" fill="#8b949e" fontSize="7" fontFamily="monospace">Freewheel</text>
                          </g>

                          {/* 6. AMMETER SENSOR A1 */}
                          <g transform="translate(295, 150)">
                            <circle cx="0" cy="0" r="10" fill="#161b22" stroke="#58a6ff" strokeWidth="1.5" />
                            <text x="0" y="3" textAnchor="middle" fill="#58a6ff" fontSize="9" fontFamily="monospace" fontWeight="bold">A1</text>
                            <text x="0" y="-13" textAnchor="middle" fill={isConduction ? '#3fb950' : '#8b949e'} fontSize="8" fontFamily="monospace" fontWeight="bold">
                              I = {currentVal.toFixed(1)} A
                            </text>
                          </g>

                          {/* 7. STANDARDIZED IEC 60617 TRANSISTOR SYMBOL Q1 */}
                          <g transform="translate(250, 190)">
                            {/* Outer Circle (IEC Standard) */}
                            <circle
                              cx="0"
                              cy="0"
                              r="24"
                              fill="#161b22"
                              stroke={isGateFault ? '#f85149' : isConduction ? '#3fb950' : '#8957e5'}
                              strokeWidth="2"
                            />

                            {/* Dynamic Symbol per transistorType */}
                            {(transistorType === 'mosfet' || transistorType === 'sic_mosfet' || transistorType === 'gan_hemt') && (
                              <g>
                                {/* Insulated Gate Line */}
                                <line x1="-12" y1="-14" x2="-12" y2="14" stroke="#ffffff" strokeWidth="2.5" />
                                
                                {/* 3 Broken Channel Segments (Enhancement) */}
                                <line x1="-6" y1="-14" x2="-6" y2="-6" stroke="#ffffff" strokeWidth="2.5" />
                                <line x1="-6" y1="-3" x2="-6" y2="3" stroke="#ffffff" strokeWidth="2.5" />
                                <line x1="-6" y1="6" x2="-6" y2="14" stroke="#ffffff" strokeWidth="2.5" />

                                {/* Drain (Top) Line */}
                                <line x1="-6" y1="-10" x2="8" y2="-10" stroke="#58a6ff" strokeWidth="2" />
                                <line x1="8" y1="-10" x2="8" y2="-24" stroke="#58a6ff" strokeWidth="2" />

                                {/* Source (Bottom) Line */}
                                <line x1="-6" y1="10" x2="8" y2="10" stroke="#3fb950" strokeWidth="2" />
                                <line x1="8" y1="10" x2="8" y2="24" stroke="#3fb950" strokeWidth="2" />

                                {/* Body Middle Line & Inward N-Channel Arrow */}
                                <line x1="-6" y1="0" x2="8" y2="0" stroke="#ffffff" strokeWidth="2" />
                                <line x1="8" y1="0" x2="8" y2="10" stroke="#ffffff" strokeWidth="2" />
                                <polygon points="-6,0 2,-4 2,4" fill="#3fb950" />

                                {/* Intrinsic Body Diode (Si/SiC MOSFET only; GaN HEMT has no PN body diode) */}
                                {transistorType !== 'gan_hemt' && (
                                  <g>
                                    <line x1="8" y1="-10" x2="15" y2="-10" stroke="#8b949e" strokeWidth="1" />
                                    <line x1="8" y1="10" x2="15" y2="10" stroke="#8b949e" strokeWidth="1" />
                                    <line x1="15" y1="-10" x2="15" y2="10" stroke="#8b949e" strokeWidth="1" />
                                    <polygon points="12,3 18,3 15,-3" fill="#e3b341" />
                                    <line x1="12" y1="-3" x2="18" y2="-3" stroke="#e3b341" strokeWidth="1.2" />
                                  </g>
                                )}
                                {/* Gate Pin Line */}
                                <line x1="-24" y1="0" x2="-12" y2="0" stroke="#d2a8ff" strokeWidth="2" />
                              </g>
                            )}

                            {transistorType === 'bjt' && (
                              <g>
                                {/* Base Vertical Bar */}
                                <line x1="-8" y1="-14" x2="-8" y2="14" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />

                                {/* Base Pin Line */}
                                <line x1="-24" y1="0" x2="-8" y2="0" stroke="#d2a8ff" strokeWidth="2" />

                                {/* Collector Line (Top) */}
                                <line x1="-8" y1="-8" x2="10" y2="-18" stroke="#58a6ff" strokeWidth="2" />
                                <line x1="10" y1="-18" x2="10" y2="-24" stroke="#58a6ff" strokeWidth="2" />

                                {/* Emitter Line (Bottom) */}
                                <line x1="-8" y1="8" x2="10" y2="18" stroke="#3fb950" strokeWidth="2" />
                                <line x1="10" y1="18" x2="10" y2="24" stroke="#3fb950" strokeWidth="2" />

                                {/* NPN Outward Emitter Arrow */}
                                <polygon points="10,18 0,11 4,21" fill="#3fb950" />
                              </g>
                            )}

                            {transistorType === 'igbt' && (
                              <g>
                                {/* Insulated Gate Line */}
                                <line x1="-12" y1="-14" x2="-12" y2="14" stroke="#ffffff" strokeWidth="2.5" />
                                {/* Collector/Base Plate Line */}
                                <line x1="-6" y1="-14" x2="-6" y2="14" stroke="#ffffff" strokeWidth="2.5" />

                                {/* Gate Pin Line */}
                                <line x1="-24" y1="0" x2="-12" y2="0" stroke="#d2a8ff" strokeWidth="2" />

                                {/* Collector Line (Top) */}
                                <line x1="-6" y1="-8" x2="10" y2="-18" stroke="#58a6ff" strokeWidth="2" />
                                <line x1="10" y1="-18" x2="10" y2="-24" stroke="#58a6ff" strokeWidth="2" />

                                {/* Emitter Line (Bottom) */}
                                <line x1="-6" y1="8" x2="10" y2="18" stroke="#3fb950" strokeWidth="2" />
                                <line x1="10" y1="18" x2="10" y2="24" stroke="#3fb950" strokeWidth="2" />

                                {/* Outward Arrow on Emitter Line */}
                                <polygon points="10,18 0,11 4,21" fill="#3fb950" />
                              </g>
                            )}
                          </g>

                          {/* 9. GROUND / 0V RETURN SYMBOL */}
                          <g transform="translate(250, 245)">
                            <line x1="-14" y1="0" x2="14" y2="0" stroke="#8b949e" strokeWidth="2.5" />
                            <line x1="-9" y1="4" x2="9" y2="4" stroke="#8b949e" strokeWidth="2" />
                            <line x1="-4" y1="8" x2="4" y2="8" stroke="#8b949e" strokeWidth="1.5" />
                            <text x="0" y="18" textAnchor="middle" fill="#8b949e" fontSize="7" fontFamily="monospace">0V / GND</text>
                          </g>

                          {/* 10. ANIMATED CURRENT FLOW & FREEWHEELING LOOPS (Rec 1, 2, 4, 9) */}
                          {(() => {
                            // Main Conduction Loop through Q1
                            const transistorLoop = [
                              { x1: 50, y1: 130, x2: 50, y2: 60 },
                              { x1: 50, y1: 60, x2: 340, y2: 60 },
                              { x1: 340, y1: 60, x2: 340, y2: 150 },
                              { x1: 340, y1: 150, x2: 250, y2: 150 },
                              { x1: 250, y1: 150, x2: 250, y2: 240 },
                              { x1: 250, y1: 240, x2: 50, y2: 240 },
                              { x1: 50, y1: 240, x2: 50, y2: 130 },
                            ];

                            // Freewheeling Loop through Flyback Diode D1: Load bottom (340, 150) -> D1 Anode (420, 150) -> D1 Cathode (420, 60) -> Load Top (340, 60) -> Load bottom (340, 150)
                            const fwdLoop = [
                              { x1: 340, y1: 150, x2: 420, y2: 150 },
                              { x1: 420, y1: 150, x2: 420, y2: 60 },
                              { x1: 420, y1: 60, x2: 340, y2: 60 },
                              { x1: 340, y1: 60, x2: 340, y2: 150 },
                            ];

                            const isFreewheeling = !isConduction && isPwmMode;

                            const rawSegments = isFreewheeling ? fwdLoop : transistorLoop;
                            const segments = currentVectorMode === 'electron'
                              ? [...rawSegments].reverse().map(s => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                              : rawSegments;

                            let totalLength = 0;
                            const segLengths = segments.map((s) => {
                              const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                              totalLength += len;
                              return len;
                            });

                            const count = isFreewheeling ? 5 : 9;
                            const color = currentVectorMode === 'electron' ? '#38bdf8' : (isFreewheeling ? '#e3b341' : '#3fb950');
                            const speed = isConduction ? 1.4 : (isFreewheeling ? 1.8 : 0);
                            const opacity = (isConduction || isFreewheeling) ? 0.95 : 0.28;

                            return (
                              <g opacity={opacity} className="transition-opacity duration-300">
                                {Array.from({ length: count }).map((_, i) => {
                                  const pNorm = ((time * speed + i / count) % 1 + 1) % 1;
                                  let targetDist = pNorm * totalLength;
                                  let curX = segments[0].x1;
                                  let curY = segments[0].y1;

                                  for (let j = 0; j < segments.length; j++) {
                                    const segLen = segLengths[j];
                                    if (targetDist <= segLen) {
                                      const frac = segLen > 0 ? targetDist / segLen : 0;
                                      curX = segments[j].x1 + frac * (segments[j].x2 - segments[j].x1);
                                      curY = segments[j].y1 + frac * (segments[j].y2 - segments[j].y1);
                                      break;
                                    }
                                    targetDist -= segLen;
                                  }

                                  return (
                                    <g key={i} transform={`translate(${curX}, ${curY})`}>
                                      <circle cx="0" cy="0" r="3.5" fill={color} filter={(isConduction || isFreewheeling) ? 'url(#glow-green)' : undefined} />
                                      {currentVectorMode === 'electron' && (
                                        <text x="0" y="2.5" textAnchor="middle" fill="#040812" fontSize="5" fontWeight="black">
                                          e⁻
                                        </text>
                                      )}
                                    </g>
                                  );
                                })}

                                {/* Direction indicators */}
                                {isConduction && (
                                  currentVectorMode === 'conventional' ? (
                                    <g fill="#3fb950" opacity="0.8">
                                      <polygon points="180,60 174,56 174,64" />
                                      <polygon points="340,110 336,104 344,104" />
                                      <polygon points="250,215 246,209 254,209" />
                                    </g>
                                  ) : (
                                    <g fill="#38bdf8" opacity="0.8">
                                      <polygon points="180,60 186,56 186,64" />
                                      <polygon points="340,110 336,116 344,116" />
                                      <polygon points="250,215 246,221 254,221" />
                                    </g>
                                  )
                                )}

                                {isFreewheeling && (
                                  <g fill="#e3b341" opacity="0.9">
                                    <polygon points="420,105 424,109 416,109" />
                                    <text x="432" y="108" fill="#e3b341" fontSize="7" fontFamily="monospace" fontWeight="bold">FREEWHEELING</text>
                                  </g>
                                )}
                              </g>
                            );
                          })()}

                          {/* 11. EDUCATIONAL ANNOTATION BADGES */}
                          <g opacity="0.85">
                            <text x="50" y="158" textAnchor="middle" fill="#58a6ff" fontSize="7" fontFamily="monospace">① DC Source</text>
                            <text x="90" y="215" textAnchor="middle" fill="#58a6ff" fontSize="7" fontFamily="monospace">② Drive Unit</text>
                            <text x="250" y="263" textAnchor="middle" fill="#3fb950" fontSize="7" fontFamily="monospace">③ Switch Q1</text>
                            <text x="340" y="48" textAnchor="middle" fill="#fbbf24" fontSize="7" fontFamily="monospace">④ Load RL</text>
                            <text x="420" y="48" textAnchor="middle" fill="#e3b341" fontSize="7" fontFamily="monospace">⑤ FWD D1</text>
                          </g>
                        </g>
                      );
                    })()}
                  </g>
                )}
            </g>
          )}

              {activeTopic === 'scr' && (() => {
                const scrTheta = (time * 3.5) % (2 * Math.PI);
                const scrDeg = (scrTheta * 180) / Math.PI;
                const isPosHalf = scrDeg < 180;
                const isTriggered = scrGatePulse || scrGateCurrent >= 35;
                const phaseFired = isPosHalf && scrDeg >= scrFiringAlpha && (scrLatched || isTriggered);
                const isConducting = scrFault === 'scr_short' || (scrFault === 'dv_dt' && isPosHalf && !scrSnubber) || (scrFault !== 'gate_open' && phaseFired);
                const instVin = Math.sin(scrTheta) * scrAnodeVin * Math.SQRT2;
                const anodeCurrent = isConducting ? Math.max(0, (Math.abs(instVin) - 1.4) / Math.max(1, scrLoadRes)) : 0;
                const vakVal = isConducting ? 1.40 : instVin;
                const holdingCurrent = 0.040; // 40mA

                let activeStateIndex = 0; // 0: Forward Blocking, 1: Gate Triggered, 2: Forward Conduction, 3: Current < IH, 4: OFF / Reverse Blocking
                let activeStateTitle = "FORWARD BLOCKING";
                let activeStateDesc = `SCR is forward biased (θ=${scrDeg.toFixed(0)}° < α=${scrFiringAlpha}°), blocking line voltage.`;

                if (scrFault === 'gate_open') {
                  activeStateIndex = 4;
                  activeStateTitle = "OFF (GATE OPEN FAULT)";
                  activeStateDesc = "Gate control line is open-circuited. Trigger pulses cannot reach the SCR gate terminal.";
                } else if (!isPosHalf && scrFault !== 'scr_short') {
                  activeStateIndex = 4;
                  activeStateTitle = "REVERSE BLOCKING (NATURAL COMMUTATION)";
                  activeStateDesc = `AC line reversed (θ=${scrDeg.toFixed(0)}° > 180°); SCR naturally commutated OFF.`;
                } else if (isConducting && anodeCurrent >= holdingCurrent) {
                  activeStateIndex = 2;
                  activeStateTitle = "FORWARD CONDUCTION";
                  activeStateDesc = `SCR latched ON at α=${scrFiringAlpha}° (θ=${scrDeg.toFixed(0)}°); IA=${anodeCurrent.toFixed(2)}A > IH (40mA).`;
                } else if (isConducting && anodeCurrent < holdingCurrent) {
                  activeStateIndex = 3;
                  activeStateTitle = "CURRENT BELOW HOLDING CURRENT";
                  activeStateDesc = "Anode current IA fell below holding current IH (40mA), turning SCR OFF.";
                } else if (!isConducting && isTriggered && isPosHalf && Math.abs(scrDeg - scrFiringAlpha) <= 12) {
                  activeStateIndex = 1;
                  activeStateTitle = "GATE TRIGGERED";
                  activeStateDesc = "Gate pulse IG >= 35mA initiating PNPN regenerative latch.";
                }

                return (
                  <g>
                    {/* Header Banner */}
                    <text x="250" y="20" textAnchor="middle" fill="#e3b341" fontSize="11" fontFamily="monospace" fontWeight="bold">
                      EDUCATIONAL SCR THYRISTOR CIRCUIT (IEC-Style Schematic)
                    </text>

                    {/* 1. SCR OPERATING-STATE FLOW INDICATOR BAR */}
                    <g transform="translate(20, 28)">
                      <rect x="0" y="0" width="460" height="28" fill="#161b22" stroke="#30363d" strokeWidth="1" rx="5" />
                      
                      {/* State 0: FORWARD BLOCKING */}
                      <rect x="3" y="3" width="88" height="14" fill={activeStateIndex === 0 ? '#d97706' : '#0d1117'} rx="3" />
                      <text x="47" y="13" textAnchor="middle" fill={activeStateIndex === 0 ? '#ffffff' : '#8b949e'} fontSize="6.5" fontFamily="monospace" fontWeight="bold">1. FWD BLOCKING</text>

                      {/* State 1: GATE TRIGGERED */}
                      <rect x="94" y="3" width="88" height="14" fill={activeStateIndex === 1 ? '#2563eb' : '#0d1117'} rx="3" />
                      <text x="138" y="13" textAnchor="middle" fill={activeStateIndex === 1 ? '#ffffff' : '#8b949e'} fontSize="6.5" fontFamily="monospace" fontWeight="bold">2. TRIGGERED</text>

                      {/* State 2: FORWARD CONDUCTION */}
                      <rect x="185" y="3" width="88" height="14" fill={activeStateIndex === 2 ? '#238636' : '#0d1117'} rx="3" />
                      <text x="229" y="13" textAnchor="middle" fill={activeStateIndex === 2 ? '#ffffff' : '#8b949e'} fontSize="6.5" fontFamily="monospace" fontWeight="bold">3. CONDUCTION</text>

                      {/* State 3: CURRENT < IH */}
                      <rect x="276" y="3" width="88" height="14" fill={activeStateIndex === 3 ? '#da3633' : '#0d1117'} rx="3" />
                      <text x="320" y="13" textAnchor="middle" fill={activeStateIndex === 3 ? '#ffffff' : '#8b949e'} fontSize="6.5" fontFamily="monospace" fontWeight="bold">4. IA &lt; IH (TURN-OFF)</text>

                      {/* State 4: OFF */}
                      <rect x="367" y="3" width="88" height="14" fill={activeStateIndex === 4 ? '#6e7681' : '#0d1117'} rx="3" />
                      <text x="411" y="13" textAnchor="middle" fill={activeStateIndex === 4 ? '#ffffff' : '#8b949e'} fontSize="6.5" fontFamily="monospace" fontWeight="bold">5. OFF</text>

                      {/* Active State Description */}
                      <text x="230" y="24" textAnchor="middle" fill="#d2a8ff" fontSize="7" fontFamily="monospace">
                        State: {activeStateTitle} — {activeStateDesc}
                      </text>
                    </g>

                    {/* IEC 60617 SCR Symbol Q1 (Anode at X=210, Cathode at X=250) */}
                    <g transform="translate(230, 135)">
                      <polygon points="-20,-20 -20,20 20,0" fill={isConducting ? '#238636' : '#161b22'} stroke={isConducting ? '#3fb950' : '#e3b341'} strokeWidth="3" />
                      <line x1="20" y1="-20" x2="20" y2="20" stroke={isConducting ? '#3fb950' : '#e3b341'} strokeWidth="3" />
                      {/* Gate Pin */}
                      <line x1="12" y1="7" x2="-10" y2="29" stroke={isTriggered && isPosHalf ? '#f85149' : '#e3b341'} strokeWidth="2.5" />
                      <text x="-24" y="-6" textAnchor="end" fill="#8b949e" fontSize="8.5" fontFamily="monospace" fontWeight="bold">A</text>
                      <text x="24" y="-6" textAnchor="start" fill="#8b949e" fontSize="8.5" fontFamily="monospace" fontWeight="bold">K</text>
                      <text x="-16" y="40" fill="#f85149" fontSize="9.5" fontFamily="monospace" fontWeight="bold">G (Ig)</text>
                      <text x="0" y="-27" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">Q1: SCR 25A</text>
                    </g>

                    {/* Parallel RC dv/dt Snubber Network (when enabled) */}
                    {scrSnubber && (
                      <g transform="translate(230, 195)">
                        <path d="M -35 -60 L -35 0 L -22 0" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
                        <rect x="-22" y="-6" width="18" height="12" fill="#0d1117" stroke="#38bdf8" strokeWidth="1.5" rx="2" />
                        <line x1="-4" y1="0" x2="6" y2="0" stroke="#38bdf8" strokeWidth="1.5" />
                        <line x1="6" y1="-8" x2="6" y2="8" stroke="#38bdf8" strokeWidth="2" />
                        <line x1="11" y1="-8" x2="11" y2="8" stroke="#38bdf8" strokeWidth="2" />
                        <path d="M 11 0 L 35 0 L 35 -60" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
                        <text x="0" y="18" textAnchor="middle" fill="#38bdf8" fontSize="7.5" fontFamily="monospace" fontWeight="bold">RC Snubber (dv/dt)</text>
                      </g>
                    )}

                    {/* Power Source Circle V1 at (80, 135) */}
                    <circle cx="80" cy="135" r="20" fill="#161b22" stroke={isPosHalf ? '#58a6ff' : '#f59e0b'} strokeWidth="2.5" />
                    <text x="80" y="139" textAnchor="middle" fill="#58a6ff" fontSize="10" fontFamily="monospace" fontWeight="bold">{scrAnodeVin}V</text>
                    <text x="54" y="122" textAnchor="middle" fill={isPosHalf ? '#3fb950' : '#f59e0b'} fontSize="10" fontFamily="monospace" fontWeight="bold">{isPosHalf ? '+' : '−'}</text>
                    <text x="54" y="154" textAnchor="middle" fill={isPosHalf ? '#f59e0b' : '#3fb950'} fontSize="10" fontFamily="monospace" fontWeight="bold">{isPosHalf ? '−' : '+'}</text>
                    <text x="80" y="110" textAnchor="middle" fill="#8b949e" fontSize="8" fontFamily="monospace">V1 AC ({scrDeg.toFixed(0)}°)</text>

                    {/* Forward Conductors */}
                    <path d="M 100 135 L 210 135" stroke={isConducting ? '#3fb950' : '#58a6ff'} strokeWidth="3" fill="none" />
                    <path d="M 250 135 L 370 135 L 370 190" stroke={isConducting ? '#3fb950' : '#484f58'} strokeWidth="3" fill="none" />

                    {/* Junction Nodes */}
                    <circle cx="100" cy="135" r="3.5" fill="#58a6ff" />
                    <circle cx="210" cy="135" r="3.5" fill={isConducting ? '#3fb950' : '#58a6ff'} />
                    <circle cx="250" cy="135" r="3.5" fill={isConducting ? '#3fb950' : '#484f58'} />
                    <circle cx="370" cy="135" r="3.5" fill={isConducting ? '#3fb950' : '#484f58'} />

                    {/* Load Resistor Rl (355, 190 to 385, 250) */}
                    <rect x="355" y="190" width="30" height="55" fill="#161b22" stroke={isConducting ? '#3fb950' : '#e3b341'} strokeWidth="2.5" rx="4" />
                    <text x="370" y="222" textAnchor="middle" fill={isConducting ? '#3fb950' : '#e3b341'} fontSize="10" fontFamily="monospace" fontWeight="bold">Rl={scrLoadRes}Ω</text>

                    {/* Return Loop Conductor */}
                    <path d="M 370 245 L 370 270 L 80 270 L 80 155" stroke={isConducting ? '#3fb950' : '#484f58'} strokeWidth="3" fill="none" />
                    <circle cx="370" cy="245" r="3.5" fill={isConducting ? '#3fb950' : '#484f58'} />
                    <circle cx="370" cy="270" r="3.5" fill={isConducting ? '#3fb950' : '#484f58'} />
                    <circle cx="80" cy="270" r="3.5" fill={isConducting ? '#3fb950' : '#484f58'} />
                    <circle cx="80" cy="155" r="3.5" fill={isConducting ? '#3fb950' : '#484f58'} />

                    {/* 2. ELECTRICAL MEASUREMENT MARKERS */}
                    {/* VAK Probe */}
                    <g transform="translate(230, 80)">
                      <rect x="-35" y="-8" width="70" height="15" fill="#161b22" stroke="#e3b341" strokeWidth="1" rx="3" />
                      <text x="0" y="3" textAnchor="middle" fill="#e3b341" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                        VAK = {vakVal.toFixed(1)}V
                      </text>
                    </g>

                    {/* IA Probe */}
                    <g transform="translate(155, 120)">
                      <rect x="-30" y="-8" width="60" height="15" fill="#161b22" stroke="#3fb950" strokeWidth="1" rx="3" />
                      <text x="0" y="3" textAnchor="middle" fill="#3fb950" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                        IA = {anodeCurrent.toFixed(2)}A
                      </text>
                    </g>

                    {/* IG Probe */}
                    <g transform="translate(195, 175)">
                      <rect x="-28" y="-8" width="56" height="15" fill="#161b22" stroke="#f85149" strokeWidth="1" rx="3" />
                      <text x="0" y="3" textAnchor="middle" fill="#f85149" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                        IG = {scrGateCurrent}mA
                      </text>
                    </g>

                    {/* IL Probe */}
                    <g transform="translate(415, 220)">
                      <rect x="-28" y="-8" width="56" height="15" fill="#161b22" stroke="#58a6ff" strokeWidth="1" rx="3" />
                      <text x="0" y="3" textAnchor="middle" fill="#58a6ff" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                        IL = {anodeCurrent.toFixed(2)}A
                      </text>
                    </g>

                    {/* VTM Probe */}
                    <g transform="translate(285, 155)">
                      <rect x="-28" y="-8" width="56" height="15" fill="#161b22" stroke="#d2a8ff" strokeWidth="1" rx="3" />
                      <text x="0" y="3" textAnchor="middle" fill="#d2a8ff" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                        VTM = 1.40V
                      </text>
                    </g>

                    {/* Animated Current Dots with Vector Mode Support (Conventional vs Electron Journey) */}
                    {(() => {
                      // SCR Circuit loop: Source (80, 135) -> Ammeter to Anode (80, 135 -> 230, 135) -> Cathode (250, 135 -> 370, 135) -> Load (370, 135 -> 370, 270) -> Return to Source (370, 270 -> 80, 270 -> 80, 155)
                      const scrLoopSegments = [
                        { x1: 80, y1: 135, x2: 230, y2: 135 },
                        { x1: 230, y1: 135, x2: 370, y2: 135 },
                        { x1: 370, y1: 135, x2: 370, y2: 270 },
                        { x1: 370, y1: 270, x2: 80, y2: 270 },
                        { x1: 80, y1: 270, x2: 80, y2: 155 },
                      ];

                      const segments = currentVectorMode === 'electron'
                        ? [...scrLoopSegments].reverse().map(s => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                        : scrLoopSegments;

                      let totalLength = 0;
                      const segLengths = segments.map((s) => {
                        const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                        totalLength += len;
                        return len;
                      });

                      const count = 9;
                      const color = currentVectorMode === 'electron' ? '#38bdf8' : '#3fb950';
                      const speed = isConducting ? 1.3 : 0;
                      const opacity = isConducting ? 0.95 : 0.28;

                      return (
                        <g opacity={opacity} className="transition-opacity duration-300">
                          {Array.from({ length: count }).map((_, i) => {
                            const pNorm = ((time * speed + i / count) % 1 + 1) % 1;
                            let targetDist = pNorm * totalLength;
                            let curX = segments[0].x1;
                            let curY = segments[0].y1;

                            for (let j = 0; j < segments.length; j++) {
                              const segLen = segLengths[j];
                              if (targetDist <= segLen) {
                                const frac = segLen > 0 ? targetDist / segLen : 0;
                                curX = segments[j].x1 + frac * (segments[j].x2 - segments[j].x1);
                                curY = segments[j].y1 + frac * (segments[j].y2 - segments[j].y1);
                                break;
                              }
                              targetDist -= segLen;
                            }

                            return (
                              <g key={i} transform={`translate(${curX}, ${curY})`}>
                                <circle cx="0" cy="0" r="3.5" fill={color} filter={isConducting ? 'url(#glow-green)' : undefined} />
                                {currentVectorMode === 'electron' && (
                                  <text x="0" y="2.5" textAnchor="middle" fill="#040812" fontSize="5" fontWeight="black">
                                    e⁻
                                  </text>
                                )}
                              </g>
                            );
                          })}
                        </g>
                      );
                    })()}
                  </g>
                );
              })()}

              {activeTopic === 'controlled' && (
                <g>
                  <text x="250" y="20" textAnchor="middle" fill="#3fb950" fontSize="12" fontFamily="monospace" fontWeight="bold">
                    {ctrlRectType === '1ph_half'
                      ? '1-PHASE HALF-WAVE CONTROLLED SCR RECTIFIER'
                      : ctrlRectType === '1ph_full'
                      ? '1-PHASE FULL-BRIDGE (4-SCR) CONTROLLED RECTIFIER'
                      : '3-PHASE 6-PULSE SCR BRIDGE RECTIFIER (GRAETZ)'}
                  </text>

                  {/* Active Firing SCR Leg Calculation (phase-shifted by firingAngle alpha) */}
                  {(() => {
                    const alphaOffset = firingAngle / 60;
                    const seqIndex = ((Math.floor((time * 2 - alphaOffset) % 6)) + 6) % 6;
                    // Real 3-Phase Graetz Bridge legs: Leg 0 = T1/T4 (L1), Leg 1 = T3/T6 (L2), Leg 2 = T5/T2 (L3)
                    const seqPairs = [
                      { pair: 'T1 + T6', vline: 'Vab (L1 → L2)', top: 0, bot: 1 },
                      { pair: 'T1 + T2', vline: 'Vac (L1 → L3)', top: 0, bot: 2 },
                      { pair: 'T3 + T2', vline: 'Vbc (L2 → L3)', top: 1, bot: 2 },
                      { pair: 'T3 + T4', vline: 'Vba (L2 → L1)', top: 1, bot: 0 },
                      { pair: 'T5 + T4', vline: 'Vca (L3 → L1)', top: 2, bot: 0 },
                      { pair: 'T5 + T6', vline: 'Vcb (L3 → L2)', top: 2, bot: 1 },
                    ];
                    const activeSeq = seqPairs[seqIndex];
                    const vdcEst = ctrlRectType === '3ph_6pulse'
                      ? ((3 * Math.SQRT2 * 415 / Math.PI) * Math.cos((firingAngle * Math.PI) / 180))
                      : ctrlRectType === '1ph_full'
                      ? ((2 * Math.SQRT2 * 230 / Math.PI) * (ctrlHasFwd ? (1 + Math.cos((firingAngle * Math.PI) / 180)) / 2 : Math.cos((firingAngle * Math.PI) / 180)))
                      : ((Math.SQRT2 * 230 / (2 * Math.PI)) * (1 + Math.cos((firingAngle * Math.PI) / 180)));

                    const theta1Ph = (time * 3.5) % (2 * Math.PI);
                    const deg1Ph = (theta1Ph * 180) / Math.PI;
                    const is1PhPos = deg1Ph < 180;
                    const is1PhHalfOn = is1PhPos && deg1Ph >= firingAngle;
                    const is1PhFullPosOn = is1PhPos && deg1Ph >= firingAngle;
                    const is1PhFullNegOn = !is1PhPos && (deg1Ph - 180) >= firingAngle;

                    // Helper to render an IEC 60617 Thyristor (SCR) pointing UPWARD (Anode bottom, Cathode top)
                    const renderScrVertical = (cx: number, cy: number, label: string, active: boolean) => (
                      <g transform={`translate(${cx}, ${cy})`}>
                        <polygon
                          points="-11,11 11,11 0,-11"
                          fill={active ? '#238636' : '#161b22'}
                          stroke={active ? '#3fb950' : '#484f58'}
                          strokeWidth="2.2"
                          filter={active ? 'url(#glow-green)' : undefined}
                        />
                        <line x1="-11" y1="-11" x2="11" y2="-11" stroke={active ? '#3fb950' : '#484f58'} strokeWidth="2.5" />
                        {/* Gate Trigger Pin */}
                        <line x1="-6" y1="6" x2="-17" y2="14" stroke={active ? '#f85149' : '#e3b341'} strokeWidth="2" />
                        <text x="-19" y="17" textAnchor="end" fill={active ? '#f85149' : '#8b949e'} fontSize="7" fontFamily="monospace" fontWeight="bold">G</text>
                        <text x="14" y="4" textAnchor="start" fill={active ? '#ffffff' : '#8b949e'} fontSize="9.5" fontFamily="monospace" fontWeight="bold">{label}</text>
                      </g>
                    );

                    const renderParticles = (loopPts: { x1: number; y1: number; x2: number; y2: number }[], speed = 1.4, active = true) => {
                      const segments = currentVectorMode === 'electron'
                        ? [...loopPts].reverse().map(s => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                        : loopPts;
                      let totalLength = 0;
                      const segLengths = segments.map((s) => {
                        const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                        totalLength += len;
                        return len;
                      });
                      const count = 9;
                      const color = currentVectorMode === 'electron' ? '#38bdf8' : '#3fb950';
                      return (
                        <g opacity={active ? 0.95 : 0.2}>
                          {Array.from({ length: count }).map((_, i) => {
                            const pNorm = ((time * (active ? speed : 0) + i / count) % 1 + 1) % 1;
                            let targetDist = pNorm * totalLength;
                            let curX = segments[0].x1;
                            let curY = segments[0].y1;
                            for (let j = 0; j < segments.length; j++) {
                              const segLen = segLengths[j];
                              if (targetDist <= segLen) {
                                const frac = segLen > 0 ? targetDist / segLen : 0;
                                curX = segments[j].x1 + frac * (segments[j].x2 - segments[j].x1);
                                curY = segments[j].y1 + frac * (segments[j].y2 - segments[j].y1);
                                break;
                              }
                              targetDist -= segLen;
                            }
                            return (
                              <g key={i} transform={`translate(${curX}, ${curY})`}>
                                <circle cx="0" cy="0" r="3.2" fill={color} filter={active ? 'url(#glow-green)' : undefined} />
                                {currentVectorMode === 'electron' && (
                                  <text x="0" y="2.2" textAnchor="middle" fill="#040812" fontSize="4.8" fontWeight="black">e⁻</text>
                                )}
                              </g>
                            );
                          })}
                        </g>
                      );
                    };

                    const renderLoadAndFwd = (loadX: number, topY: number, botY: number) => (
                      <g>
                        {/* Freewheeling Diode D_fw cleanly placed at loadX - 42 */}
                        {ctrlHasFwd && (
                          <g transform={`translate(${loadX - 42}, ${(topY + botY) / 2})`}>
                            <line x1="0" y1={topY - (topY + botY) / 2} x2="0" y2="-11" stroke="#38bdf8" strokeWidth="2" />
                            <line x1="0" y1="11" x2="0" y2={botY - (topY + botY) / 2} stroke="#38bdf8" strokeWidth="2" />
                            <circle cx="0" cy={topY - (topY + botY) / 2} r="3" fill="#38bdf8" />
                            <circle cx="0" cy={botY - (topY + botY) / 2} r="3" fill="#38bdf8" />
                            <polygon points="-9,10 9,10 0,-10" fill="#0d1117" stroke="#38bdf8" strokeWidth="2" />
                            <line x1="-9" y1="-10" x2="9" y2="-10" stroke="#38bdf8" strokeWidth="2.5" />
                            <text x="-12" y="3" textAnchor="end" fill="#38bdf8" fontSize="8" fontFamily="monospace" fontWeight="bold">D_fw</text>
                          </g>
                        )}
                        {/* Load (R / RL / RLE) */}
                        <g transform={`translate(${loadX}, ${(topY + botY) / 2})`}>
                          <line x1="0" y1={topY - (topY + botY) / 2} x2="0" y2="-28" stroke="#3fb950" strokeWidth="2.5" />
                          <rect x="-11" y="-28" width="22" height="32" fill="#161b22" stroke="#e3b341" strokeWidth="2" rx="3" />
                          {(ctrlLoadType === 'rl' || ctrlLoadType === 'rle') && (
                            <path d="M 0 4 C 8 4, 8 12, 0 12 C 8 12, 8 20, 0 20 C 8 20, 8 28, 0 28" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
                          )}
                          {ctrlLoadType === 'rle' && (
                            <g transform="translate(0, 38)">
                              <line x1="-10" y1="-4" x2="10" y2="-4" stroke="#f59e0b" strokeWidth="2.5" />
                              <line x1="-5" y1="2" x2="5" y2="2" stroke="#f59e0b" strokeWidth="2" />
                            </g>
                          )}
                          <line x1="0" y1={ctrlLoadType === 'rle' ? 42 : ctrlLoadType === 'rl' ? 28 : 4} x2="0" y2={botY - (topY + botY) / 2} stroke="#3fb950" strokeWidth="2.5" />
                          <text x="15" y="-10" fill="#e3b341" fontSize="9" fontFamily="monospace" fontWeight="bold">{ctrlLoadType.toUpperCase()} Load</text>
                          <text x="15" y="4" fill="#38bdf8" fontSize="8.5" fontFamily="monospace" fontWeight="bold">Idc={ctrlLoadCurrent}A</text>
                          <text x="15" y="18" fill="#3fb950" fontSize="8.5" fontFamily="monospace">Vdc={vdcEst.toFixed(1)}V</text>
                        </g>
                      </g>
                    );

                    if (ctrlRectType === '1ph_half') {
                      const loop1Ph = [
                        { x1: 70, y1: 105, x2: 70, y2: 52 },
                        { x1: 70, y1: 52, x2: 430, y2: 52 },
                        { x1: 430, y1: 52, x2: 430, y2: 198 },
                        { x1: 430, y1: 198, x2: 70, y2: 198 },
                        { x1: 70, y1: 198, x2: 70, y2: 145 },
                      ];
                      return (
                        <g>
                          <g transform="translate(70, 125)">
                            <circle cx="0" cy="0" r="20" fill="#161b22" stroke="#58a6ff" strokeWidth="2.5" />
                            <path d="M -8 0 Q -4 -8 0 0 T 8 0" fill="none" stroke="#58a6ff" strokeWidth="2" />
                            <text x="-26" y="-12" fill={is1PhPos ? '#3fb950' : '#f59e0b'} fontSize="10" fontFamily="monospace" fontWeight="bold">{is1PhPos ? '+' : '−'}</text>
                            <text x="-26" y="18" fill={is1PhPos ? '#f59e0b' : '#3fb950'} fontSize="10" fontFamily="monospace" fontWeight="bold">{is1PhPos ? '−' : '+'}</text>
                            <text x="0" y="34" textAnchor="middle" fill="#58a6ff" fontSize="9.5" fontFamily="monospace" fontWeight="bold">230V AC</text>
                          </g>
                          <path d="M 70 105 L 70 52 L 210 52" stroke={is1PhHalfOn ? '#3fb950' : '#58a6ff'} strokeWidth="2.5" fill="none" />
                          <path d="M 240 52 L 430 52" stroke={is1PhHalfOn ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                          <path d="M 430 198 L 70 198 L 70 145" stroke={is1PhHalfOn ? '#3fb950' : '#484f58'} strokeWidth="2.5" fill="none" />
                          <g transform="translate(225, 52) rotate(90)">
                            {renderScrVertical(0, 0, 'T1', is1PhHalfOn)}
                          </g>
                          {renderLoadAndFwd(430, 52, 198)}
                          {renderParticles(loop1Ph, 1.3, is1PhHalfOn)}
                          <g transform="translate(140, 220)">
                            <rect x="0" y="0" width="280" height="36" fill="#0d1117" stroke="#3fb950" strokeWidth="1.5" rx="6" />
                            <text x="140" y="15" textAnchor="middle" fill="#3fb950" fontSize="10" fontFamily="monospace" fontWeight="bold">
                              {is1PhHalfOn ? `T1 CONDUCTING (θ=${deg1Ph.toFixed(0)}° ≥ α=${firingAngle}°)` : is1PhPos ? `FWD BLOCKING (θ=${deg1Ph.toFixed(0)}° < α=${firingAngle}°)` : 'REVERSE BLOCKING (Negative Half-Cycle)'}
                            </text>
                            <text x="140" y="28" textAnchor="middle" fill="#8b949e" fontSize="8.5" fontFamily="monospace">Firing Angle α = {firingAngle}° • Vdc = {vdcEst.toFixed(1)}V</text>
                          </g>
                        </g>
                      );
                    }

                    if (ctrlRectType === '1ph_full') {
                      const activePair1Ph = is1PhFullPosOn ? 'T1 + T2' : is1PhFullNegOn ? 'T3 + T4' : 'BLOCKING';
                      const loopFullPos = [
                        { x1: 70, y1: 100, x2: 205, y2: 100 },
                        { x1: 205, y1: 100, x2: 205, y2: 50 },
                        { x1: 205, y1: 50, x2: 430, y2: 50 },
                        { x1: 430, y1: 50, x2: 430, y2: 200 },
                        { x1: 430, y1: 200, x2: 295, y2: 200 },
                        { x1: 295, y1: 200, x2: 295, y2: 145 },
                        { x1: 295, y1: 145, x2: 70, y2: 145 },
                      ];
                      const loopFullNeg = [
                        { x1: 70, y1: 145, x2: 295, y2: 145 },
                        { x1: 295, y1: 145, x2: 295, y2: 50 },
                        { x1: 295, y1: 50, x2: 430, y2: 50 },
                        { x1: 430, y1: 50, x2: 430, y2: 200 },
                        { x1: 430, y1: 200, x2: 205, y2: 200 },
                        { x1: 205, y1: 200, x2: 205, y2: 100 },
                        { x1: 205, y1: 100, x2: 70, y2: 100 },
                      ];
                      return (
                        <g>
                          <g transform="translate(70, 122.5)">
                            <circle cx="0" cy="0" r="20" fill="#161b22" stroke="#58a6ff" strokeWidth="2.5" />
                            <path d="M -8 0 Q -4 -8 0 0 T 8 0" fill="none" stroke="#58a6ff" strokeWidth="2" />
                            <text x="0" y="34" textAnchor="middle" fill="#58a6ff" fontSize="9.5" fontFamily="monospace" fontWeight="bold">230V AC</text>
                          </g>
                          {/* AC Lines to Leg A (x=205, y=100) and Leg B (x=295, y=145) */}
                          <path d="M 70 102 L 70 100 L 205 100" stroke="#f85149" strokeWidth="2.5" fill="none" />
                          <path d="M 70 142 L 70 145 L 295 145" stroke="#58a6ff" strokeWidth="2.5" fill="none" />
                          <circle cx="205" cy="100" r="3.5" fill="#f85149" />
                          <circle cx="295" cy="145" r="3.5" fill="#58a6ff" />
                          {/* Continuous Vertical Bridge Legs */}
                          <line x1="205" y1="50" x2="205" y2="200" stroke={is1PhFullPosOn || is1PhFullNegOn ? '#3fb950' : '#484f58'} strokeWidth="2.5" />
                          <line x1="295" y1="50" x2="295" y2="200" stroke={is1PhFullPosOn || is1PhFullNegOn ? '#3fb950' : '#484f58'} strokeWidth="2.5" />
                          {/* DC+ and DC- Rails */}
                          <line x1="205" y1="50" x2="430" y2="50" stroke="#3fb950" strokeWidth="2.5" />
                          <text x="195" y="54" textAnchor="end" fill="#3fb950" fontSize="9" fontFamily="monospace" fontWeight="bold">DC+</text>
                          <line x1="205" y1="200" x2="430" y2="200" stroke="#3fb950" strokeWidth="2.5" />
                          <text x="195" y="204" textAnchor="end" fill="#f85149" fontSize="9" fontFamily="monospace" fontWeight="bold">DC−</text>
                          {renderScrVertical(205, 75, 'T1', is1PhFullPosOn)}
                          {renderScrVertical(205, 175, 'T4', is1PhFullNegOn)}
                          {renderScrVertical(295, 75, 'T3', is1PhFullNegOn)}
                          {renderScrVertical(295, 175, 'T2', is1PhFullPosOn)}
                          {renderLoadAndFwd(430, 50, 200)}
                          {renderParticles(is1PhFullNegOn ? loopFullNeg : loopFullPos, 1.4, is1PhFullPosOn || is1PhFullNegOn)}
                          <g transform="translate(140, 220)">
                            <rect x="0" y="0" width="280" height="36" fill="#0d1117" stroke="#3fb950" strokeWidth="1.5" rx="6" />
                            <text x="140" y="15" textAnchor="middle" fill="#3fb950" fontSize="10" fontFamily="monospace" fontWeight="bold">
                              Active Pair: {activePair1Ph} • α = {firingAngle}°
                            </text>
                            <text x="140" y="28" textAnchor="middle" fill="#8b949e" fontSize="8.5" fontFamily="monospace">Full-Bridge H-Topology • Vdc = {vdcEst.toFixed(1)}V</text>
                          </g>
                        </g>
                      );
                    }

                    // 3-PHASE 6-PULSE GRAETZ BRIDGE (Continuous Vertical Legs + Real SCR Symbols)
                    const legXs = [195, 275, 355];
                    const tapYs = [110, 125, 140];
                    const topNames = ['T1', 'T3', 'T5'];
                    const botNames = ['T4', 'T6', 'T2'];
                    const legX = legXs[activeSeq.top];
                    const botX = legXs[activeSeq.bot];
                    const topInY = tapYs[activeSeq.top];
                    const botInY = tapYs[activeSeq.bot];
                    const sixPulseLoop = [
                      { x1: 68, y1: topInY, x2: legX, y2: topInY },
                      { x1: legX, y1: topInY, x2: legX, y2: 50 },
                      { x1: legX, y1: 50, x2: 440, y2: 50 },
                      { x1: 440, y1: 50, x2: 440, y2: 200 },
                      { x1: 440, y1: 200, x2: botX, y2: 200 },
                      { x1: botX, y1: 200, x2: botX, y2: botInY },
                      { x1: botX, y1: botInY, x2: 68, y2: botInY },
                    ];

                    return (
                      <g>
                        {/* 3-Phase AC Source Terminal Block (L1, L2, L3) Connected Directly to Bridge */}
                        <g>
                          <rect x="24" y="96" width="44" height="58" fill="#161b22" stroke="#58a6ff" strokeWidth="1.8" rx="5" />
                          <text x="46" y="91" textAnchor="middle" fill="#58a6ff" fontSize="8" fontFamily="monospace" fontWeight="bold">3-PH AC</text>
                          <text x="38" y="113" fill="#f85149" fontSize="8.5" fontFamily="monospace" fontWeight="bold">L1</text>
                          <text x="38" y="128" fill="#58a6ff" fontSize="8.5" fontFamily="monospace" fontWeight="bold">L2</text>
                          <text x="38" y="143" fill="#e3b341" fontSize="8.5" fontFamily="monospace" fontWeight="bold">L3</text>
                          <circle cx="68" cy="110" r="3" fill="#f85149" />
                          <circle cx="68" cy="125" r="3" fill="#58a6ff" />
                          <circle cx="68" cy="140" r="3" fill="#e3b341" />
                        </g>

                        {/* Compact ABC Vector Phasor in Dedicated Bottom-Left Box */}
                        <g transform="translate(58, 222)">
                          <circle cx="0" cy="0" r="24" fill="#161b22" stroke="#30363d" strokeWidth="1.2" />
                          <line x1="0" y1="0" x2="0" y2="-20" stroke="#f85149" strokeWidth="2" />
                          <line x1="0" y1="0" x2="-17" y2="10" stroke="#58a6ff" strokeWidth="2" />
                          <line x1="0" y1="0" x2="17" y2="10" stroke="#e3b341" strokeWidth="2" />
                          <line
                            x1="0"
                            y1="0"
                            x2={20 * Math.cos((time * 2) - Math.PI / 2)}
                            y2={20 * Math.sin((time * 2) - Math.PI / 2)}
                            stroke="#3fb950"
                            strokeWidth="2.5"
                          />
                          <text x="0" y="34" textAnchor="middle" fill="#3fb950" fontSize="8" fontFamily="monospace" fontWeight="bold">ABC PHASOR</text>
                        </g>

                        {/* Solid 3-Phase AC Input Conductors to Exact Leg Midpoints */}
                        <path d="M 68 110 L 195 110" stroke="#f85149" strokeWidth="2.2" fill="none" />
                        <path d="M 68 125 L 275 125" stroke="#58a6ff" strokeWidth="2.2" fill="none" />
                        <path d="M 68 140 L 355 140" stroke="#e3b341" strokeWidth="2.2" fill="none" />

                        {/* Top DC+ Bus Rail (Y=50) & Bottom DC- Bus Rail (Y=200) */}
                        <line x1="195" y1="50" x2="440" y2="50" stroke="#3fb950" strokeWidth="2.5" />
                        <text x="186" y="54" textAnchor="end" fill="#3fb950" fontSize="9.5" fontFamily="monospace" fontWeight="bold">DC+</text>
                        <line x1="195" y1="200" x2="440" y2="200" stroke="#3fb950" strokeWidth="2.5" />
                        <text x="186" y="204" textAnchor="end" fill="#f85149" fontSize="9.5" fontFamily="monospace" fontWeight="bold">DC−</text>

                        {/* 3 Continuous Vertical Bridge Legs with IEC 60617 SCR Symbols */}
                        {[0, 1, 2].map((col) => {
                          const lx = legXs[col];
                          const midY = tapYs[col];
                          const isTopActive = activeSeq.top === col;
                          const isBotActive = activeSeq.bot === col;
                          const tapColor = col === 0 ? '#f85149' : col === 1 ? '#58a6ff' : '#e3b341';
                          return (
                            <g key={col}>
                              {/* Continuous Top & Bottom Vertical Conductors */}
                              <line x1={lx} y1="50" x2={lx} y2={midY} stroke={isTopActive ? '#3fb950' : '#484f58'} strokeWidth="2.5" />
                              <line x1={lx} y1={midY} x2={lx} y2="200" stroke={isBotActive ? '#3fb950' : '#484f58'} strokeWidth="2.5" />
                              <circle cx={lx} cy="50" r="3.5" fill="#3fb950" />
                              <circle cx={lx} cy="200" r="3.5" fill="#3fb950" />
                              <circle cx={lx} cy={midY} r="4" fill={tapColor} stroke="#0d1117" strokeWidth="1.5" />
                              {renderScrVertical(lx, 78, topNames[col], isTopActive)}
                              {renderScrVertical(lx, 172, botNames[col], isBotActive)}
                            </g>
                          );
                        })}

                        {renderLoadAndFwd(440, 50, 200)}
                        {renderParticles(sixPulseLoop, 1.5, true)}

                        {/* Dynamic Active Leg & Conduction Vector Badge */}
                        <g transform="translate(140, 220)">
                          <rect x="0" y="0" width="280" height="40" fill="#0d1117" stroke="#3fb950" strokeWidth="1.5" rx="6" />
                          <text x="140" y="16" textAnchor="middle" fill="#3fb950" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                            Active Pair: {activeSeq.pair} ({activeSeq.vline})
                          </text>
                          <text x="140" y="30" textAnchor="middle" fill="#8b949e" fontSize="8.5" fontFamily="monospace">
                            Firing Angle α = {firingAngle}° ({((firingAngle / 180) * 10).toFixed(2)} ms delay)
                          </text>
                        </g>
                      </g>
                    );
                  })()}
                </g>
              )}

              {/* TOPIC 6: PULSE WIDTH MODULATION (PWM) INVERTER SCHEMATIC */}
              {activeTopic === 'pwm' && (() => {
                const vDcTotal = busVoltage;
                const vDcHalf = vDcTotal / 2;
                const omega1 = 2 * Math.PI * pwmF1;
                const theta = (omega1 * time) % (2 * Math.PI);
                const thetaDeg = Math.round((theta * 180) / Math.PI);

                // Carrier calculations
                const carrierPeriod = 1 / Math.max(10, pwmFc);
                const tMod = ((time % carrierPeriod) + carrierPeriod) % carrierPeriod;
                const carrierNorm = tMod / carrierPeriod;
                const instantCarrier = carrierNorm < 0.5 ? (4 * carrierNorm - 1) : (3 - 4 * carrierNorm);

                // Reference waves with exact overmodulation saturation
                const instantRefA = Math.min(1.0, Math.max(-1.0, Math.sin(theta) * pwmMa));
                const instantRefB = pwmModulationType === 'unipolar'
                  ? Math.min(1.0, Math.max(-1.0, Math.sin(theta + Math.PI) * pwmMa))
                  : -instantRefA;

                // Dead-Time logic (pure physical seconds)
                const deadTimeSec = (pwmDeadTime || 0) * 1e-6;
                const isDeadTimeActive = (tMod < deadTimeSec) || ((carrierPeriod - tMod) < deadTimeSec);
                const isShootThrough = pwmDeadTime === 0;

                // Leg A (Q1 upper, Q2 lower)
                const q1Raw = instantRefA >= instantCarrier;
                const q1On = !isShootThrough ? (!isDeadTimeActive && q1Raw) : true;
                const q2On = !isShootThrough ? (!isDeadTimeActive && !q1Raw) : true;
                const d1On = isDeadTimeActive && instantRefA < 0;
                const d2On = isDeadTimeActive && instantRefA >= 0;

                // Leg B (Q3 upper, Q4 lower)
                const q3Raw = pwmModulationType === 'unipolar' ? (instantRefB >= instantCarrier) : !q1Raw;
                const q4Raw = pwmModulationType === 'unipolar' ? (instantRefB < instantCarrier) : q1Raw;
                const q3On = !isShootThrough ? (!isDeadTimeActive && q3Raw) : true;
                const q4On = !isShootThrough ? (!isDeadTimeActive && q4Raw) : true;
                const d3On = isDeadTimeActive && (pwmModulationType === 'unipolar' ? instantRefB < 0 : instantRefA >= 0);
                const d4On = isDeadTimeActive && (pwmModulationType === 'unipolar' ? instantRefB >= 0 : instantRefA < 0);

                // Leg C (for SVPWM Phase C: Q5 upper, Q6 lower)
                const thetaC = theta + (2 * Math.PI) / 3;
                const instantRefC = Math.sin(thetaC) * Math.min(1.2, pwmMa);
                const q5Raw = instantRefC >= instantCarrier;
                const q5On = !isShootThrough ? (!isDeadTimeActive && q5Raw) : true;
                const q6On = !isShootThrough ? (!isDeadTimeActive && !q5Raw) : true;

                // Output voltage state
                let vSwInstant = 0;
                let stateDescription = '';
                if (pwmModulationType === 'spwm') {
                  const iLSign = Math.abs(instantRefA) < 1e-3 ? 0 : (instantRefA >= 0 ? 1 : -1);
                  vSwInstant = isDeadTimeActive
                    ? (iLSign === 0 ? 0 : -iLSign * vDcHalf)
                    : (q1On ? vDcHalf : -vDcHalf);
                  stateDescription = isDeadTimeActive
                    ? (d1On
                      ? `Dead-Time: D1 clamps v_AN = +Vdc/2 (+${vDcHalf.toFixed(0)}V)`
                      : `Dead-Time: D2 clamps v_AN = -Vdc/2 (-${vDcHalf.toFixed(0)}V)`)
                    : (q1On
                      ? `Q1 Conducting (v_AN = +Vdc/2 = +${vDcHalf.toFixed(0)}V)`
                      : `Q2 Conducting (v_AN = -Vdc/2 = -${vDcHalf.toFixed(0)}V)`);
                } else if (pwmModulationType === 'unipolar') {
                  const vA = q1On ? vDcTotal : 0;
                  const vB = q3On ? vDcTotal : 0;
                  vSwInstant = vA - vB;
                  stateDescription = vSwInstant > 0
                    ? `+Vdc State (+${vDcTotal}V): Q1 & Q4 ON`
                    : vSwInstant < 0
                    ? `-Vdc State (-${vDcTotal}V): Q2 & Q3 ON`
                    : 'Zero-Voltage State (0V): Q1 & Q3 ON (Freewheeling loop, Idc=0A)';
                } else if (pwmModulationType === 'bipolar') {
                  vSwInstant = q1On && q4On ? vDcTotal : q2On && q3On ? -vDcTotal : 0;
                  stateDescription = q1On && q4On
                    ? `Diagonal Pair Q1+Q4 Conducting (VAB = +${vDcTotal}V)`
                    : q2On && q3On
                    ? `Diagonal Pair Q2+Q3 Conducting (VAB = -${vDcTotal}V)`
                    : 'Dead-Time Blanking Window (D1-D4 freewheeling)';
                } else {
                  // SVPWM Sector & Dwell
                  const sector = Math.floor(thetaDeg / 60) + 1;
                  const sectorAngleRad = ((thetaDeg % 60) * Math.PI) / 180;
                  const tA_dwell = Math.sin(Math.PI / 3 - sectorAngleRad) * pwmMa;
                  const tB_dwell = Math.sin(sectorAngleRad) * pwmMa;
                  const t0_dwell = Math.max(0, 1 - tA_dwell - tB_dwell);
                  stateDescription = `Sector ${sector} (${(sector - 1) * 60}°-${sector * 60}°): Ta=${(tA_dwell * 100).toFixed(0)}%, Tb=${(tB_dwell * 100).toFixed(0)}%, T0=${(t0_dwell * 100).toFixed(0)}%`;
                }

                // Animation phase
                const pDot1 = (((time * 2.5) % 1 + 1) % 1);
                const pDot2 = (((time * 2.5 + 0.5) % 1 + 1) % 1);

                // Animation phase & continuous current dot generator for physically closed electrical loops
                const renderCurrentDots = (
                  pathSegments: { x1: number; y1: number; x2: number; y2: number }[],
                  color: string = '#10b981',
                  count: number = 7,
                  filterId: string = 'url(#glow-emerald)'
                ) => {
                  const segments = currentVectorMode === 'electron'
                    ? [...pathSegments].reverse().map(s => ({ x1: s.x2, y1: s.y2, x2: s.x1, y2: s.y1 }))
                    : pathSegments;

                  let totalLength = 0;
                  const segLengths = segments.map((s) => {
                    const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
                    totalLength += len;
                    return len;
                  });

                  if (totalLength <= 0) return null;

                  const dotColor = currentVectorMode === 'electron' ? '#38bdf8' : color;

                  return (
                    <g>
                      {Array.from({ length: count }).map((_, i) => {
                        const pNorm = ((time * 1.8 + i / count) % 1 + 1) % 1;
                        let targetDist = pNorm * totalLength;
                        let curX = segments[0].x1;
                        let curY = segments[0].y1;

                        for (let j = 0; j < segments.length; j++) {
                          const segLen = segLengths[j];
                          if (targetDist <= segLen) {
                            const frac = segLen > 0 ? targetDist / segLen : 0;
                            curX = segments[j].x1 + frac * (segments[j].x2 - segments[j].x1);
                            curY = segments[j].y1 + frac * (segments[j].y2 - segments[j].y1);
                            break;
                          }
                          targetDist -= segLen;
                        }

                        return (
                          <g key={i} transform={`translate(${curX}, ${curY})`}>
                            <circle
                              cx="0"
                              cy="0"
                              r="3.5"
                              fill={dotColor}
                              filter={filterId}
                            />
                            {currentVectorMode === 'electron' && (
                              <text
                                x="0"
                                y="2.5"
                                textAnchor="middle"
                                fill="#040812"
                                fontSize="5"
                                fontWeight="black"
                              >
                                e⁻
                              </text>
                            )}
                          </g>
                        );
                      })}
                    </g>
                  );
                };

                return (
                  <g>
                    {/* SVG DEFINITIONS & GLOW FILTERS */}
                    <defs>
                      <filter id="glow-orange" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <filter id="glow-emerald" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <filter id="glow-red" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                      <marker
                        id="fw-arrow-orange"
                        viewBox="0 0 10 10"
                        refX="6"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f97316" />
                      </marker>
                      <marker
                        id="flow-arrow-green"
                        viewBox="0 0 10 10"
                        refX="6"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#10b981" />
                      </marker>
                    </defs>

                    {/* TOPOLOGY HEADER & PEDAGOGICAL INSIGHT BANNER */}
                    <text x="24" y="20" fill="#f8fafc" fontSize="11" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="bold">
                      {pwmModulationType === 'spwm'
                        ? '1. HALF-BRIDGE SPWM INVERTER SCHEMATIC'
                        : pwmModulationType === 'bipolar'
                        ? '2. FULL-BRIDGE BIPOLAR SPWM INVERTER SCHEMATIC'
                        : pwmModulationType === 'unipolar'
                        ? '3. FULL-BRIDGE UNIPOLAR 3-LEVEL SPWM SCHEMATIC'
                        : '4. THREE-PHASE SPACE VECTOR PWM (SVPWM) SCHEMATIC'}
                    </text>
                    <text x="490" y="20" textAnchor="end" fill="#38bdf8" fontSize="8.5" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="bold">
                      {pwmModulationType === 'spwm'
                        ? `2-Level (±${vDcHalf.toFixed(0)}V) • Midpoint Neutral Return N`
                        : pwmModulationType === 'bipolar'
                        ? `2-Level (±${vDcTotal}V) • Diagonal Pairs Q1+Q4 vs Q2+Q3`
                        : pwmModulationType === 'unipolar'
                        ? `3-Level (+${vDcTotal}V, 0V, -${vDcTotal}V) • 2fc (${((pwmFc * 2) / 1000).toFixed(1)}kHz) Cancel`
                        : '3-Phase 6-Switch Hexagon • +15.5% DC Utilization Gain'}
                    </text>

                    {/* DYNAMIC TEACHING CALLOUT BADGE */}
                    <g transform="translate(24, 26)">
                      <rect
                        x="0"
                        y="0"
                        width="468"
                        height="18"
                        rx="4"
                        fill="#0c1322"
                        stroke={isShootThrough ? '#ef4444' : isDeadTimeActive ? '#f59e0b' : '#38bdf8'}
                        strokeWidth="1"
                      />
                      <circle cx="8" cy="9" r="3" fill={isShootThrough ? '#ef4444' : isDeadTimeActive ? '#f59e0b' : '#10b981'} />
                      <text x="16" y="12" fill={isShootThrough ? '#ef4444' : isDeadTimeActive ? '#fbbf24' : '#94a3b8'} fontSize="8" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="bold">
                        {isShootThrough
                          ? '⚠️ CRITICAL FAULT: 0µs DEAD-TIME SHOOT-THROUGH! Direct cross-conduction DC short circuit!'
                          : `STATE: ${stateDescription} | v_AN = ${vSwInstant > 0 ? `+${vSwInstant.toFixed(0)}V` : `${vSwInstant.toFixed(0)}V`} | ${timeSpeed < 0.01 ? `${(timeSpeed * 1000).toFixed(1)}m×` : `${timeSpeed}x`} ${!isPlaying ? '⏸ PAUSED' : '▶ LIVE'}`}
                      </text>
                    </g>

                    {/* ========================================================================= */}
                    {/* SCENARIO A: HALF-BRIDGE SPWM SCHEMATIC (2x IGBTs + SPLIT CAPACITORS)     */}
                    {/* ========================================================================= */}
                    {pwmModulationType === 'spwm' && (
                      <g>
                        {/* Power Rails (relative to midpoint N) */}
                        <text x="24" y="56" fill="#ef4444" fontSize="10.5" fontFamily="system-ui, sans-serif" fontWeight="bold">+Vdc/2 (+{vDcHalf.toFixed(0)}V)</text>
                        <line x1="24" y1="62" x2="182" y2="62" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
                        <text x="24" y="296" fill="#3b82f6" fontSize="10.5" fontFamily="system-ui, sans-serif" fontWeight="bold">-Vdc/2 (-{vDcHalf.toFixed(0)}V / GND)</text>
                        <line x1="24" y1="282" x2="182" y2="282" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />

                        {/* Split Capacitors C1 and C2 */}
                        <circle cx="65" cy="62" r="3" fill="#ef4444" />
                        <line x1="65" y1="62" x2="65" y2="98" stroke="#ef4444" strokeWidth="2" />
                        <line x1="50" y1="98" x2="80" y2="98" stroke="#cbd5e1" strokeWidth="2.5" />
                        <line x1="50" y1="108" x2="80" y2="108" stroke="#cbd5e1" strokeWidth="2.5" />
                        <text x="40" y="106" textAnchor="end" fill="#cbd5e1" fontSize="10" fontWeight="bold">C1</text>
                        <line x1="65" y1="108" x2="65" y2="165" stroke="#38bdf8" strokeWidth="2" />

                        <circle cx="65" cy="165" r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
                        <text x="40" y="169" textAnchor="end" fill="#38bdf8" fontSize="13" fontWeight="bold">N</text>

                        <line x1="65" y1="165" x2="65" y2="232" stroke="#38bdf8" strokeWidth="2" />
                        <line x1="50" y1="232" x2="80" y2="232" stroke="#cbd5e1" strokeWidth="2.5" />
                        <line x1="50" y1="242" x2="80" y2="242" stroke="#cbd5e1" strokeWidth="2.5" />
                        <text x="40" y="240" textAnchor="end" fill="#cbd5e1" fontSize="10" fontWeight="bold">C2</text>
                        <line x1="65" y1="242" x2="65" y2="282" stroke="#3b82f6" strokeWidth="2" />
                        <circle cx="65" cy="282" r="3" fill="#3b82f6" />

                        {/* Neutral Return line */}
                        <line x1="65" y1="165" x2="137" y2="165" stroke="#38bdf8" strokeWidth="2" />
                        <path d="M 137 165 A 8 8 0 0 1 153 165" fill="none" stroke="#38bdf8" strokeWidth="2" />
                        <line x1="153" y1="165" x2="355" y2="165" stroke="#38bdf8" strokeWidth="2" />
                        <circle cx="285" cy="165" r="3" fill="#38bdf8" />
                        <circle cx="345" cy="165" r="3" fill="#38bdf8" />
                        <text x="360" y="169" fill="#38bdf8" fontSize="9" fontWeight="bold">N</text>

                        {/* Q1 IGBT & D1 */}
                        <circle cx="145" cy="62" r="3" fill="#ef4444" />
                        <circle cx="175" cy="62" r="3" fill="#ef4444" />
                        <line x1="145" y1="62" x2="145" y2="76" stroke="#f8fafc" strokeWidth="2" />
                        <line x1="145" y1="76" x2="131" y2="86" stroke="#f8fafc" strokeWidth="2" />
                        <line x1="131" y1="80" x2="131" y2="112" stroke="#f8fafc" strokeWidth="2.5" />
                        <line x1="125" y1="80" x2="125" y2="112" stroke="#f8fafc" strokeWidth="2" />
                        <line x1="108" y1="96" x2="125" y2="96" stroke="#f8fafc" strokeWidth="2" />
                        <circle cx="108" cy="96" r="2.5" fill={q1On ? '#10b981' : '#64748b'} />
                        <text x="100" y="99" fill="#94a3b8" fontSize="8" fontWeight="bold">G</text>
                        <line x1="131" y1="106" x2="145" y2="116" stroke="#f8fafc" strokeWidth="2" />
                        <polygon points="137,109 145,116 143,106" fill="#f8fafc" />
                        <line x1="145" y1="116" x2="145" y2="130" stroke="#f8fafc" strokeWidth="2" />
                        <text x="115" y="76" fill="#f8fafc" fontSize="11" fontWeight="bold">Q1</text>

                        {/* D1 Diode */}
                        <line x1="145" y1="68" x2="175" y2="68" stroke="#f8fafc" strokeWidth="1.5" />
                        <line x1="175" y1="62" x2="175" y2="90" stroke="#f8fafc" strokeWidth="1.5" />
                        <line x1="167" y1="90" x2="183" y2="90" stroke="#f8fafc" strokeWidth="2" />
                        <polygon points="167,102 183,102 175,90" fill="#1e293b" stroke="#f8fafc" strokeWidth="1.5" />
                        <line x1="175" y1="102" x2="175" y2="124" stroke="#f8fafc" strokeWidth="1.5" />
                        <line x1="145" y1="124" x2="175" y2="124" stroke="#f8fafc" strokeWidth="1.5" />
                        <text x="187" y="99" fill="#f8fafc" fontSize="10" fontWeight="bold">D1</text>

                        {/* Switching Node Vsw */}
                        <line x1="145" y1="130" x2="145" y2="210" stroke="#f8fafc" strokeWidth="2" />
                        <circle cx="145" cy="130" r="3" fill="#38bdf8" />
                        <line x1="145" y1="130" x2="195" y2="130" stroke="#f8fafc" strokeWidth="2" />
                        <line x1="195" y1="130" x2="195" y2="76" stroke="#f8fafc" strokeWidth="2" />
                        <line x1="195" y1="76" x2="210" y2="76" stroke="#f8fafc" strokeWidth="2" />

                        {/* Q2 IGBT & D2 */}
                        <line x1="145" y1="210" x2="145" y2="224" stroke="#f8fafc" strokeWidth="2" />
                        <line x1="145" y1="224" x2="131" y2="234" stroke="#f8fafc" strokeWidth="2" />
                        <line x1="131" y1="228" x2="131" y2="260" stroke="#f8fafc" strokeWidth="2.5" />
                        <line x1="125" y1="228" x2="125" y2="260" stroke="#f8fafc" strokeWidth="2" />
                        <line x1="108" y1="244" x2="125" y2="244" stroke="#f8fafc" strokeWidth="2" />
                        <circle cx="108" cy="244" r="2.5" fill={q2On ? '#38bdf8' : '#64748b'} />
                        <text x="100" y="247" fill="#94a3b8" fontSize="8" fontWeight="bold">G</text>
                        <line x1="131" y1="254" x2="145" y2="264" stroke="#f8fafc" strokeWidth="2" />
                        <polygon points="137,257 145,264 143,254" fill="#f8fafc" />
                        <line x1="145" y1="264" x2="145" y2="282" stroke="#3b82f6" strokeWidth="2" />
                        <circle cx="145" cy="282" r="3" fill="#3b82f6" />
                        <circle cx="175" cy="282" r="3" fill="#3b82f6" />
                        <text x="115" y="224" fill="#f8fafc" fontSize="11" fontWeight="bold">Q2</text>

                        {/* D2 Diode */}
                        <line x1="145" y1="216" x2="175" y2="216" stroke="#f8fafc" strokeWidth="1.5" />
                        <line x1="175" y1="216" x2="175" y2="238" stroke="#f8fafc" strokeWidth="1.5" />
                        <line x1="167" y1="238" x2="183" y2="238" stroke="#f8fafc" strokeWidth="2" />
                        <polygon points="167,250 183,250 175,238" fill="#1e293b" stroke="#f8fafc" strokeWidth="1.5" />
                        <line x1="175" y1="250" x2="175" y2="282" stroke="#f8fafc" strokeWidth="1.5" />
                        <line x1="145" y1="272" x2="175" y2="272" stroke="#f8fafc" strokeWidth="1.5" />
                        <text x="187" y="247" fill="#f8fafc" fontSize="10" fontWeight="bold">D2</text>

                        {/* Freewheeling Arrows */}
                        <path d="M 175 120 L 175 66" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" filter="url(#glow-orange)" markerEnd="url(#fw-arrow-orange)" fill="none" />
                        <path d="M 175 62 L 80 62" stroke="#f97316" strokeWidth="3" strokeLinecap="round" filter="url(#glow-orange)" markerEnd="url(#fw-arrow-orange)" fill="none" />
                        <path d="M 175 278 L 175 212" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" filter="url(#glow-orange)" markerEnd="url(#fw-arrow-orange)" fill="none" />

                        {/* LC Filter & RL Load */}
                        <path d="M 210 76 C 210 64 221 64 221 76 C 221 64 232 64 232 76 C 232 64 243 64 243 76 C 243 64 255 64 255 76" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                        <text x="232" y="58" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">Lf</text>
                        <line x1="255" y1="76" x2="345" y2="76" stroke="#f8fafc" strokeWidth="2" />
                        <circle cx="285" cy="76" r="3" fill="#38bdf8" />
                        <circle cx="345" cy="76" r="3" fill="#f8fafc" />

                        {/* Cf */}
                        <line x1="285" y1="76" x2="285" y2="114" stroke="#38bdf8" strokeWidth="2" />
                        <line x1="272" y1="114" x2="298" y2="114" stroke="#38bdf8" strokeWidth="2.5" />
                        <line x1="272" y1="124" x2="298" y2="124" stroke="#38bdf8" strokeWidth="2.5" />
                        <line x1="285" y1="124" x2="285" y2="165" stroke="#38bdf8" strokeWidth="2" />
                        <text x="306" y="118" fill="#38bdf8" fontSize="10" fontWeight="bold">Cf</text>

                        {/* RL Load */}
                        <text x="345" y="66" textAnchor="middle" fill="#f8fafc" fontSize="9" fontWeight="bold">RL LOAD</text>
                        <line x1="345" y1="76" x2="345" y2="88" stroke="#f8fafc" strokeWidth="2" />
                        <path d="M 345 88 L 339 93 L 351 99 L 339 105 L 351 111 L 339 117 L 351 123 L 345 127" fill="none" stroke="#f8fafc" strokeWidth="2" />
                        <text x="358" y="110" fill="#f8fafc" fontSize="10" fontWeight="bold">RL</text>
                        <line x1="345" y1="127" x2="345" y2="134" stroke="#f8fafc" strokeWidth="2" />
                        <path d="M 345 134 C 356 134 356 142 345 142 C 356 142 356 150 345 150 C 356 150 356 158 345 158" fill="none" stroke="#f8fafc" strokeWidth="2" />
                        <text x="358" y="148" fill="#f8fafc" fontSize="10" fontWeight="bold">L</text>
                        <line x1="345" y1="158" x2="345" y2="165" stroke="#38bdf8" strokeWidth="2" />

                        {/* Timing Panel on Far Right */}
                        <g transform="translate(396, 48)">
                          <rect x="0" y="0" width="96" height="236" rx="6" fill="#090d16" stroke="#334155" strokeWidth="1" />
                          <text x="48" y="15" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="bold">GATE SIGNALS</text>
                          <text x="8" y="32" fill="#10b981" fontSize="8" fontWeight="bold">Q1 Gate</text>
                          <line x1="8" y1="68" x2="88" y2="68" stroke="#475569" strokeWidth="1" />
                          <path d="M 8 68 L 18 68 L 18 42 L 46 42 L 46 68 L 88 68" fill="none" stroke="#10b981" strokeWidth="2" />
                          <text x="8" y="102" fill="#38bdf8" fontSize="8" fontWeight="bold">Q2 Gate</text>
                          <line x1="8" y1="138" x2="88" y2="138" stroke="#475569" strokeWidth="1" />
                          <path d="M 8 138 L 58 138 L 58 112 L 84 112 L 84 138 L 88 138" fill="none" stroke="#38bdf8" strokeWidth="2" />
                          {/* Dead-time window */}
                          <rect x="46" y="36" width="12" height="110" fill="#f59e0b" opacity="0.18" />
                          <line x1="46" y1="36" x2="46" y2="146" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
                          <line x1="58" y1="36" x2="58" y2="146" stroke="#f59e0b" strokeWidth="1" strokeDasharray="2 2" />
                          <text x="52" y="166" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="bold">t_dead</text>
                          <text x="52" y="176" textAnchor="middle" fill="#94a3b8" fontSize="7">(Dead-Time)</text>
                          <rect x="18" y="186" width="60" height="18" rx="3" fill="#1e1b4b" stroke="#f59e0b" strokeWidth="1" />
                          <text x="48" y="198" textAnchor="middle" fill="#f59e0b" fontSize="7.5" fontWeight="bold">BOTH OFF</text>
                        </g>

                        {/* LIVE ANIMATED CURRENT FLOW PARTICLES (HALF-BRIDGE SPWM) */}
                        {!isShootThrough && q1On && renderCurrentDots([
                          { x1: 24, y1: 62, x2: 145, y2: 62 },
                          { x1: 145, y1: 62, x2: 145, y2: 130 },
                          { x1: 145, y1: 130, x2: 195, y2: 130 },
                          { x1: 195, y1: 130, x2: 195, y2: 76 },
                          { x1: 195, y1: 76, x2: 210, y2: 76 },
                          { x1: 210, y1: 76, x2: 345, y2: 76 },
                          { x1: 345, y1: 76, x2: 345, y2: 165 },
                          { x1: 345, y1: 165, x2: 65, y2: 165 },
                          { x1: 65, y1: 165, x2: 65, y2: 62 }
                        ], '#10b981', 8, 'url(#glow-emerald)')}

                        {!isShootThrough && q2On && renderCurrentDots([
                          { x1: 65, y1: 165, x2: 345, y2: 165 },
                          { x1: 345, y1: 165, x2: 345, y2: 76 },
                          { x1: 345, y1: 76, x2: 210, y2: 76 },
                          { x1: 210, y1: 76, x2: 195, y2: 76 },
                          { x1: 195, y1: 76, x2: 195, y2: 130 },
                          { x1: 195, y1: 130, x2: 145, y2: 130 },
                          { x1: 145, y1: 130, x2: 145, y2: 282 },
                          { x1: 145, y1: 282, x2: 65, y2: 282 },
                          { x1: 65, y1: 282, x2: 65, y2: 165 }
                        ], '#38bdf8', 8, 'url(#glow-emerald)')}

                        {!isShootThrough && d1On && renderCurrentDots([
                          { x1: 345, y1: 165, x2: 345, y2: 76 },
                          { x1: 345, y1: 76, x2: 195, y2: 76 },
                          { x1: 195, y1: 76, x2: 195, y2: 130 },
                          { x1: 195, y1: 130, x2: 175, y2: 130 },
                          { x1: 175, y1: 130, x2: 175, y2: 62 },
                          { x1: 175, y1: 62, x2: 65, y2: 62 },
                          { x1: 65, y1: 62, x2: 65, y2: 165 }
                        ], '#f59e0b', 6, 'url(#glow-orange)')}

                        {!isShootThrough && d2On && renderCurrentDots([
                          { x1: 65, y1: 165, x2: 65, y2: 282 },
                          { x1: 65, y1: 282, x2: 175, y2: 282 },
                          { x1: 175, y1: 282, x2: 175, y2: 216 },
                          { x1: 175, y1: 216, x2: 145, y2: 130 },
                          { x1: 145, y1: 130, x2: 210, y2: 76 },
                          { x1: 210, y1: 76, x2: 345, y2: 76 },
                          { x1: 345, y1: 76, x2: 345, y2: 165 }
                        ], '#f59e0b', 6, 'url(#glow-orange)')}

                        {isShootThrough && renderCurrentDots([
                          { x1: 145, y1: 50, x2: 145, y2: 282 }
                        ], '#ef4444', 8, 'url(#glow-red)')}
                      </g>
                    )}

                    {/* ========================================================================= */}
                    {/* SCENARIO B & C: FULL-BRIDGE BIPOLAR OR UNIPOLAR (4x IGBTs: LEG A + LEG B)  */}
                    {/* ========================================================================= */}
                    {(pwmModulationType === 'bipolar' || pwmModulationType === 'unipolar') && (
                      <g>
                        {/* Power Rails (+Vdc and GND) */}
                        <text x="24" y="56" fill="#ef4444" fontSize="11" fontFamily="system-ui, sans-serif" fontWeight="bold">+Vdc (+400V)</text>
                        <line x1="24" y1="62" x2="260" y2="62" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
                        <text x="24" y="296" fill="#3b82f6" fontSize="11" fontFamily="system-ui, sans-serif" fontWeight="bold">GND (0V)</text>
                        <line x1="24" y1="282" x2="260" y2="282" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />

                        {/* Bulk DC Link Capacitor */}
                        <g transform="translate(55, 0)">
                          <circle cx="0" cy="62" r="3" fill="#ef4444" />
                          <line x1="0" y1="62" x2="0" y2="145" stroke="#ef4444" strokeWidth="2" />
                          <line x1="-12" y1="145" x2="12" y2="145" stroke="#cbd5e1" strokeWidth="2.5" />
                          <line x1="-12" y1="155" x2="12" y2="155" stroke="#cbd5e1" strokeWidth="2.5" />
                          <line x1="0" y1="155" x2="0" y2="282" stroke="#3b82f6" strokeWidth="2" />
                          <circle cx="0" cy="282" r="3" fill="#3b82f6" />
                          <text x="16" y="152" fill="#cbd5e1" fontSize="9" fontWeight="bold">C_dc</text>
                        </g>

                        {/* LEG A: Q1 (top) & Q2 (bottom) at X = 115 */}
                        <g transform="translate(115, 0)">
                          <circle cx="0" cy="62" r="3" fill="#ef4444" />
                          <line x1="0" y1="62" x2="0" y2="80" stroke="#f8fafc" strokeWidth="2" />
                          {/* Q1 */}
                          <rect x="-16" y="80" width="32" height="34" rx="4" fill={q1On ? '#14532d' : '#161b22'} stroke={q1On ? '#22c55e' : '#475569'} strokeWidth="2" />
                          <text x="0" y="100" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">Q1</text>
                          {/* D1 */}
                          <polygon points="20,102 32,102 26,90" fill={d1On ? '#b45309' : '#1e293b'} stroke={d1On ? '#f59e0b' : '#64748b'} strokeWidth="1.5" />
                          <line x1="20" y1="90" x2="32" y2="90" stroke={d1On ? '#f59e0b' : '#64748b'} strokeWidth="2" />
                          <line x1="26" y1="80" x2="26" y2="114" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="80" x2="26" y2="80" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="114" x2="26" y2="114" stroke="#64748b" strokeWidth="1" />

                          {/* Node A */}
                          <line x1="0" y1="114" x2="0" y2="172" stroke="#06b6d4" strokeWidth="2.5" />
                          <circle cx="0" cy="172" r="4" fill="#06b6d4" />
                          <text x="-8" y="175" textAnchor="end" fill="#06b6d4" fontSize="9" fontWeight="bold">Node A</text>

                          {/* Q2 */}
                          <line x1="0" y1="172" x2="0" y2="230" stroke="#f8fafc" strokeWidth="2" />
                          <rect x="-16" y="230" width="32" height="34" rx="4" fill={q2On ? '#14532d' : '#161b22'} stroke={q2On ? '#22c55e' : '#475569'} strokeWidth="2" />
                          <text x="0" y="250" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">Q2</text>
                          {/* D2 */}
                          <polygon points="20,252 32,252 26,240" fill={d2On ? '#b45309' : '#1e293b'} stroke={d2On ? '#f59e0b' : '#64748b'} strokeWidth="1.5" />
                          <line x1="20" y1="240" x2="32" y2="240" stroke={d2On ? '#f59e0b' : '#64748b'} strokeWidth="2" />
                          <line x1="26" y1="230" x2="26" y2="264" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="230" x2="26" y2="230" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="264" x2="26" y2="264" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="264" x2="0" y2="282" stroke="#3b82f6" strokeWidth="2" />
                          <circle cx="0" cy="282" r="3" fill="#3b82f6" />
                        </g>

                        {/* LEG B: Q3 (top) & Q4 (bottom) at X = 200 */}
                        <g transform="translate(200, 0)">
                          <circle cx="0" cy="62" r="3" fill="#ef4444" />
                          <line x1="0" y1="62" x2="0" y2="80" stroke="#f8fafc" strokeWidth="2" />
                          {/* Q3 */}
                          <rect x="-16" y="80" width="32" height="34" rx="4" fill={q3On ? '#14532d' : '#161b22'} stroke={q3On ? '#22c55e' : '#475569'} strokeWidth="2" />
                          <text x="0" y="100" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">Q3</text>
                          {/* D3 */}
                          <polygon points="20,102 32,102 26,90" fill={d3On ? '#b45309' : '#1e293b'} stroke={d3On ? '#f59e0b' : '#64748b'} strokeWidth="1.5" />
                          <line x1="20" y1="90" x2="32" y2="90" stroke={d3On ? '#f59e0b' : '#64748b'} strokeWidth="2" />
                          <line x1="26" y1="80" x2="26" y2="114" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="80" x2="26" y2="80" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="114" x2="26" y2="114" stroke="#64748b" strokeWidth="1" />

                          {/* Node B */}
                          <line x1="0" y1="114" x2="0" y2="172" stroke="#a855f7" strokeWidth="2.5" />
                          <circle cx="0" cy="172" r="4" fill="#a855f7" />
                          <text x="8" y="175" fill="#a855f7" fontSize="9" fontWeight="bold">Node B</text>

                          {/* Q4 */}
                          <line x1="0" y1="172" x2="0" y2="230" stroke="#f8fafc" strokeWidth="2" />
                          <rect x="-16" y="230" width="32" height="34" rx="4" fill={q4On ? '#14532d' : '#161b22'} stroke={q4On ? '#22c55e' : '#475569'} strokeWidth="2" />
                          <text x="0" y="250" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">Q4</text>
                          {/* D4 */}
                          <polygon points="20,252 32,252 26,240" fill={d4On ? '#b45309' : '#1e293b'} stroke={d4On ? '#f59e0b' : '#64748b'} strokeWidth="1.5" />
                          <line x1="20" y1="240" x2="32" y2="240" stroke={d4On ? '#f59e0b' : '#64748b'} strokeWidth="2" />
                          <line x1="26" y1="230" x2="26" y2="264" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="230" x2="26" y2="230" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="264" x2="26" y2="264" stroke="#64748b" strokeWidth="1" />
                          <line x1="0" y1="264" x2="0" y2="282" stroke="#3b82f6" strokeWidth="2" />
                          <circle cx="0" cy="282" r="3" fill="#3b82f6" />
                        </g>

                        {/* Connection from Node A (115, 172) right to LC filter & RL Load */}
                        {/* Upper lead from Node A */}
                        <path d="M 115 172 L 145 172 L 145 125 L 245 125" fill="none" stroke="#06b6d4" strokeWidth="2" />
                        {/* Jumper over Leg B upper wire */}
                        <line x1="245" y1="125" x2="255" y2="125" stroke="#06b6d4" strokeWidth="2" />

                        {/* Series Inductor Lf */}
                        <path d="M 255 125 C 255 113 265 113 265 125 C 265 113 275 113 275 125 C 275 113 285 113 285 125" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                        <text x="270" y="108" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">Lf</text>
                        <line x1="285" y1="125" x2="345" y2="125" stroke="#f8fafc" strokeWidth="2" />
                        <circle cx="310" cy="125" r="3" fill="#38bdf8" />
                        <circle cx="345" cy="125" r="3" fill="#f8fafc" />

                        {/* Shunt Cf */}
                        <line x1="310" y1="125" x2="310" y2="155" stroke="#38bdf8" strokeWidth="2" />
                        <line x1="300" y1="155" x2="320" y2="155" stroke="#38bdf8" strokeWidth="2.5" />
                        <line x1="300" y1="163" x2="320" y2="163" stroke="#38bdf8" strokeWidth="2.5" />
                        <line x1="310" y1="163" x2="310" y2="195" stroke="#38bdf8" strokeWidth="2" />
                        <circle cx="310" cy="195" r="3" fill="#38bdf8" />
                        <text x="326" y="161" fill="#38bdf8" fontSize="9" fontWeight="bold">Cf</text>

                        {/* Series RL Load between Y=125 and Y=195 */}
                        <line x1="345" y1="125" x2="345" y2="135" stroke="#f8fafc" strokeWidth="2" />
                        <path d="M 345 135 L 340 139 L 350 144 L 340 149 L 350 154 L 345 157" fill="none" stroke="#f8fafc" strokeWidth="2" />
                        <text x="358" y="148" fill="#f8fafc" fontSize="9" fontWeight="bold">RL</text>
                        <line x1="345" y1="157" x2="345" y2="164" stroke="#f8fafc" strokeWidth="2" />
                        <path d="M 345 164 C 354 164 354 171 345 171 C 354 171 354 178 345 178 C 354 178 354 185 345 185" fill="none" stroke="#f8fafc" strokeWidth="2" />
                        <text x="358" y="176" fill="#f8fafc" fontSize="9" fontWeight="bold">L</text>
                        <line x1="345" y1="185" x2="345" y2="195" stroke="#a855f7" strokeWidth="2" />
                        <circle cx="345" cy="195" r="3" fill="#a855f7" />

                        {/* Return wire from Load (345, 195) back to Node B (200, 172) */}
                        <path d="M 345 195 L 200 195 L 200 172" fill="none" stroke="#a855f7" strokeWidth="2" />

                        {/* Diagonal Conduction Paths Highlight */}
                        {pwmModulationType === 'bipolar' && q1On && q4On && (
                          <g>
                            <path d="M 115 62 L 115 114 L 145 172 L 255 125" fill="none" stroke="#10b981" strokeWidth="3.5" filter="url(#glow-emerald)" markerEnd="url(#flow-arrow-green)" />
                            <path d="M 345 195 L 200 195 L 200 282" fill="none" stroke="#10b981" strokeWidth="3.5" filter="url(#glow-emerald)" markerEnd="url(#flow-arrow-green)" />
                          </g>
                        )}

                        {/* Unipolar Zero-Voltage State Freewheeling Loop Highlight */}
                        {pwmModulationType === 'unipolar' && q1On && q3On && (
                          <g>
                            <rect x="95" y="66" width="130" height="70" rx="8" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" filter="url(#glow-orange)" />
                            <text x="160" y="56" textAnchor="middle" fill="#fbbf24" fontSize="8" fontWeight="bold">
                              Zero-Voltage Loop: Q1+Q3 ON (VAB = 0V)
                            </text>
                          </g>
                        )}

                        {/* Timing Panel on Far Right */}
                        <g transform="translate(396, 48)">
                          <rect x="0" y="0" width="96" height="236" rx="6" fill="#090d16" stroke="#334155" strokeWidth="1" />
                          <text x="48" y="15" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="bold">
                            {pwmModulationType === 'unipolar' ? '3-LEVEL GATES' : 'BIPOLAR GATES'}
                          </text>

                          <text x="8" y="32" fill="#10b981" fontSize="8" fontWeight="bold">Leg A (Q1/Q2)</text>
                          <line x1="8" y1="65" x2="88" y2="65" stroke="#475569" strokeWidth="1" />
                          <path d="M 8 65 L 20 65 L 20 40 L 50 40 L 50 65 L 88 65" fill="none" stroke="#10b981" strokeWidth="2" />

                          <text x="8" y="95" fill="#a855f7" fontSize="8" fontWeight="bold">Leg B (Q3/Q4)</text>
                          <line x1="8" y1="128" x2="88" y2="128" stroke="#475569" strokeWidth="1" />
                          <path
                            d={pwmModulationType === 'unipolar'
                              ? 'M 8 128 L 35 128 L 35 103 L 65 103 L 65 128 L 88 128'
                              : 'M 8 103 L 20 103 L 20 128 L 50 128 L 50 103 L 88 103'}
                            fill="none"
                            stroke="#a855f7"
                            strokeWidth="2"
                          />

                          <text x="8" y="158" fill="#38bdf8" fontSize="8" fontWeight="bold">Load VAB</text>
                          <line x1="8" y1="190" x2="88" y2="190" stroke="#475569" strokeWidth="1" />
                          {pwmModulationType === 'unipolar' ? (
                            /* 3-Level pulses (+V, 0, -V) */
                            <path d="M 8 190 L 20 190 L 20 172 L 35 172 L 35 190 L 50 190 L 50 208 L 65 208 L 65 190 L 88 190" fill="none" stroke="#38bdf8" strokeWidth="2" />
                          ) : (
                            /* 2-Level pulses (+V, -V) */
                            <path d="M 8 172 L 20 172 L 20 208 L 50 208 L 50 172 L 88 172" fill="none" stroke="#38bdf8" strokeWidth="2" />
                          )}

                          <rect x="18" y="215" width="60" height="15" rx="3" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="1" />
                          <text x="48" y="226" textAnchor="middle" fill="#38bdf8" fontSize="7" fontWeight="bold">
                            {pwmModulationType === 'unipolar' ? '3-LEVEL (+,0,-)' : '2-LEVEL (±Vdc)'}
                          </text>
                        </g>

                        {/* LIVE ANIMATED CURRENT FLOW PARTICLES (FULL-BRIDGE SPWM) */}
                        {!isShootThrough && q1On && q4On && renderCurrentDots([
                          { x1: 24, y1: 62, x2: 115, y2: 62 },
                          { x1: 115, y1: 62, x2: 115, y2: 172 },
                          { x1: 115, y1: 172, x2: 145, y2: 172 },
                          { x1: 145, y1: 172, x2: 145, y2: 125 },
                          { x1: 145, y1: 125, x2: 255, y2: 125 },
                          { x1: 255, y1: 125, x2: 345, y2: 125 },
                          { x1: 345, y1: 125, x2: 345, y2: 195 },
                          { x1: 345, y1: 195, x2: 200, y2: 195 },
                          { x1: 200, y1: 195, x2: 200, y2: 282 },
                          { x1: 200, y1: 282, x2: 55, y2: 282 },
                          { x1: 55, y1: 282, x2: 55, y2: 62 }
                        ], '#10b981', 8, 'url(#glow-emerald)')}

                        {!isShootThrough && q2On && q3On && renderCurrentDots([
                          { x1: 24, y1: 62, x2: 200, y2: 62 },
                          { x1: 200, y1: 62, x2: 200, y2: 172 },
                          { x1: 200, y1: 172, x2: 200, y2: 195 },
                          { x1: 200, y1: 195, x2: 345, y2: 195 },
                          { x1: 345, y1: 195, x2: 345, y2: 125 },
                          { x1: 345, y1: 125, x2: 255, y2: 125 },
                          { x1: 255, y1: 125, x2: 145, y2: 125 },
                          { x1: 145, y1: 125, x2: 145, y2: 172 },
                          { x1: 145, y1: 172, x2: 115, y2: 172 },
                          { x1: 115, y1: 172, x2: 115, y2: 282 },
                          { x1: 115, y1: 282, x2: 55, y2: 282 },
                          { x1: 55, y1: 282, x2: 55, y2: 62 }
                        ], '#38bdf8', 8, 'url(#glow-emerald)')}

                        {/* UNIPOLAR ZERO-VOLTAGE STATE FREEWHEELING LOOPS */}
                        {!isShootThrough && pwmModulationType === 'unipolar' && q1On && q3On && renderCurrentDots([
                          { x1: 200, y1: 172, x2: 200, y2: 62 },
                          { x1: 200, y1: 62, x2: 115, y2: 62 },
                          { x1: 115, y1: 62, x2: 115, y2: 172 },
                          { x1: 115, y1: 172, x2: 145, y2: 172 },
                          { x1: 145, y1: 172, x2: 145, y2: 125 },
                          { x1: 145, y1: 125, x2: 345, y2: 125 },
                          { x1: 345, y1: 125, x2: 345, y2: 195 },
                          { x1: 345, y1: 195, x2: 200, y2: 195 },
                          { x1: 200, y1: 195, x2: 200, y2: 172 }
                        ], '#f59e0b', 7, 'url(#glow-orange)')}

                        {!isShootThrough && pwmModulationType === 'unipolar' && q2On && q4On && renderCurrentDots([
                          { x1: 115, y1: 172, x2: 115, y2: 282 },
                          { x1: 115, y1: 282, x2: 200, y2: 282 },
                          { x1: 200, y1: 282, x2: 200, y2: 172 },
                          { x1: 200, y1: 172, x2: 200, y2: 195 },
                          { x1: 200, y1: 195, x2: 345, y2: 195 },
                          { x1: 345, y1: 195, x2: 345, y2: 125 },
                          { x1: 345, y1: 125, x2: 145, y2: 125 },
                          { x1: 145, y1: 125, x2: 145, y2: 172 },
                          { x1: 145, y1: 172, x2: 115, y2: 172 }
                        ], '#f59e0b', 7, 'url(#glow-orange)')}

                        {isShootThrough && (
                          <g>
                            {renderCurrentDots([{ x1: 115, y1: 50, x2: 115, y2: 282 }], '#ef4444', 6, 'url(#glow-red)')}
                            {renderCurrentDots([{ x1: 200, y1: 50, x2: 200, y2: 282 }], '#ef4444', 6, 'url(#glow-red)')}
                          </g>
                        )}
                      </g>
                    )}

                    {/* ========================================================================= */}
                    {/* SCENARIO D: THREE-PHASE SPACE VECTOR PWM (SVPWM 6-SWITCH INVERTER)       */}
                    {/* ========================================================================= */}
                    {pwmModulationType === 'svpwm' && (() => {
                      const rHex = 48;
                      const cX = 425;
                      const cY = 165;
                      const hexPoints = [
                        [rHex, 0],
                        [rHex * 0.5, -rHex * Math.sqrt(3) / 2],
                        [-rHex * 0.5, -rHex * Math.sqrt(3) / 2],
                        [-rHex, 0],
                        [-rHex * 0.5, rHex * Math.sqrt(3) / 2],
                        [rHex * 0.5, rHex * Math.sqrt(3) / 2]
                      ];
                      const hexPath = `M ${hexPoints.map(p => `${cX + p[0]} ${cY + p[1]}`).join(' L ')} Z`;

                      // Rotating Vref vector
                      const vRefLen = rHex * Math.min(1.155, pwmMa * (1 / (2 / Math.sqrt(3))));
                      const vRefX = cX + Math.cos(theta) * vRefLen;
                      const vRefY = cY - Math.sin(theta) * vRefLen;

                      // Phase instantaneous currents for 3-phase flow direction
                      const iA = Math.sin(theta);
                      const iB = Math.sin(theta - (2 * Math.PI) / 3);
                      const iC = Math.sin(theta + (2 * Math.PI) / 3);

                      return (
                        <g>
                          {/* Power Rails */}
                          <text x="24" y="56" fill="#ef4444" fontSize="11" fontFamily="system-ui, sans-serif" fontWeight="bold">+Vdc (400V)</text>
                          <line x1="24" y1="62" x2="310" y2="62" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
                          <text x="24" y="296" fill="#3b82f6" fontSize="11" fontFamily="system-ui, sans-serif" fontWeight="bold">GND (0V)</text>
                          <line x1="24" y1="282" x2="310" y2="282" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />

                          {/* DC Link Cap */}
                          <line x1="50" y1="62" x2="50" y2="145" stroke="#ef4444" strokeWidth="2" />
                          <line x1="38" y1="145" x2="62" y2="145" stroke="#cbd5e1" strokeWidth="2.5" />
                          <line x1="38" y1="155" x2="62" y2="155" stroke="#cbd5e1" strokeWidth="2.5" />
                          <line x1="50" y1="155" x2="50" y2="282" stroke="#3b82f6" strokeWidth="2" />
                          <circle cx="50" cy="62" r="3" fill="#ef4444" />
                          <circle cx="50" cy="282" r="3" fill="#3b82f6" />

                          {/* 3 Legs: Phase A, Phase B, Phase C */}
                          {[
                            { name: 'A', x: 105, qTop: 'Q1', qBot: 'Q2', color: '#ef4444', isTopOn: q1On, curVal: iA },
                            { name: 'B', x: 175, qTop: 'Q3', qBot: 'Q4', color: '#10b981', isTopOn: q3On, curVal: iB },
                            { name: 'C', x: 245, qTop: 'Q5', qBot: 'Q6', color: '#3b82f6', isTopOn: q5On, curVal: iC }
                          ].map((leg) => (
                            <g key={leg.name} transform={`translate(${leg.x}, 0)`}>
                              <circle cx="0" cy="62" r="3" fill="#ef4444" />
                              <line x1="0" y1="62" x2="0" y2="82" stroke="#f8fafc" strokeWidth="2" />
                              {/* Upper Switch */}
                              <rect x="-14" y="82" width="28" height="32" rx="4" fill={leg.isTopOn ? '#14532d' : '#161b22'} stroke={leg.isTopOn ? '#22c55e' : '#475569'} strokeWidth="1.5" />
                              <text x="0" y="102" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">{leg.qTop}</text>

                              {/* Midpoint Phase Node */}
                              <line x1="0" y1="114" x2="0" y2="172" stroke={leg.color} strokeWidth="2.5" />
                              <circle cx="0" cy="172" r="4" fill={leg.color} />
                              <text x="0" y="162" textAnchor="middle" fill={leg.color} fontSize="8" fontWeight="bold">Ph {leg.name}</text>

                              {/* Lower Switch */}
                              <line x1="0" y1="172" x2="0" y2="232" stroke="#f8fafc" strokeWidth="2" />
                              <rect x="-14" y="232" width="28" height="32" rx="4" fill={!leg.isTopOn ? '#14532d' : '#161b22'} stroke={!leg.isTopOn ? '#22c55e' : '#475569'} strokeWidth="1.5" />
                              <text x="0" y="252" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold">{leg.qBot}</text>
                              <line x1="0" y1="264" x2="0" y2="282" stroke="#3b82f6" strokeWidth="2" />
                              <circle cx="0" cy="282" r="3" fill="#3b82f6" />

                              {/* Phase output line to Load */}
                              <line x1="0" y1="172" x2={290 - leg.x} y2="172" stroke={leg.color} strokeWidth="2" />
                            </g>
                          ))}

                          {/* 3-Phase Star Load Box */}
                          <g transform="translate(290, 150)">
                            <rect x="0" y="0" width="40" height="44" rx="4" fill="#161b22" stroke="#e3b341" strokeWidth="1.5" />
                            <text x="20" y="18" textAnchor="middle" fill="#e3b341" fontSize="8" fontWeight="bold">3Φ LOAD</text>
                            <text x="20" y="32" textAnchor="middle" fill="#94a3b8" fontSize="7">Y-Connect</text>
                          </g>

                          {/* 3-PHASE ANIMATED CURRENT PARTICLES INTO LOAD */}
                          {!isShootThrough && (
                            <g>
                              {/* Phase A */}
                              {iA >= 0
                                ? renderCurrentDots([
                                    { x1: 105, y1: 62, x2: 105, y2: 172 },
                                    { x1: 105, y1: 172, x2: 290, y2: 172 }
                                  ], '#ef4444', 5, 'url(#glow-red)')
                                : renderCurrentDots([
                                    { x1: 290, y1: 172, x2: 105, y2: 172 },
                                    { x1: 105, y1: 172, x2: 105, y2: 282 }
                                  ], '#ef4444', 5, 'url(#glow-red)')}

                              {/* Phase B */}
                              {iB >= 0
                                ? renderCurrentDots([
                                    { x1: 175, y1: 62, x2: 175, y2: 172 },
                                    { x1: 175, y1: 172, x2: 290, y2: 172 }
                                  ], '#10b981', 5, 'url(#glow-emerald)')
                                : renderCurrentDots([
                                    { x1: 290, y1: 172, x2: 175, y2: 172 },
                                    { x1: 175, y1: 172, x2: 175, y2: 282 }
                                  ], '#10b981', 5, 'url(#glow-emerald)')}

                              {/* Phase C */}
                              {iC >= 0
                                ? renderCurrentDots([
                                    { x1: 245, y1: 62, x2: 245, y2: 172 },
                                    { x1: 245, y1: 172, x2: 290, y2: 172 }
                                  ], '#3b82f6', 5, 'url(#glow-emerald)')
                                : renderCurrentDots([
                                    { x1: 290, y1: 172, x2: 245, y2: 172 },
                                    { x1: 245, y1: 172, x2: 245, y2: 282 }
                                  ], '#3b82f6', 5, 'url(#glow-emerald)')}
                            </g>
                          )}

                          {/* EMBEDDED SVPWM α-β VECTOR HEXAGON COMPASS (FAR RIGHT) */}
                          <g>
                            <rect x="345" y="48" width="148" height="236" rx="6" fill="#090d16" stroke="#8957e5" strokeWidth="1" />
                            <text x="419" y="65" textAnchor="middle" fill="#d2a8ff" fontSize="8.5" fontWeight="bold">SVPWM VOLTAGE VECTOR</text>
                            <text x="419" y="78" textAnchor="middle" fill="#8b949e" fontSize="7">Complex α-β Plane</text>

                            {/* Hexagon Outline */}
                            <path d={hexPath} fill="#13112c" stroke="#8957e5" strokeWidth="1.5" />

                            {/* Center Axes */}
                            <line x1={cX - rHex - 8} y1={cY} x2={cX + rHex + 8} y2={cY} stroke="#334155" strokeWidth="1" />
                            <line x1={cX} y1={cY - rHex - 8} x2={cX} y2={cY + rHex + 8} stroke="#334155" strokeWidth="1" />
                            <text x={cX + rHex + 10} y={cY + 3} fill="#64748b" fontSize="7">α</text>
                            <text x={cX - 3} y={cY - rHex - 10} fill="#64748b" fontSize="7">β</text>

                            {/* Linear Limit Circle (Radius = rHex * 0.866) */}
                            <circle cx={cX} cy={cY} r={rHex * (Math.sqrt(3) / 2)} fill="none" stroke="#eab308" strokeWidth="1" strokeDasharray="3 2" />

                            {/* Rotating Reference Vector Vref */}
                            <line x1={cX} y1={cY} x2={vRefX} y2={vRefY} stroke="#f43f5e" strokeWidth="2.5" />
                            <circle cx={vRefX} cy={vRefY} r="4" fill="#f43f5e" filter="url(#glow-red)" />
                            <text x={cX} y={cY + rHex + 22} textAnchor="middle" fill="#f43f5e" fontSize="8" fontWeight="bold">
                              |Vref| = {(pwmMa * 100).toFixed(0)}% (Ma={pwmMa.toFixed(2)})
                            </text>
                            <text x={cX} y={cY + rHex + 33} textAnchor="middle" fill="#38bdf8" fontSize="7">
                              θ = {thetaDeg}° (Sector {Math.floor(thetaDeg / 60) + 1})
                            </text>
                            <rect x={cX - 35} y={cY + rHex + 38} width="70" height="14" rx="3" fill="#1e1b4b" stroke="#8957e5" strokeWidth="0.8" />
                            <text x={cX} y={cY + rHex + 49} textAnchor="middle" fill="#a855f7" fontSize="7" fontWeight="bold">
                              +15.5% DC GAIN
                            </text>
                          </g>
                        </g>
                      );
                    })()}

                    {/* SHOOT-THROUGH FLASH OVERLAY (IF t_dead == 0) */}
                    {isShootThrough && (
                      <g>
                        <line x1="145" y1="44" x2="145" y2="282" stroke="#ef4444" strokeWidth="6" strokeDasharray="4 4" filter="url(#glow-red)" />
                        <rect x="80" y="145" width="130" height="30" rx="6" fill="#ef4444" stroke="#ffffff" strokeWidth="2" className="animate-pulse" />
                        <text x="145" y="164" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="bold">
                          💥 SHOOT-THROUGH!
                        </text>
                      </g>
                    )}

                    {/* 7. SCHEMATIC FOOTER LEGEND */}
                    <line x1="24" y1="298" x2="490" y2="298" stroke="#1e293b" strokeWidth="1" />
                    <text x="24" y="312" fill="#64748b" fontSize="7.5" fontFamily="system-ui, -apple-system, sans-serif">
                      POWER FLOW: DC Bus → Switching Leg ({pwmModulationType.toUpperCase()}) → LC Filter (Lf/Cf) → Load
                    </text>
                    <text x="490" y="312" textAnchor="end" fill="#f97316" fontSize="7.5" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="bold">
                      ⚡ THD (IEC 61000-4-7 method) • IEEE 519-2022 Ref (≤1kV: 5% indiv / 8% THD)
                    </text>
                  </g>
                );
              })()}
            </g>
          )}
        </svg>
      </div>

        {/* --- MOSFET / SiC / GaN JUNCTION PHYSICS OVERLAY TOOLBAR --- */}
        {activeTopic === 'transistor' && (transistorType === 'mosfet' || transistorType === 'sic_mosfet' || transistorType === 'gan_hemt') && transistorSubView === 'junction' && (
          <div className="absolute top-2 right-2 z-20 flex flex-wrap gap-1.5 font-mono text-[10px]">
            <button
              onClick={() => setShowCurrentFlow(!showCurrentFlow)}
              className={`px-2 py-1 rounded border font-bold transition-all shadow-md ${
                showCurrentFlow ? 'bg-[#238636] border-[#3fb950] text-white' : 'bg-[#21262d] border-[#30363d] text-[#8b949e]'
              }`}
            >
              ⚡ Flow Overlay: {showCurrentFlow ? 'ON' : 'OFF'}
            </button>

            <button
              onClick={() => setCurrentVectorMode(currentVectorMode === 'electron' ? 'conventional' : 'electron')}
              className="px-2 py-1 rounded border border-[#58a6ff] bg-[#161b22] text-[#58a6ff] font-bold hover:bg-[#1f6beb]/20 shadow-md transition-all"
            >
              ⇄ Vector: {currentVectorMode === 'electron' ? 'Electron (e-)' : 'Conventional (Id)'}
            </button>

            <button
              onClick={() => setShowMillerModal(true)}
              className="px-2 py-1 rounded border border-[#d2a8ff] bg-[#161b22] text-[#d2a8ff] font-bold hover:bg-[#8957e5]/20 shadow-md transition-all"
            >
              ⚡ Miller Plateau Info
            </button>
          </div>
        )}

        {/* --- MOSFET / SiC / GaN PHYSICS INTERACTIVE HOTSPOT MODAL --- */}
        {activePhysicsHotspot && (() => {
          const info = (() => {
            switch (activePhysicsHotspot) {
              case 'p_gan':
                return {
                  title: 'p-GaN Gate (Enhancement Mode)',
                  what: 'P-doped gallium nitride crystal stack positioned directly above the AlGaN barrier.',
                  does: 'Lifts the conduction band above Fermi level at zero gate bias, depleting the 2DEG under the gate to ensure normally-OFF operation.',
                  matter: 'Crucial for power converter safety; prevents catastrophic shoot-through during gate-driver power loss.'
                };
              case 'algan':
                return {
                  title: 'AlGaN Barrier Layer (~25 nm)',
                  what: 'Wide-bandgap (Eg ≈ 4.0 eV) aluminium gallium nitride epitaxial layer grown on top of GaN.',
                  does: 'Generates intense spontaneous and piezoelectric polarization sheet charges (+σ_pol) at the heterointerface.',
                  matter: 'Induces the 2-Dimensional Electron Gas (2DEG) without intentional chemical doping, yielding extremely high mobility.'
                };
              case '2deg':
                return {
                  title: '2-Dimensional Electron Gas (2DEG) Quantum Well',
                  what: 'Ultra-dense sheet of electrons confined within a nanometer-thin potential well at the AlGaN/GaN interface.',
                  does: 'Transports load current between Source and Drain with electron mobility exceeding 2000 cm²/V·s and sheet density ~ 10¹³ cm⁻².',
                  matter: 'Zero minority carrier storage means Qrr = 0 ns! Eliminates diode reverse recovery switching loss completely.'
                };
              case 'gate':
                return {
                  title: 'Gate Terminal (N+ Poly-Si / Metal)',
                  what: 'Heavily doped polysilicon control electrode insulated from substrate by silicon dioxide (SiO2).',
                  does: 'Receives gate control voltage VGS to establish an electrostatic field across the gate oxide.',
                  matter: 'Controls channel formation with zero DC gate current (extremely high input impedance).'
                };
              case 'oxide':
                return {
                  title: 'SiO2 Gate Dielectric Oxide',
                  what: 'Thin insulating layer (~50 nm) of silicon dioxide between gate electrode and semiconductor substrate.',
                  does: 'Prevents DC gate current while allowing electrostatic field penetration into the P-body region.',
                  matter: 'Determines gate oxide voltage rating (VGS_max = ±20V) and input capacitance (Ciss).'
                };
              case 'source':
                return {
                  title: 'Source Terminal & Regions',
                  what: 'Heavily doped semiconductor ohmic contact connected to the source circuit terminal.',
                  does: 'Supplies majority charge carriers (electrons) into the conductive channel when turned ON.',
                  matter: 'Provides low-ohmic contact for source current and forms top boundary of channel.'
                };
              case 'pbody':
                return {
                  title: 'P-Body Region / Well',
                  what: 'P-type doped semiconductor region situated between N+ source and N- drift region.',
                  does: 'Inverts into an N-channel directly under the oxide when gate voltage VGS exceeds VTH.',
                  matter: 'Determines threshold voltage VTH and houses the intrinsic body diode.'
                };
              case 'channel':
                return {
                  title: 'N-Inversion Channel & Pinch-off Locus',
                  what: 'Electron-rich conductive channel formed in P-body surface directly under gate oxide.',
                  does: 'Connects N+ source to N- drift region. At Vds ≥ Vgs - Vth, the channel pinches off, maintaining constant saturation current.',
                  matter: 'Primary determinant of ON-state resistance RDS(on) in ohmic mode and saturation current in active mode.'
                };
              case 'drift':
                return {
                  title: 'N- Drift Layer (Voltage Blocking)',
                  what: 'Lightly doped epitaxial region supporting high OFF-state electric fields (Si: 0.3 MV/cm, SiC: 2.8 MV/cm).',
                  does: 'Blocks high drain-source voltage VDS during OFF-state cutoff mode.',
                  matter: 'SiC allows 10× thinner drift layer for the same breakdown voltage, reducing RDS(on) by ~100×.'
                };
              case 'drain':
                return {
                  title: 'Drain Substrate & Terminal (D)',
                  what: 'Heavily doped substrate at the bottom of the power switch connected to the drain metal.',
                  does: 'Collects electrons flowing down through drift layer and passes them to drain metal.',
                  matter: 'Provides low-resistance electrical connection and high thermal conductivity heat dissipation.'
                };
              case 'body_diode':
                return {
                  title: 'Intrinsic Body Diode',
                  what: 'PN junction diode formed by P-body region and N- drift region in every power MOSFET.',
                  does: 'Conducts reverse current from Source (Anode) to Drain (Cathode) when VDS falls below zero.',
                  matter: 'Acts as an inherent freewheeling diode in inductive switching bridges and half-bridges.'
                };
              default:
                return {
                  title: 'Power Semiconductor Switch',
                  what: 'Advanced solid-state power electronic transistor.',
                  does: 'High-speed switching and current control.',
                  matter: 'Essential building block of modern power converters and inverters.'
                };
            }
          })();

          return (
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-30 flex items-center justify-center p-4">
              <div className="bg-[#161b22] border border-[#8957e5] rounded-xl max-w-md w-full p-4 font-mono shadow-2xl space-y-3 animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between border-b border-[#30363d] pb-2">
                  <h4 className="text-xs font-bold text-[#d2a8ff] flex items-center gap-2">
                    <span>🔬</span> {info.title}
                  </h4>
                  <button onClick={() => setActivePhysicsHotspot(null)} className="text-[#8b949e] hover:text-white text-xs px-2.5 py-1 bg-[#21262d] hover:bg-[#30363d] rounded transition-all">
                    ✕ Close
                  </button>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="bg-[#0d1117] p-2.5 rounded border border-[#30363d]">
                    <span className="text-[#58a6ff] font-bold block mb-1">1. What is it?</span>
                    <p className="text-gray-300 text-[11px] leading-relaxed">{info.what}</p>
                  </div>
                  <div className="bg-[#0d1117] p-2.5 rounded border border-[#30363d]">
                    <span className="text-[#3fb950] font-bold block mb-1">2. What does it do?</span>
                    <p className="text-gray-300 text-[11px] leading-relaxed">{info.does}</p>
                  </div>
                  <div className="bg-[#0d1117] p-2.5 rounded border border-[#30363d]">
                    <span className="text-[#e3b341] font-bold block mb-1">3. Why does it matter in a Power MOSFET?</span>
                    <p className="text-gray-300 text-[11px] leading-relaxed">{info.matter}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* --- MILLER PLATEAU EDUCATIONAL MODAL --- */}
        {showMillerModal && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-30 flex items-center justify-center p-4">
            <div className="bg-[#161b22] border border-[#d2a8ff] rounded-xl max-w-lg w-full p-4 font-mono shadow-2xl space-y-3 animate-in fade-in zoom-in duration-200">
              <div className="flex items-center justify-between border-b border-[#30363d] pb-2">
                <h4 className="text-xs font-bold text-[#d2a8ff] flex items-center gap-2">
                  <span>⚡</span> MILLER EFFECT &amp; MILLER PLATEAU PHYSICS
                </h4>
                <button onClick={() => setShowMillerModal(false)} className="text-[#8b949e] hover:text-white text-xs px-2.5 py-1 bg-[#21262d] hover:bg-[#30363d] rounded transition-all">
                  ✕ Close
                </button>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="bg-[#0d1117] p-3 rounded border border-[#30363d] space-y-2">
                  <span className="text-[#e3b341] font-bold block border-b border-[#21262d] pb-1">Conceptual Waveform &amp; Gate Charge Stages:</span>
                  <div className="space-y-1.5 text-[11px] text-gray-300">
                    <p><strong className="text-[#58a6ff]">1. Gate Charge (t₀ → t₁):</strong> VGS rises from 0V to VTH=3.5V charging Cgs. VDS remains high (12V) and ID = 0A.</p>
                    <p><strong className="text-[#e3b341]">2. Miller Plateau (t₁ → t₂):</strong> VGS pauses at Vgp while VDS falls rapidly from 12V to 0.15V. All gate drive current charges reverse transfer capacitance Crss (Cgd).</p>
                    <p><strong className="text-[#3fb950]">3. Full Conduction (t₂ → t₃):</strong> VGS continues rising to VGS(drive) = 10.0V, achieving minimum ON-state resistance RDS(on) = 0.05Ω.</p>
                  </div>
                </div>

                <div className="bg-[#0d1117] p-3 rounded border border-[#da3633]/50 text-[11px] text-gray-300">
                  <span className="text-[#f85149] font-bold block mb-1">Switching Loss &amp; Thermal Impact:</span>
                  During the Miller plateau interval (t₁ → t₂), simultaneous high VDS and high ID produce peak switching power loss (P_sw = f_sw × E_sw). Faster gate drivers shorten the Miller plateau to minimize heating.
                </div>

                <p className="text-[10px] text-[#8b949e] italic text-center">
                  Note: This is an educational conceptual visualization connected to simulator switching loss calculations.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      )}

      {/* --- SCR EDUCATIONAL LEARNING PANELS (Requirements 3, 4, 5) --- */}
      {(centerWorkbenchTab === 'theory' || showTheoryDrawer) && activeTopic === 'scr' && (() => {
        const isTriggered = scrGatePulse || scrGateCurrent >= 35;
        const isConducting = scrFault === 'scr_short' || scrFault === 'dv_dt' || (scrFault !== 'gate_open' && scrLatched);
        const anodeCurrent = isConducting ? Math.max(0, (scrAnodeVin * 1.414 - 1.4) / Math.max(1, scrLoadRes)) : 0;
        const vPeak = scrAnodeVin * Math.SQRT2;
        const vdcAvg = (vPeak / Math.PI) * (1 + Math.cos((scrFiringAlpha * Math.PI) / 180));
        const condAngle = 180 - scrFiringAlpha;
        const holdingCurrent = 0.040; // 40mA
        const latchingCurrent = 0.080; // 80mA

        const isExp1Passed = activeScrExp === 1 && scrGateCurrent >= 35 && isConducting;
        const isExp2Passed = activeScrExp === 2 && (scrFiringAlpha === 30 || scrFiringAlpha === 60 || scrFiringAlpha === 90);
        const isExp3Passed = activeScrExp === 3 && scrLoadRes >= 4200 && !isConducting;
        const isExp4Passed = activeScrExp === 4 && latchingCurrent === 0.080 && holdingCurrent === 0.040;
        const isExp5Passed = activeScrExp === 5 && scrCommutationTime === 40;

        const isCurrentExpPassed =
          (activeScrExp === 1 && isExp1Passed) ||
          (activeScrExp === 2 && isExp2Passed) ||
          (activeScrExp === 3 && isExp3Passed) ||
          (activeScrExp === 4 && isExp4Passed) ||
          (activeScrExp === 5 && isExp5Passed);

        return (
          <div className="space-y-3 font-mono">
            {/* 3. CAUSE -> EFFECT LEARNING PANEL (Requirement 3) */}
            <div className="bg-[#0d1117] border border-[#e3b341]/60 rounded-xl p-3.5 shadow-xl space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#e3b341]">
                <div className="flex items-center gap-2">
                  <span>⚡</span>
                  <span className="uppercase tracking-wider">CAUSE → EFFECT: FIRING ANGLE (α) &amp; OUTPUT CONTROL</span>
                </div>
                <span className="text-[10px] text-[#8b949e] font-normal">
                  Topology Math: Vdc = (Vm / π) × (1 + cos α)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                {/* Cause */}
                <div className="bg-[#161b22] p-2.5 rounded border border-[#30363d]">
                  <span className="text-[#58a6ff] font-bold block mb-1">1. Firing Angle Setting (α)</span>
                  <p className="text-[#ffffff] text-sm font-bold">α = {scrFiringAlpha}°</p>
                  <p className="text-[10px] text-[#8b949e] mt-1">
                    Gate trigger pulse delay after AC zero-crossing.
                  </p>
                </div>

                {/* Intermediate Effect */}
                <div className="bg-[#161b22] p-2.5 rounded border border-[#30363d]">
                  <span className="text-[#d2a8ff] font-bold block mb-1">2. Conduction Interval (θ)</span>
                  <p className="text-[#ffffff] text-sm font-bold">θ = 180° − α = {condAngle}°</p>
                  <p className="text-[10px] text-[#8b949e] mt-1">
                    Duration per half-cycle during which SCR carries load current.
                  </p>
                </div>

                {/* Final Output Effect */}
                <div className="bg-[#161b22] p-2.5 rounded border border-[#3fb950]">
                  <span className="text-[#3fb950] font-bold block mb-1">3. Average Output (Vdc)</span>
                  <p className="text-[#3fb950] text-sm font-bold">Vdc = {vdcAvg.toFixed(1)} V DC</p>
                  <p className="text-[10px] text-[#8b949e] mt-1">
                    {scrFiringAlpha > 90
                      ? 'High α → Short conduction → Low Vdc output.'
                      : 'Low α → Long conduction → High Vdc output.'}
                  </p>
                </div>
              </div>
            </div>

            {/* 4. TURN-OFF / COMMUTATION EXPERIMENT PANEL (Requirement 4) */}
            <div className="bg-[#0d1117] border border-[#f85149]/50 rounded-xl p-3.5 shadow-xl space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-[#f85149]">
                <div className="flex items-center gap-2">
                  <span>🛡️</span>
                  <span className="uppercase tracking-wider">How Does an SCR Turn OFF? (Commutation Physics)</span>
                </div>
                <span className="text-[10px] text-[#8b949e] font-normal">
                  Holding Current Ih = 40mA | Commutation tq = {scrCommutationTime}µs
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                <div className="bg-[#161b22] p-2 rounded border border-[#30363d]">
                  <span className="text-[#8b949e] text-[9px] block">GATE PULSE:</span>
                  <b className={scrGatePulse ? 'text-[#3fb950]' : 'text-[#8b949e]'}>
                    {scrGatePulse ? 'HIGH (1)' : 'LOW (0)'}
                  </b>
                </div>

                <div className="bg-[#161b22] p-2 rounded border border-[#30363d]">
                  <span className="text-[#8b949e] text-[9px] block">SCR STATE:</span>
                  <b className={isConducting ? 'text-[#3fb950]' : 'text-[#f85149]'}>
                    {isConducting ? 'LATCHED ON' : 'BLOCKING OFF'}
                  </b>
                </div>

                <div className="bg-[#161b22] p-2 rounded border border-[#30363d]">
                  <span className="text-[#8b949e] text-[9px] block">ANODE CURRENT (IA):</span>
                  <b className="text-white">{anodeCurrent.toFixed(3)} A</b>
                </div>

                <div className="bg-[#161b22] p-2 rounded border border-[#30363d]">
                  <span className="text-[#8b949e] text-[9px] block">HOLDING CURRENT (IH):</span>
                  <b className="text-[#e3b341]">0.040 A (40mA)</b>
                </div>

                <div className="bg-[#161b22] p-2 rounded border border-[#30363d]">
                  <span className="text-[#8b949e] text-[9px] block">TURN-OFF CONDITION:</span>
                  <b className={anodeCurrent < 0.040 || !isConducting ? 'text-[#3fb950]' : 'text-[#f85149]'}>
                    {anodeCurrent < 0.040 || !isConducting ? '✔ MET (IA < IH)' : '✕ NOT MET (IA > IH)'}
                  </b>
                </div>
              </div>

              <p className="text-[11px] text-gray-300 leading-relaxed bg-[#161b22] p-2.5 rounded border border-[#30363d]">
                💡 <strong>Key Takeaway:</strong> Removing the gate pulse does <u>NOT</u> turn off a conducting SCR!
                The SCR remains latched ON as long as anode current IA exceeds holding current IH (40mA).
                Turn-off occurs only when IA falls below IH or when reverse voltage is applied during the circuit commutation time (tq = 40µs).
              </p>
            </div>

            {/* 5. VIRTUAL LAB EXPERIMENT MODE (Requirement 5) */}
            <div className="bg-[#0d1117] border border-[#58a6ff]/50 rounded-xl p-3.5 shadow-xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#30363d] pb-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#58a6ff]">
                  <span>🔬</span>
                  <span className="uppercase tracking-wider">VIRTUAL LAB EXPERIMENTS: PREDICT → ADJUST → OBSERVE</span>
                </div>
                {isCurrentExpPassed && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#238636] text-white animate-pulse">
                    ✔ EXPERIMENT {activeScrExp} COMPLETED CORRECTLY!
                  </span>
                )}
              </div>

              {/* Experiment Selector Tabs */}
              <div className="flex flex-wrap gap-1.5 text-xs">
                {[
                  { id: 1, label: 'Exp 1: Min Trigger Current (Igt)' },
                  { id: 2, label: 'Exp 2: Firing Angle (α) vs Vdc' },
                  { id: 3, label: 'Exp 3: Load Reduction Turn-OFF' },
                  { id: 4, label: 'Exp 4: Latching (Il) vs Holding (Ih)' },
                  { id: 5, label: 'Exp 5: Commutation Time (tq)' },
                ].map((exp) => (
                  <button
                    key={exp.id}
                    onClick={() => setActiveScrExp(exp.id)}
                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition-all cursor-pointer ${
                      activeScrExp === exp.id
                        ? 'bg-[#1f6beb] border-[#58a6ff] text-white shadow-md'
                        : 'bg-[#161b22] border-[#30363d] text-[#8b949e] hover:text-white'
                    }`}
                  >
                    {exp.label}
                  </button>
                ))}
              </div>

              {/* Active Experiment Detail Card */}
              <div className="bg-[#161b22] p-3 rounded-xl border border-[#30363d] space-y-2.5 text-xs">
                {activeScrExp === 1 && (
                  <div className="space-y-1.5">
                    <span className="text-[#58a6ff] font-bold block">Experiment 1: Find Minimum Gate Current (Igt)</span>
                    <p className="text-gray-300 text-[11px]">
                      <strong>Objective:</strong> Adjust the Gate Current IG slider up from 10mA to find the minimum threshold current required to trigger PNPN latching.
                    </p>
                    <div className="bg-[#0d1117] p-2 rounded text-[10px] text-gray-300 space-y-1">
                      <p>• Current Gate Setting: <strong className="text-white">{scrGateCurrent} mA</strong> (Required Igt = 35 mA)</p>
                      <p>• Result: {scrGateCurrent >= 35 ? <span className="text-[#3fb950] font-bold">✔ Trigger threshold reached! SCR latched ON.</span> : <span className="text-[#f85149]">✕ Below trigger threshold (IG &lt; 35mA). SCR remains in Forward Blocking.</span>}</p>
                    </div>
                  </div>
                )}

                {activeScrExp === 2 && (
                  <div className="space-y-1.5">
                    <span className="text-[#58a6ff] font-bold block">Experiment 2: Firing Angle (α) Control &amp; Vdc Output</span>
                    <p className="text-gray-300 text-[11px]">
                      <strong>Objective:</strong> Change firing angle α slider (15° to 135°) and observe the inverse relationship with average DC output voltage Vdc.
                    </p>
                    <div className="bg-[#0d1117] p-2 rounded text-[10px] text-gray-300 space-y-1">
                      <p>• Current Firing Angle: <strong className="text-white">α = {scrFiringAlpha}°</strong></p>
                      <p>• Average Output Vdc: <strong className="text-[#3fb950]">Vdc = {vdcAvg.toFixed(1)} V</strong></p>
                    </div>
                  </div>
                )}

                {activeScrExp === 3 && (
                  <div className="space-y-1.5">
                    <span className="text-[#58a6ff] font-bold block">Experiment 3: Anode Current Reduction Below Holding Current (Ih)</span>
                    <p className="text-gray-300 text-[11px]">
                      <strong>Objective:</strong> Increase Load Resistance Rl to reduce Anode Current IA below Holding Current Ih (40mA) and observe SCR turn-OFF.
                    </p>
                    <div className="bg-[#0d1117] p-2 rounded text-[10px] text-gray-300 space-y-1">
                      <p>• Current Load Resistance: <strong className="text-white">Rl = {scrLoadRes} Ω</strong> | IA = <strong className="text-white">{anodeCurrent.toFixed(3)} A</strong></p>
                      <p>• Result: {anodeCurrent < 0.040 ? <span className="text-[#3fb950] font-bold">✔ Anode current fell below IH (40mA)! SCR successfully un-latched and turned OFF.</span> : <span className="text-[#e3b341]">IA ({anodeCurrent.toFixed(2)}A) &gt; IH (0.04A). SCR remains conducting. Increase Rl &gt; 4200Ω.</span>}</p>
                    </div>
                  </div>
                )}

                {activeScrExp === 4 && (
                  <div className="space-y-1.5">
                    <span className="text-[#58a6ff] font-bold block">Experiment 4: Latching Current (Il) vs Holding Current (Ih)</span>
                    <p className="text-gray-300 text-[11px]">
                      <strong>Objective:</strong> Understand the difference between Latching Current (Il = 80mA) required during turn-ON to sustain latching, and Holding Current (Ih = 40mA) required to maintain ON-state.
                    </p>
                    <div className="bg-[#0d1117] p-2 rounded text-[10px] text-gray-300 space-y-1">
                      <p>• Latching Current Il: <strong className="text-[#3fb950]">80 mA (0.080 A)</strong> — Minimum current needed at turn-ON pulse end.</p>
                      <p>• Holding Current Ih: <strong className="text-[#e3b341]">40 mA (0.040 A)</strong> — Minimum current needed to maintain ON state.</p>
                    </div>
                  </div>
                )}

                {activeScrExp === 5 && (
                  <div className="space-y-1.5">
                    <span className="text-[#58a6ff] font-bold block">Experiment 5: Circuit Commutation Time (tq)</span>
                    <p className="text-gray-300 text-[11px]">
                      <strong>Objective:</strong> Observe how forced or natural commutation reduces anode current to zero and applies reverse voltage for duration t &ge; tq (40µs) to allow minority carrier recombination.
                    </p>
                    <div className="bg-[#0d1117] p-2 rounded text-[10px] text-gray-300 space-y-1">
                      <p>• Specified Commutation Time: <strong className="text-white">tq = {scrCommutationTime} µs</strong></p>
                      <p>• Recombination Status: <span className="text-[#3fb950] font-bold">✔ Minority carriers cleared from internal junctions J1, J2, J3.</span></p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

          {/* LIVE DIODE & SEMICONDUCTOR FIRING LOGIC INSPECTOR */}
          <div className="bg-[#0d1117] border border-[#3fb950]/50 rounded-xl p-3.5 flex flex-col gap-2.5 font-mono shadow-xl">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#3fb950]">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#e3b341] animate-pulse" />
                <span className="uppercase tracking-wider">
                  {activeTopic === 'transistor' || activeTopic === 'pwm'
                    ? 'GATE DRIVE & CONDUCTION INSPECTOR'
                    : 'LIVE DIODE & SEMICONDUCTOR FIRING LOGIC INSPECTOR'}
                </span>
              </div>
              <span className="text-[10px] text-[#8b949e] font-normal">Real Physics & Science Telemetry</span>
            </div>

            {/* LIVE DIODES BREAKDOWN GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {(() => {
                const radTime = (time * 3) % (Math.PI * 2);
                const degTime = Math.round((radTime * 180) / Math.PI);
                const isPos = Math.sin(radTime) >= 0;

                let diodesList: Array<{
                  tag: string;
                  anode: string;
                  cathode: string;
                  bias: string;
                  isConducting: boolean;
                  physics: string;
                }> = [];

                if (activeTopic === 'diode') {
                  const vAnode = Math.sin(time * 3) * (diodeAcVac * Math.SQRT2) + diodeBias;
                  const isCon = vAnode > 0.7 && diodeFault !== 'open';
                  diodesList = [
                    {
                      tag: 'D1 Main Power Diode',
                      anode: `${vAnode.toFixed(1)} V`,
                      cathode: `${isCon ? (vAnode - 0.7).toFixed(1) : '0.0'} V`,
                      bias: vAnode > 0.7 ? 'Forward Biased' : 'Reverse Biased',
                      isConducting: isCon,
                      physics: isCon
                        ? 'P-N Depletion region collapsed. Forward current flows with 0.7V junction drop.'
                        : `Reverse voltage applied. Depletion layer widened. Blocking reverse leakage.`,
                    },
                  ];
                } else if (activeTopic === 'rectifiers') {
                  if (rectifierType === 'half') {
                    diodesList = [
                      {
                        tag: 'D1 Half-Wave Diode',
                        anode: `${(Math.sin(radTime) * rectifierVac * Math.SQRT2).toFixed(1)} V`,
                        cathode: isPos ? `${(Math.sin(radTime) * rectifierVac * Math.SQRT2 - 0.7).toFixed(1)} V` : '0.0 V',
                        bias: isPos ? 'Forward Biased' : 'Reverse Biased',
                        isConducting: isPos,
                        physics: isPos
                          ? 'AC Phase 0°-180°: Positive half-cycle conducts to load.'
                          : 'AC Phase 180°-360°: Negative half-cycle clipped to 0V (Reverse Blocked).',
                      },
                    ];
                  } else if (rectifierType === 'center_tap') {
                    diodesList = [
                      {
                        tag: 'D1 Top Secondary Diode',
                        anode: `${(Math.sin(radTime) * rectifierVac * Math.SQRT2).toFixed(1)} V`,
                        cathode: isPos ? `${(Math.sin(radTime) * rectifierVac * Math.SQRT2 - 0.7).toFixed(1)} V` : '0.0 V',
                        bias: isPos ? 'Forward Biased' : 'Reverse Biased',
                        isConducting: isPos,
                        physics: isPos ? 'Conducts during positive half-cycle.' : 'Blocked during negative half-cycle (PIV = 2*Vm).',
                      },
                      {
                        tag: 'D2 Bottom Secondary Diode',
                        anode: `${(-Math.sin(radTime) * rectifierVac * Math.SQRT2).toFixed(1)} V`,
                        cathode: !isPos ? `${(-Math.sin(radTime) * rectifierVac * Math.SQRT2 - 0.7).toFixed(1)} V` : '0.0 V',
                        bias: !isPos ? 'Forward Biased' : 'Reverse Biased',
                        isConducting: !isPos,
                        physics: !isPos ? 'Conducts inverted negative half-cycle.' : 'Blocked during positive half-cycle.',
                      },
                    ];
                  } else if (rectifierType === 'full_bridge') {
                    diodesList = [
                      { tag: 'D1 Top-Left Diode', anode: 'AC Line', cathode: 'DC+ Bus', bias: isPos ? 'Forward' : 'Reverse', isConducting: isPos, physics: isPos ? 'Conducts positive half-cycle with D2' : 'Reverse blocked (PIV = Vm)' },
                      { tag: 'D2 Bot-Right Diode', anode: 'DC- Bus', cathode: 'AC Neutral', bias: isPos ? 'Forward' : 'Reverse', isConducting: isPos, physics: isPos ? 'Returns load current with D1' : 'Reverse blocked' },
                      { tag: 'D3 Top-Right Diode', anode: 'AC Neutral', cathode: 'DC+ Bus', bias: !isPos ? 'Forward' : 'Reverse', isConducting: !isPos, physics: !isPos ? 'Conducts negative half-cycle with D4' : 'Reverse blocked' },
                      { tag: 'D4 Bot-Left Diode', anode: 'DC- Bus', cathode: 'AC Line', bias: !isPos ? 'Forward' : 'Reverse', isConducting: !isPos, physics: !isPos ? 'Returns load current with D3' : 'Reverse blocked' },
                    ];
                  } else if (rectifierType === 'three_phase') {
                    const seq = Math.floor((degTime / 60) % 6);
                    const pairs = [
                      { top: 0, bot: 1 }, { top: 0, bot: 2 }, { top: 1, bot: 2 },
                      { top: 1, bot: 0 }, { top: 2, bot: 0 }, { top: 2, bot: 1 },
                    ];
                    const activePair = pairs[seq] || pairs[0];

                    diodesList = [
                      { tag: 'D1 (Phase A Top)', anode: 'Va', cathode: 'DC+', bias: activePair.top === 0 ? 'Forward' : 'Reverse', isConducting: activePair.top === 0, physics: activePair.top === 0 ? 'Highest positive voltage phase A' : 'Reverse blocked' },
                      { tag: 'D3 (Phase B Top)', anode: 'Vb', cathode: 'DC+', bias: activePair.top === 1 ? 'Forward' : 'Reverse', isConducting: activePair.top === 1, physics: activePair.top === 1 ? 'Highest positive voltage phase B' : 'Reverse blocked' },
                      { tag: 'D5 (Phase C Top)', anode: 'Vc', cathode: 'DC+', bias: activePair.top === 2 ? 'Forward' : 'Reverse', isConducting: activePair.top === 2, physics: activePair.top === 2 ? 'Highest positive voltage phase C' : 'Reverse blocked' },
                      { tag: 'D4 (Phase A Bot)', anode: 'DC-', cathode: 'Va', bias: activePair.bot === 0 ? 'Forward' : 'Reverse', isConducting: activePair.bot === 0, physics: activePair.bot === 0 ? 'Lowest negative voltage phase A' : 'Reverse blocked' },
                      { tag: 'D6 (Phase B Bot)', anode: 'DC-', cathode: 'Vb', bias: activePair.bot === 1 ? 'Forward' : 'Reverse', isConducting: activePair.bot === 1, physics: activePair.bot === 1 ? 'Lowest negative voltage phase B' : 'Reverse blocked' },
                      { tag: 'D2 (Phase C Bot)', anode: 'DC-', cathode: 'Vc', bias: activePair.bot === 2 ? 'Forward' : 'Reverse', isConducting: activePair.bot === 2, physics: activePair.bot === 2 ? 'Lowest negative voltage phase C' : 'Reverse blocked' },
                    ];
                  }
                } else if (activeTopic === 'transistor') {
                  const isCon = gateDriveOn && transistorFault !== 'gate_open';
                  const icVal = transistorType === 'bjt' && transistorCurrent > 5 ? 5 : transistorCurrent;
                  const ibVal = icVal / 50;
                  const vceSat = Math.min(1.2, Math.max(0.2, 0.3 + ((icVal - 0.1) / 4.9) * 0.5));
                  
                  if (transistorType === 'bjt') {
                    diodesList = [
                      {
                        tag: 'Q1 Power BJT NPN Switch',
                        anode: isCon ? `Ib = ${(ibVal * 1000).toFixed(0)} mA (Vbe = 0.70V)` : 'Ib = 0 mA (Vbe = 0.0V)',
                        cathode: isCon ? `Vce(sat) = ${vceSat.toFixed(2)} V` : `Vce = ${busVoltage.toFixed(1)} V`,
                        bias: isCon ? 'SATURATION MODE (ON)' : 'CUTOFF MODE (OFF)',
                        isConducting: isCon,
                        physics: isCon
                          ? `J_BE forward biased (Vbe=0.7V). High Base drive Ib=${(ibVal * 1000).toFixed(0)}mA forces transistor into Saturation. Collector current Ic=${icVal.toFixed(1)}A flows with low Vce(sat)=${vceSat.toFixed(2)}V.`
                          : `Base drive signal OFF (Ib=0mA). Transistor in Cutoff. Blocked DC rail voltage Vce=${busVoltage.toFixed(1)}V with zero load current.`,
                      },
                    ];
                  } else {
                    const simCond = liveSimState.deviceStates.conducting;
                    const simFail = liveSimState.deviceStates.gateOvervoltageFault || transistorFault === 'gate_open';
                    diodesList = [
                      {
                        tag: `${DEVICE_DATASHEETS[transistorType].partNumber} (${transistorType.toUpperCase()})`,
                        anode: simFail ? `FAULT: ${liveSimState.deviceStates.faultMessage}` : simCond ? `Vgs/Vge = ${gateDriveV.toFixed(1)} V (Drive ON)` : `Vgs/Vge = 0.0 V (Drive OFF)`,
                        cathode: simCond ? `Vds/Vce = ${liveSimState.voltages.vDeviceDrop.toFixed(2)} V | Pcond = ${liveSimState.losses.pCond.toFixed(1)} W` : `Vds/Vce = ${liveSimState.voltages.vDeviceDrop.toFixed(1)} V`,
                        bias: simFail ? 'FAULT / FAILED' : simCond ? 'ON State (Conduction)' : 'OFF State (Blocking)',
                        isConducting: simCond,
                        physics: simFail
                          ? `${liveSimState.deviceStates.faultMessage}. Output isolated (0 A).`
                          : simCond
                          ? `Channel active at Vgs=${gateDriveV.toFixed(1)}V. Id=${liveSimState.currents.iDevice.toFixed(1)}A, Vds=${liveSimState.voltages.vDeviceDrop.toFixed(2)}V, Pcond=${liveSimState.losses.pCond.toFixed(1)}W, Vout=${liveSimState.voltages.vOut.toFixed(2)}V.`
                          : `Gate below Vth (${DEVICE_DATASHEETS[transistorType].vthTyp}V). Full bus voltage ${busVoltage.toFixed(1)}V blocked.`,
                      },
                    ];
                  }
                } else if (activeTopic === 'scr' || activeTopic === 'controlled') {
                  const alpha = activeTopic === 'scr' ? scrFiringAlpha : firingAngle;
                  const isFired = degTime >= alpha && degTime <= 180;
                  diodesList = [
                    {
                      tag: 'SCR Thyristor 1',
                      anode: 'Anode Vin',
                      cathode: 'Load Vout',
                      bias: isFired ? 'Fired & Conducting' : 'Forward Blocking',
                      isConducting: isFired,
                      physics: isFired
                        ? `Gate pulse injected at α=${alpha}° → SCR latched ON → V_AK=1.4V drop.`
                        : `Phase angle θ=${degTime}° < α=${alpha}° → SCR holds forward blocking state until fired.`,
                    },
                  ];
                }

                return diodesList.map((d, i) => (
                  <div
                    key={i}
                    className={`p-2.5 rounded-lg border transition-all flex flex-col gap-1 ${
                      d.isConducting
                        ? 'bg-[#238636]/15 border-[#3fb950] text-[#3fb950]'
                        : 'bg-[#161b22] border-[#30363d] text-[#c9d1d9]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-white">{d.tag}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                          d.isConducting ? 'bg-[#238636] text-white' : 'bg-[#da3633]/20 text-[#f85149] border border-[#f85149]'
                        }`}
                      >
                        {d.isConducting ? '✔ CONDUCTING' : '✕ BLOCKING'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1 text-[10px] text-[#8b949e]">
                      <div>
                        {activeTopic === 'transistor' || activeTopic === 'pwm' ? 'Gate' : 'Anode'}: <b className="text-white">{d.anode}</b>
                      </div>
                      <div>
                        {activeTopic === 'transistor' || activeTopic === 'pwm'
                          ? (transistorType === 'igbt' ? 'Collector–Emitter' : 'Drain–Source')
                          : 'Cathode'}: <b className="text-white">{d.cathode}</b>
                      </div>
                    </div>
                    <p className="text-[10px] text-[#8b949e] leading-tight mt-0.5 border-t border-[#21262d] pt-1">
                      {d.physics}
                    </p>
                  </div>
                ));
              })()}
            </div>
          </div>

          {/* ON-NODE DYNAMIC EQUATIONS & LIVE PHYSICS TELEMETRY STRIP (Rec 18: Visual First) */}
          <div className="mt-2 bg-[#0d1117] border border-[#1e293b] rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs shadow-md shrink-0">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#10b981]" />
                <span>Live Physics Node:</span>
              </span>

              {activeTopic === 'diode' && (
                <>
                  <span className="px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/30 text-sky-300 text-[11px] font-bold">
                    V_D = {diodeBias > 0 ? (0.65 + diodeBias * 0.05).toFixed(2) : diodeBias.toFixed(2)} V
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
                    I_D = {diodeBias > 0.6 ? ((diodeBias - 0.65) * 100).toFixed(1) : '0.0'} mA
                  </span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30 text-purple-300 text-[11px] font-bold">
                    t_rr = {diodeType === 'schottky' ? '10' : diodeType === 'fast' ? '50' : '2000'} ns
                  </span>
                </>
              )}

              {activeTopic === 'rectifiers' && (
                <>
                  <span className="px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/30 text-sky-300 text-[11px] font-bold">
                    V_dc = {rectifierType === 'three_phase' ? (1.35 * rectifierVac).toFixed(1) : rectifierType === 'half' ? (0.45 * rectifierVac).toFixed(1) : (0.90 * rectifierVac).toFixed(1)} V
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
                    f_ripple = {rectifierType === 'three_phase' ? '300 Hz' : rectifierType === 'half' ? '50 Hz' : '100 Hz'}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
                    Ripple = {rectifierType === 'three_phase' ? '4.2%' : rectifierType === 'half' ? '121%' : '48%'}
                  </span>
                </>
              )}

              {activeTopic === 'transistor' && (
                <>
                  <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
                    V_ds = {gateDriveOn ? (transistorType === 'mosfet' ? '0.15' : '1.50') : busVoltage.toFixed(0)} V
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
                    I_load = {transistorCurrent} A
                  </span>
                  <span className="px-2 py-0.5 rounded bg-red-950/60 border border-red-500/30 text-red-300 text-[11px] font-bold">
                    P_sw = {(0.5 * busVoltage * transistorCurrent * (pwmFreq * 1e3) * 60e-9).toFixed(1)} W
                  </span>
                </>
              )}

              {activeTopic === 'scr' && (
                <>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
                    State: {scrLatched ? '✔ LATCHED (ON)' : '✕ FORWARD BLOCKING'}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/30 text-sky-300 text-[11px] font-bold">
                    α = {scrFiringAlpha}°
                  </span>
                  <span className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30 text-purple-300 text-[11px] font-bold">
                    I_gate = {scrGateCurrent} mA
                  </span>
                </>
              )}

              {activeTopic === 'controlled' && (
                <>
                  <span className="px-2 py-0.5 rounded bg-purple-950/60 border border-purple-500/30 text-purple-300 text-[11px] font-bold">
                    V_dc(α) = {(1.35 * 415 * Math.cos((firingAngle * Math.PI) / 180)).toFixed(1)} V
                  </span>
                  <span className="px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/30 text-sky-300 text-[11px] font-bold">
                    α = {firingAngle}°
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-950/60 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
                    Overlap μ = {(Math.sqrt(commutationLc) * 3.5).toFixed(1)}°
                  </span>
                </>
              )}

              {activeTopic === 'pwm' && (
                <>
                  <span className="px-2 py-0.5 rounded bg-pink-950/60 border border-pink-500/30 text-pink-300 text-[11px] font-bold">
                    V_1(rms) = {(pwmMa * (busVoltage / 2) / Math.SQRT2).toFixed(1)} V
                  </span>
                  <span className="px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/30 text-sky-300 text-[11px] font-bold">
                    Ma = {pwmMa.toFixed(2)} | Mf = {pwmMf}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
                    f_sw = {(pwmFc / 1000).toFixed(1)} kHz | t_dead = {pwmDeadTime.toFixed(1)} µs
                  </span>
                </>
              )}
            </div>

            <button
              onClick={() => {
                const next = !showTheoryDrawer;
                setShowTheoryDrawer(next);
                setCenterWorkbenchTab(next ? 'theory' : 'schematic');
              }}
              className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 transition-all flex items-center gap-1.5 cursor-pointer ml-auto"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{showTheoryDrawer || centerWorkbenchTab === 'theory' ? 'Collapse Theory' : 'Expand Academic Notebook'}</span>
            </button>
          </div>

          {/* ACADEMIC THEORY & FORMULAS / COMPARISON MATRIX VIEW */}
          {(showTheoryDrawer || centerWorkbenchTab === 'theory' || centerWorkbenchTab === 'matrix') && (
            <div className="flex flex-col gap-3 mt-2 flex-1 min-h-0 overflow-y-auto pr-1 border-t border-slate-800/80 pt-2">
              {/* RECTIFIER COMPARISON TABLE & SELECTED BRIDGE THEORY / FORMULAS (TOPIC 2) */}
              {activeTopic === 'rectifiers' && (
            <div className="flex flex-col gap-3">
              {/* COMPARISON MATRIX TABLE */}
              <div className="bg-[#0d1117] border border-[#30363d] rounded-xl p-3 flex flex-col gap-2 font-mono">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#58a6ff]">
                  <span className="uppercase tracking-wider">UNCONTROLLED RECTIFIERS COMPARISON MATRIX:</span>
                  <span className="text-[10px] text-[#8b949e]">Click row to select topology</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px] border-collapse">
                    <thead>
                      <tr className="border-b border-[#30363d] text-[#8b949e]">
                        <th className="py-1.5 px-2 font-semibold">Topology</th>
                        <th className="py-1.5 px-2 font-semibold">No. Diodes</th>
                        <th className="py-1.5 px-2 font-semibold">Ripple Freq</th>
                        <th className="py-1.5 px-2 font-semibold">Ripple Factor</th>
                        <th className="py-1.5 px-2 font-semibold">PIV</th>
                        <th className="py-1.5 px-2 font-semibold">TUF</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { id: 'half', name: '1-Phase Half Wave', diodes: '1 Diode', freq: 'fs (50 Hz)', ripple: '121%', piv: 'Vm', tuf: '0.286' },
                        { id: 'center_tap', name: '1-Phase Center Tapped', diodes: '2 Diodes', freq: '2fs (100 Hz)', ripple: '48%', piv: '2Vm', tuf: '0.693' },
                        { id: 'full_bridge', name: '1-Phase Bridge (Graetz)', diodes: '4 Diodes', freq: '2fs (100 Hz)', ripple: '48%', piv: 'Vm', tuf: '0.812' },
                        { id: 'three_phase', name: '3-Phase 6-Pulse Diode', diodes: '6 Diodes', freq: '6fs (300 Hz)', ripple: '4.2%', piv: 'VLL_peak', tuf: '0.955' },
                      ].map((row) => (
                        <tr
                          key={row.id}
                          onClick={() => setRectifierType(row.id as any)}
                          className={`cursor-pointer transition-colors border-b border-[#21262d] ${
                            rectifierType === row.id
                              ? 'bg-[#1f6beb]/20 text-white font-bold border-l-4 border-l-[#58a6ff]'
                              : 'text-[#c9d1d9] hover:bg-[#161b22]'
                          }`}
                        >
                          <td className="py-1.5 px-2">{row.name}</td>
                          <td className="py-1.5 px-2 text-[#e3b341]">{row.diodes}</td>
                          <td className="py-1.5 px-2 text-[#58a6ff]">{row.freq}</td>
                          <td className={`py-1.5 px-2 ${row.id === 'three_phase' ? 'text-[#3fb950]' : row.id === 'half' ? 'text-[#f85149]' : 'text-[#e3b341]'}`}>
                            {row.ripple}
                          </td>
                          <td className="py-1.5 px-2 text-[#c9d1d9]">{row.piv}</td>
                          <td className="py-1.5 px-2 text-[#3fb950]">{row.tuf}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* DYNAMIC THEORY & GOVERNING FORMULAS CARD FOR SELECTED BRIDGE */}
              {(() => {
                const Vrms = rectifierVac;
                const Rl = rectifierLoad;
                let title = '';
                let theoryText = '';
                let formulas: Array<{ label: string; expr: string; value: string; desc: string }> = [];
                let designNotes: string[] = [];

                if (rectifierType === 'half') {
                  const Vm = Math.SQRT2 * Vrms;
                  const VdcIdeal = Vm / Math.PI;
                  const VdcReal = Math.max(0, VdcIdeal - 0.7);
                  const VrmsOut = Vm / 2;
                  const Idc = VdcReal / Rl;
                  const PIV = Vm;
                  title = '1-PHASE HALF-WAVE RECTIFIER (1 DIODE TOPOLOGY)';
                  theoryText =
                    'Converts single-phase AC input into pulsating DC using 1 diode. The diode conducts only during the positive half-cycle (0 ≤ ωt ≤ π). During the negative half-cycle (π ≤ ωt ≤ 2π), the diode is reverse biased and blocks current flow, producing zero output voltage.';
                  formulas = [
                    {
                      label: 'Average DC Output Voltage (Vdc)',
                      expr: 'Vdc = Vm / π = (√2 × Vrms) / π',
                      value: `${VdcReal.toFixed(2)} V (Ideal: ${VdcIdeal.toFixed(2)} V)`,
                      desc: 'DC component evaluated over full 2π period minus 0.7V diode drop.',
                    },
                    {
                      label: 'RMS Output Voltage (Vrms_out)',
                      expr: 'Vrms_out = Vm / 2 = (√2 × Vrms) / 2',
                      value: `${VrmsOut.toFixed(2)} V`,
                      desc: 'Effective heating value of pulsating output waveform.',
                    },
                    {
                      label: 'Peak Inverse Voltage (PIV)',
                      expr: 'PIV = Vm = √2 × Vrms',
                      value: `${PIV.toFixed(2)} V`,
                      desc: 'Maximum reverse voltage applied across diode during negative half-cycle.',
                    },
                    {
                      label: 'Ripple Factor (RF)',
                      expr: 'RF = √((Vrms_out / Vdc)² - 1) = √((π/2)² - 1)',
                      value: '1.211 (121.1% AC ripple content)',
                      desc: 'Extremely high AC ripple requires large C filter for smoothing.',
                    },
                    {
                      label: 'Form Factor (FF) & TUF',
                      expr: 'FF = Vrms_out / Vdc = 1.571 | TUF = 0.286',
                      value: 'FF = 1.57 | TUF = 28.6%',
                      desc: 'Low transformer utilization due to DC core saturation risk.',
                    },
                  ];
                  designNotes = [
                    'Disadvantage: High ripple factor (121%) and low efficiency (40.6%).',
                    'DC magnetization risk in transformer core due to unidirectional current pulses.',
                    'Primarily used only in low-cost, minimal-power auxiliary electronics.',
                  ];
                } else if (rectifierType === 'center_tap') {
                  const Vm = Math.SQRT2 * Vrms;
                  const VdcIdeal = (2 * Vm) / Math.PI;
                  const VdcReal = Math.max(0, VdcIdeal - 0.7);
                  const VrmsOut = Vm / Math.SQRT2;
                  const Idc = VdcReal / Rl;
                  const PIV = 2 * Vm;
                  title = '1-PHASE CENTER-TAPPED FULL-WAVE RECTIFIER (2 DIODE TOPOLOGY)';
                  theoryText =
                    'Converts both positive and negative half-cycles of single-phase AC using 2 diodes and a center-tapped transformer. D1 conducts during 0 ≤ ωt ≤ π; D2 conducts during π ≤ ωt ≤ 2π with phase inverted by secondary winding tap.';
                  formulas = [
                    {
                      label: 'Average DC Output Voltage (Vdc)',
                      expr: 'Vdc = (2 × Vm) / π = (2√2 × Vrms) / π',
                      value: `${VdcReal.toFixed(2)} V (Ideal: ${VdcIdeal.toFixed(2)} V)`,
                      desc: 'Twice the DC output of half-wave rectifier for same secondary voltage.',
                    },
                    {
                      label: 'RMS Output Voltage (Vrms_out)',
                      expr: 'Vrms_out = Vm / √2 = Vrms',
                      value: `${VrmsOut.toFixed(2)} V`,
                      desc: 'RMS voltage equal to secondary half-winding RMS voltage.',
                    },
                    {
                      label: 'Peak Inverse Voltage (PIV)',
                      expr: 'PIV = 2 × Vm = 2√2 × Vrms',
                      value: `${PIV.toFixed(2)} V (CRITICAL DESIGN LIMIT)`,
                      desc: 'Diodes must withstand 2× peak voltage due to center-tap geometry!',
                    },
                    {
                      label: 'Ripple Factor (RF) & Frequency',
                      expr: 'RF = √((π / 2√2)² - 1) = 0.482 | fripple = 2 × fs',
                      value: '48.2% ripple | 100 Hz output frequency',
                      desc: 'Easier to filter than half-wave due to double pulse rate.',
                    },
                    {
                      label: 'Form Factor (FF) & TUF',
                      expr: 'FF = 1.111 | TUF = 0.693',
                      value: 'FF = 1.11 | TUF = 69.3%',
                      desc: 'Higher transformer utilization than half-wave; no core DC saturation.',
                    },
                  ];
                  designNotes = [
                    'Requires custom center-tapped transformer (adds weight and manufacturing cost).',
                    'Diodes require 2× PIV rating compared to bridge rectifier.',
                    'Ideal for low-voltage output power supplies where single 0.7V diode drop matters.',
                  ];
                } else if (rectifierType === 'full_bridge') {
                  const Vm = Math.SQRT2 * Vrms;
                  const VdcIdeal = (2 * Vm) / Math.PI;
                  const VdcReal = Math.max(0, VdcIdeal - 1.4);
                  const VrmsOut = Vm / Math.SQRT2;
                  const Idc = VdcReal / Rl;
                  const PIV = Vm;
                  title = '1-PHASE GRAETZ FULL-BRIDGE RECTIFIER (4 DIODE TOPOLOGY)';
                  theoryText =
                    'Standard full-wave bridge topology using 4 diodes. During positive half-cycle, D1 and D2 conduct in series. During negative half-cycle, D3 and D4 conduct. Does NOT require a center-tapped transformer and halves the required diode PIV rating.';
                  formulas = [
                    {
                      label: 'Average DC Output Voltage (Vdc)',
                      expr: 'Vdc = (2 × Vm) / π - 2V_F = (2√2 × Vrms) / π - 1.4V',
                      value: `${VdcReal.toFixed(2)} V (Ideal: ${VdcIdeal.toFixed(2)} V)`,
                      desc: 'Accounts for 2 conduction diode drops (2 × 0.7V = 1.4V).',
                    },
                    {
                      label: 'RMS Output Voltage (Vrms_out)',
                      expr: 'Vrms_out = Vm / √2 = Vrms',
                      value: `${VrmsOut.toFixed(2)} V`,
                      desc: 'Full-wave output RMS voltage.',
                    },
                    {
                      label: 'Peak Inverse Voltage (PIV)',
                      expr: 'PIV = Vm = √2 × Vrms',
                      value: `${PIV.toFixed(2)} V (50% of Center-Tap PIV!)`,
                      desc: 'Each diode only withstands 1× Vm peak reverse voltage.',
                    },
                    {
                      label: 'Ripple Factor (RF) & Frequency',
                      expr: 'RF = 0.482 (48.2%) | fripple = 2 × fs = 100 Hz',
                      value: '48.2% ripple | 100 Hz output frequency',
                      desc: 'Ripple frequency is twice input line frequency.',
                    },
                    {
                      label: 'Form Factor (FF) & TUF',
                      expr: 'FF = 1.111 | TUF = 0.812 (81.2%)',
                      value: 'FF = 1.11 | TUF = 81.2%',
                      desc: 'Highest transformer utilization among 1-phase rectifiers.',
                    },
                  ];
                  designNotes = [
                    'Industry standard topology for single-phase power supplies and motor drives.',
                    'Only 1× Vm PIV required per diode simplifies semiconductor selection.',
                    'Two diode forward drops (1.4V total) slightly reduce low-voltage efficiency.',
                  ];
                } else if (rectifierType === 'three_phase') {
                  const VLL = Vrms;
                  const VmLL = Math.SQRT2 * VLL;
                  const VphRms = VLL / Math.sqrt(3);
                  const VmPh = Math.SQRT2 * VphRms;
                  const VdcIdeal = (3 * VmLL) / Math.PI;
                  const VdcReal = Math.max(0, VdcIdeal - 1.4);
                  const VrmsOut = VmLL * Math.sqrt(0.5 + (3 * Math.sqrt(3)) / (4 * Math.PI));
                  const Idc = VdcReal / Rl;
                  const PIV = VmLL;
                  title = '3-PHASE 6-PULSE DIODE BRIDGE RECTIFIER (6 DIODE TOPOLOGY)';
                  theoryText =
                    'Converts 3-phase AC input into continuous DC with 6 pulses per AC cycle. At any instant, 2 diodes conduct simultaneously: 1 top diode connected to highest positive phase voltage and 1 bottom diode connected to lowest negative phase voltage. Commutation occurs every 60°.';
                  formulas = [
                    {
                      label: 'Average DC Output Voltage (Vdc)',
                      expr: 'Vdc = (3 × Vm,LL) / π = (3√2 × VLL) / π ≈ 1.35 × VLL',
                      value: `${VdcReal.toFixed(2)} V (Ideal: ${VdcIdeal.toFixed(2)} V)`,
                      desc: 'Extremely high DC conversion efficiency (1.35 × Line-to-Line RMS).',
                    },
                    {
                      label: 'RMS Output Voltage (Vrms_out)',
                      expr: 'Vrms_out = Vm,LL × √(0.5 + 3√3 / 4π) ≈ 1.3516 × VLL',
                      value: `${VrmsOut.toFixed(2)} V`,
                      desc: 'RMS voltage very close to DC average voltage.',
                    },
                    {
                      label: 'Peak Inverse Voltage (PIV)',
                      expr: 'PIV = Vm,LL = √2 × VLL = √6 × Vph',
                      value: `${PIV.toFixed(2)} V`,
                      desc: 'Peak line-to-line voltage across non-conducting diodes.',
                    },
                    {
                      label: 'Ripple Factor (RF) & Frequency',
                      expr: 'RF = √((Vrms_out / Vdc)² - 1) ≈ 0.042 (4.2%) | fripple = 6 × fs',
                      value: '4.2% LOW RIPPLE | 300 Hz output frequency',
                      desc: 'Ultra-low natural ripple often requires minimal or no output filter capacitor!',
                    },
                    {
                      label: 'Form Factor (FF) & TUF',
                      expr: 'FF = 1.0009 | TUF = 0.955 (95.5%)',
                      value: 'FF = 1.0009 | TUF = 95.5%',
                      desc: 'Near-unity Form Factor indicates almost pure DC waveform.',
                    },
                  ];
                  designNotes = [
                    'Standard topology for industrial VFD motor drives, EV fast chargers, and DC microgrids.',
                    'Low 4.2% ripple dramatically reduces DC link filter capacitor size.',
                    'Each diode conducts for 120° per AC period with 60° commutation intervals.',
                  ];
                }

                return (
                  <div className="bg-[#0d1117] border border-[#58a6ff]/50 rounded-xl p-3.5 flex flex-col gap-3 font-mono shadow-xl">
                    <div className="flex items-center justify-between border-b border-[#21262d] pb-2 text-xs font-bold text-[#58a6ff]">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#58a6ff]" />
                        <span className="uppercase tracking-wider">GOVERNING FORMULAS &amp; ACADEMIC THEORY</span>
                      </div>
                      <span className="text-[10px] text-[#3fb950] font-extrabold bg-[#238636]/20 px-2 py-0.5 rounded border border-[#3fb950]/40">
                        {title}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#c9d1d9] leading-relaxed bg-[#161b22] p-2.5 rounded-lg border border-[#30363d]">
                      {theoryText}
                    </p>

                    {/* FORMULA & COMPUTED PARAMETERS GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {formulas.map((f, idx) => (
                        <div key={idx} className="bg-[#161b22] border border-[#21262d] p-2.5 rounded-lg flex flex-col gap-1">
                          <div className="flex items-center justify-between text-[10px] text-[#8b949e]">
                            <span className="font-bold text-white">{f.label}</span>
                          </div>
                          <div className="text-[11px] text-[#e3b341] font-bold bg-[#0d1117] px-2 py-1 rounded border border-[#30363d]">
                            {f.expr}
                          </div>
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-[#8b949e]">Evaluated:</span>
                            <span className="text-[#3fb950] font-extrabold">{f.value}</span>
                          </div>
                          <p className="text-[9.5px] text-[#8b949e] leading-tight border-t border-[#21262d] pt-1">
                            {f.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* TOPOLOGY DESIGN & ENGINEERING NOTES */}
                    <div className="bg-[#161b22] border border-[#e3b341]/30 p-2.5 rounded-lg flex flex-col gap-1">
                      <span className="text-[10px] font-bold text-[#e3b341] uppercase flex items-center gap-1">
                        💡 Key Engineering Trade-offs &amp; Design Criteria:
                      </span>
                      <ul className="list-disc list-inside text-[10px] text-[#c9d1d9] space-y-0.5">
                        {designNotes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* TRANSISTOR SWITCH COMPARISON TABLE & THEORY (MODULE 3) */}
          {activeTopic === 'transistor' && (
            <div className="flex flex-col gap-3">
              <div className="bg-[#0d1117] border border-[#30363d] rounded-xl p-3 flex flex-col gap-2 font-mono">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#8957e5]">
                  <span className="uppercase tracking-wider">TRANSISTOR SWITCH TECHNOLOGY COMPARISON MATRIX:</span>
                  <span className="text-[10px] text-[#8b949e]">Click row to select device</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[11px] border-collapse">
                    <thead>
                      <tr className="border-b border-[#30363d] text-[#8b949e]">
                        <th className="py-1.5 px-2 font-semibold">Device</th>
                        <th className="py-1.5 px-2 font-semibold">Control Type</th>
                        <th className="py-1.5 px-2 font-semibold">Drive Requirement</th>
                        <th className="py-1.5 px-2 font-semibold">Vsat / Vds(on)</th>
                        <th className="py-1.5 px-2 font-semibold">Switching Speed</th>
                        <th className="py-1.5 px-2 font-semibold">Application in Battery Chargers</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        {
                          id: 'bjt',
                          name: 'BJT (NPN)',
                          control: 'Current Controlled',
                          drive: '100mA Base Current (Ib)',
                          vsat: '0.30V (Vce_sat)',
                          speed: 'Slow (<20 kHz)',
                          app: 'Legacy low power supplies & linear regulators'
                        },
                        {
                          id: 'mosfet',
                          name: 'Power MOSFET',
                          control: 'Voltage Controlled',
                          drive: '10V Gate Voltage (Vgs)',
                          vsat: '0.15V (Vds_on)',
                          speed: 'Ultra-Fast (>100 kHz)',
                          app: 'High efficiency SMPS & USB-C fast chargers (<600V)'
                        },
                        {
                          id: 'igbt',
                          name: 'IGBT',
                          control: 'Voltage Controlled',
                          drive: '10V Gate Voltage (Vge)',
                          vsat: '1.50V (Vce_sat)',
                          speed: 'Medium-High (20-100 kHz)',
                          app: 'Modern high-power EV chargers (>600V) replacing old SCRs'
                        }
                      ].map((row) => (
                        <tr
                          key={row.id}
                          onClick={() => setTransistorType(row.id as any)}
                          className={`cursor-pointer transition-colors border-b border-[#21262d] ${
                            transistorType === row.id
                              ? 'bg-[#8957e5]/20 text-white font-bold border-l-4 border-l-[#8957e5]'
                              : 'text-[#c9d1d9] hover:bg-[#161b22]'
                          }`}
                        >
                          <td className="py-1.5 px-2 text-[#d2a8ff] font-bold">{row.name}</td>
                          <td className="py-1.5 px-2 text-[#58a6ff]">{row.control}</td>
                          <td className="py-1.5 px-2 text-[#e3b341]">{row.drive}</td>
                          <td className="py-1.5 px-2 text-[#3fb950] font-bold">{row.vsat}</td>
                          <td className="py-1.5 px-2 text-[#d2a8ff]">{row.speed}</td>
                          <td className="py-1.5 px-2 text-[#8b949e]">{row.app}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* DYNAMIC TRANSISTOR THEORY & FORMULAS CARD */}
              <div className="bg-[#0d1117] border border-[#8957e5]/50 rounded-xl p-3.5 flex flex-col gap-2.5 font-mono shadow-xl">
                <div className="flex items-center justify-between border-b border-[#21262d] pb-2 text-xs font-bold text-[#d2a8ff]">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#d2a8ff]" />
                    <span className="uppercase tracking-wider">TRANSISTOR GOVERNING FORMULAS: {transistorType.toUpperCase()}</span>
                  </div>
                  <span className="text-[10px] text-[#e3b341] font-extrabold bg-[#e3b341]/10 px-2 py-0.5 rounded border border-[#e3b341]/30">
                    {transistorType === 'bjt' ? 'Current Driven' : 'Voltage Driven'}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[10px]">
                  <div className="bg-[#161b22] p-2 rounded border border-[#30363d]">
                    <div className="text-[#8b949e] font-bold">Conduction Loss:</div>
                    <div className="text-[#3fb950] font-bold text-[11px] my-0.5">
                      {transistorType === 'mosfet' ? 'P_cond = I_d² × R_ds(on)' : 'P_cond = V_ce(sat) × I_c'}
                    </div>
                    <p className="text-[#8b949e] text-[9px]">
                      {transistorType === 'mosfet' ? 'Dominated by RDS(on) resistance at high current.' : 'Fixed collector voltage drop in saturation mode.'}
                    </p>
                  </div>
                  <div className="bg-[#161b22] p-2 rounded border border-[#30363d]">
                    <div className="text-[#8b949e] font-bold">Switching Loss:</div>
                    <div className="text-[#d2a8ff] font-bold text-[11px] my-0.5">
                      P_sw = 0.5 × V_dc × I_load × (t_on + t_off) × f_sw
                    </div>
                    <p className="text-[#8b949e] text-[9px]">
                      Proportional to switching frequency and overlap duration.
                    </p>
                  </div>
                  <div className="bg-[#161b22] p-2 rounded border border-[#30363d]">
                    <div className="text-[#8b949e] font-bold">Thermal Junction Temp:</div>
                    <div className="text-[#e3b341] font-bold text-[11px] my-0.5">
                      T_j = T_ambient + P_total × R_th(j-a)
                    </div>
                    <p className="text-[#8b949e] text-[9px]">
                      Determines heatsink design requirement to prevent thermal runaway.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PULSE WIDTH MODULATION (PWM) COMPARISON MATRIX & GOVERNING THEORY (TOPIC 6) */}
          {activeTopic === 'pwm' && (() => {
            const vDcHalf = busVoltage / 2;
            const v1RmsHalf = (pwmMa * vDcHalf) / Math.SQRT2;
            const v1RmsFull = (pwmMa * busVoltage) / Math.SQRT2;
            const v1RmsMaxHalf = (4 / Math.PI) * (vDcHalf / Math.SQRT2);
            const loadR = Math.max(1, rectifierLoad || 20);
            const i1Rms = v1RmsHalf / loadR;
            const mfActual = pwmFc / pwmF1;
            const isMfOdd = Math.round(mfActual) % 2 === 1;
            const deltaVdt = (4 * pwmFc * (pwmDeadTime * 1e-6) * busVoltage);
            const f0Cutoff = 1 / (2 * Math.PI * Math.sqrt(2e-3 * 20e-6)); // 795.8 Hz for L=2mH, C=20uF
            const attenDb = 40 * Math.log10(Math.max(1, pwmFc / f0Cutoff));
            const pCondEst = 2 * Math.pow(i1Rms, 2) * 0.025; // 25 mOhm MOSFET
            const pSwEst = 2 * pwmFc * busVoltage * (i1Rms * 0.636) * (60e-9 + 80e-9); // tr=60ns, tf=80ns

            return (
              <div className="flex flex-col gap-3">
                {/* PWM INVERTER TOPOLOGIES COMPARISON MATRIX */}
                <div className="bg-[#0d1117] border border-[#30363d] rounded-xl p-3 flex flex-col gap-2 font-mono">
                  <div className="flex items-center justify-between text-[11px] font-bold text-pink-400">
                    <span className="uppercase tracking-wider">PWM MODULATION TECHNIQUES COMPARISON MATRIX:</span>
                    <span className="text-[10px] text-[#8b949e]">Click row to select modulation mode</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px] border-collapse">
                      <thead>
                        <tr className="border-b border-[#30363d] text-[#8b949e]">
                          <th className="py-1.5 px-2 font-semibold">Technique</th>
                          <th className="py-1.5 px-2 font-semibold">Switches</th>
                          <th className="py-1.5 px-2 font-semibold">Output Voltage Levels</th>
                          <th className="py-1.5 px-2 font-semibold">Harmonic Peak</th>
                          <th className="py-1.5 px-2 font-semibold">Linear V1(peak)</th>
                          <th className="py-1.5 px-2 font-semibold">Filter Size</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            id: 'spwm',
                            name: 'Half-Bridge SPWM',
                            switches: '2 Switches',
                            levels: '2 Levels (±Vdc/2)',
                            harmonic: 'At carrier fc',
                            gain: '0.50 × Vdc',
                            filter: '1.0× Baseline (Standard LC)',
                            color: 'text-pink-300'
                          },
                          {
                            id: 'bipolar',
                            name: 'Full-Bridge Bipolar SPWM',
                            switches: '4 Switches',
                            levels: '2 Levels (±Vdc)',
                            harmonic: 'At carrier fc',
                            gain: '1.00 × Vdc',
                            filter: '1.0× Baseline',
                            color: 'text-sky-300'
                          },
                          {
                            id: 'unipolar',
                            name: 'Full-Bridge Unipolar SPWM',
                            switches: '4 Switches',
                            levels: '3 Levels (+Vdc, 0, -Vdc)',
                            harmonic: 'Doubled at 2×fc',
                            gain: '1.00 × Vdc',
                            filter: '0.25× Compact (4× smaller LC)',
                            color: 'text-emerald-300'
                          },
                          {
                            id: 'svpwm',
                            name: 'Space Vector PWM (SVPWM)',
                            switches: '6 Switches (3-Phase)',
                            levels: 'Hexagonal Sectors I-VI',
                            harmonic: 'At carrier fc',
                            gain: '0.577 × Vdc (+15.5%)',
                            filter: 'Optimal (Minimum THD)',
                            color: 'text-purple-300'
                          }
                        ].map((row) => (
                          <tr
                            key={row.id}
                            onClick={() => setPwmModulationType(row.id as any)}
                            className={`cursor-pointer transition-colors border-b border-[#21262d] ${
                              pwmModulationType === row.id
                                ? 'bg-pink-500/20 text-white font-bold border-l-4 border-l-pink-400'
                                : 'text-[#c9d1d9] hover:bg-[#161b22]'
                            }`}
                          >
                            <td className={`py-1.5 px-2 font-bold ${row.color}`}>{row.name}</td>
                            <td className="py-1.5 px-2 text-[#e3b341]">{row.switches}</td>
                            <td className="py-1.5 px-2 text-[#58a6ff]">{row.levels}</td>
                            <td className="py-1.5 px-2 text-pink-300">{row.harmonic}</td>
                            <td className="py-1.5 px-2 text-[#3fb950] font-bold">{row.gain}</td>
                            <td className="py-1.5 px-2 text-[#8b949e]">{row.filter}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* DYNAMIC PWM GOVERNING FORMULAS & THEORY CARD */}
                <div className="bg-[#0d1117] border border-pink-500/50 rounded-xl p-3.5 flex flex-col gap-3 font-mono shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#21262d] pb-2 text-xs font-bold text-pink-400">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-pink-400" />
                      <span className="uppercase tracking-wider">
                        PULSE WIDTH MODULATION GOVERNING PHYSICS &amp; FORMULAS
                      </span>
                    </div>
                    <span className="text-[10px] text-pink-300 font-extrabold bg-pink-500/20 px-2 py-0.5 rounded border border-pink-500/40">
                      {pwmModulationType.toUpperCase()} MODE • IEEE 519 &amp; IEC 61800-9
                    </span>
                  </div>

                  <p className="text-[11px] text-[#c9d1d9] leading-relaxed bg-[#161b22] p-2.5 rounded-lg border border-[#30363d]">
                    Sinusoidal Pulse Width Modulation (SPWM) controls the fundamental AC output voltage and frequency by comparing a reference sine wave <b className="text-pink-300">v_ref(t) = Ma · sin(ω1·t)</b> against a high-frequency triangular carrier <b className="text-sky-300">v_tri(t)</b> at frequency fc. In the linear region (Ma ≤ 1.0), the fundamental output voltage is strictly proportional to Ma. For Ma &gt; 1.0, the inverter enters overmodulation and smoothly saturates toward the square-wave limit (4/π)·(Vdc/2√2).
                  </p>

                  {/* FORMULA & COMPUTED PARAMETERS GRID */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {/* Formula 1: Fundamental AC Output Voltage */}
                    <div className="bg-[#161b22] border border-[#21262d] p-2.5 rounded-lg flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[10px] text-[#8b949e]">
                        <span className="font-bold text-white">Fundamental AC Voltage (RMS)</span>
                      </div>
                      <div className="text-[11px] text-[#e3b341] font-bold bg-[#0d1117] px-2 py-1 rounded border border-[#30363d]">
                        V1(rms) = Ma · (Vdc / 2√2)
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#8b949e]">Half-Bridge / Full-Bridge:</span>
                        <span className="text-[#3fb950] font-extrabold">{v1RmsHalf.toFixed(1)} V / {v1RmsFull.toFixed(1)} V</span>
                      </div>
                      <p className="text-[9.5px] text-[#8b949e] leading-tight border-t border-[#21262d] pt-1">
                        Operating in {pwmMa <= 1.0 ? 'Linear Modulation Zone' : 'Overmodulation Non-Linear Zone'}.
                      </p>
                    </div>

                    {/* Formula 2: Carrier Ratio mf & Symmetry Rules */}
                    <div className="bg-[#161b22] border border-[#21262d] p-2.5 rounded-lg flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[10px] text-[#8b949e]">
                        <span className="font-bold text-white">Carrier Ratio (mf = fc / f1)</span>
                      </div>
                      <div className="text-[11px] text-[#e3b341] font-bold bg-[#0d1117] px-2 py-1 rounded border border-[#30363d]">
                        mf = {pwmFc}Hz / {pwmF1}Hz = {mfActual.toFixed(1)}
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#8b949e]">Harmonic Symmetry:</span>
                        <span className={`font-extrabold ${isMfOdd ? 'text-[#3fb950]' : 'text-amber-400'}`}>
                          {isMfOdd ? 'ODD mf (No Even Harmonics)' : 'EVEN mf (Even Harmonics Present)'}
                        </span>
                      </div>
                      <p className="text-[9.5px] text-[#8b949e] leading-tight border-t border-[#21262d] pt-1">
                        Odd integer mf enforces half-wave symmetry f(t) = -f(t+T/2), eliminating 2nd, 4th, 6th harmonics.
                      </p>
                    </div>

                    {/* Formula 3: Dead-Time Distortion & Voltage Loss */}
                    <div className="bg-[#161b22] border border-[#21262d] p-2.5 rounded-lg flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[10px] text-[#8b949e]">
                        <span className="font-bold text-white">Dead-Time Voltage Error (ΔV)</span>
                      </div>
                      <div className="text-[11px] text-[#e3b341] font-bold bg-[#0d1117] px-2 py-1 rounded border border-[#30363d]">
                        ΔV = 4 · fc · t_dead · Vdc
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#8b949e]">Evaluated Error:</span>
                        <span className={`font-extrabold ${pwmDeadTime === 0 ? 'text-red-400 animate-pulse' : 'text-amber-300'}`}>
                          {pwmDeadTime === 0 ? '⚠️ SHOOT-THROUGH RISK!' : `${deltaVdt.toFixed(1)} V (${((deltaVdt / busVoltage) * 100).toFixed(1)}%)`}
                        </span>
                      </div>
                      <p className="text-[9.5px] text-[#8b949e] leading-tight border-t border-[#21262d] pt-1">
                        Freewheeling diode conduction during t_dead creates zero-crossing flat-spot distortion.
                      </p>
                    </div>

                    {/* Formula 4: LC Filter Cutoff & Attenuation */}
                    <div className="bg-[#161b22] border border-[#21262d] p-2.5 rounded-lg flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[10px] text-[#8b949e]">
                        <span className="font-bold text-white">LC Filter Cutoff (f0)</span>
                      </div>
                      <div className="text-[11px] text-[#e3b341] font-bold bg-[#0d1117] px-2 py-1 rounded border border-[#30363d]">
                        f0 = 1 / (2π√LC) = {f0Cutoff.toFixed(1)} Hz
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#8b949e]">Attenuation at fc:</span>
                        <span className="text-[#3fb950] font-extrabold">~{attenDb.toFixed(1)} dB (10·f1 &lt; f0 &lt; 0.2·fc)</span>
                      </div>
                      <p className="text-[9.5px] text-[#8b949e] leading-tight border-t border-[#21262d] pt-1">
                        2nd-order -40 dB/decade roll-off cleans switching ripple to satisfy IEEE 519 THD &lt; 5%.
                      </p>
                    </div>

                    {/* Formula 5: Power Losses & Efficiency */}
                    <div className="bg-[#161b22] border border-[#21262d] p-2.5 rounded-lg flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[10px] text-[#8b949e]">
                        <span className="font-bold text-white">Estimated Power Losses</span>
                      </div>
                      <div className="text-[11px] text-[#e3b341] font-bold bg-[#0d1117] px-2 py-1 rounded border border-[#30363d]">
                        P_total = P_cond + P_sw
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#8b949e]">Pcond / Psw:</span>
                        <span className="text-[#3fb950] font-extrabold">{pCondEst.toFixed(2)} W / {pSwEst.toFixed(2)} W</span>
                      </div>
                      <p className="text-[9.5px] text-[#8b949e] leading-tight border-t border-[#21262d] pt-1">
                        Switching loss scales linearly with carrier frequency fc; conduction loss scales with I²_rms.
                      </p>
                    </div>

                    {/* Formula 6: Square-Wave Maximum Limit */}
                    <div className="bg-[#161b22] border border-[#21262d] p-2.5 rounded-lg flex flex-col gap-1">
                      <div className="flex items-center justify-between text-[10px] text-[#8b949e]">
                        <span className="font-bold text-white">Square-Wave Saturation Limit</span>
                      </div>
                      <div className="text-[11px] text-[#e3b341] font-bold bg-[#0d1117] px-2 py-1 rounded border border-[#30363d]">
                        V1(max) = (4/π)·(Vdc / 2√2)
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#8b949e]">Theoretical Peak Limit:</span>
                        <span className="text-[#3fb950] font-extrabold">{v1RmsMaxHalf.toFixed(1)} V (Ma → ∞)</span>
                      </div>
                      <p className="text-[9.5px] text-[#8b949e] leading-tight border-t border-[#21262d] pt-1">
                        Full pulse-dropping at Ma ≥ 3.24 yields maximum fundamental voltage but 48.3% raw THD.
                      </p>
                    </div>
                  </div>

                  {/* TOPOLOGY DESIGN & ENGINEERING NOTES */}
                  <div className="bg-[#161b22] border border-pink-500/30 p-2.5 rounded-lg flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-pink-300 uppercase flex items-center gap-1">
                      💡 Key Engineering Trade-offs &amp; IEEE 519 Design Criteria:
                    </span>
                    <ul className="list-disc list-inside text-[10px] text-[#c9d1d9] space-y-0.5">
                      <li><strong>Carrier Frequency Trade-off:</strong> Higher fc shifts harmonic spectrum further away from fundamental f1, enabling much smaller LC filter size, but increases transistor switching losses (Psw ∝ fc).</li>
                      <li><strong>Dead-Time Protection:</strong> Minimum dead-time must exceed MOSFET/IGBT turn-off delay plus fall time (t_dead &gt; t_d(off) + tf + margin). Setting t_dead = 0 causes destructive shoot-through.</li>
                      <li><strong>Unipolar Frequency Doubling:</strong> Full-bridge Unipolar SPWM phase-shifts the leg carriers by 180°, doubling the effective output ripple frequency to 2·fc and cancelling 1st carrier sideband cluster completely.</li>
                      <li><strong>Space Vector Utilization:</strong> SVPWM increases DC link voltage utilization by 15.47% compared to sinusoidal SPWM, delivering up to Vdc/√3 line-to-line RMS without overmodulation distortion.</li>
                    </ul>
                  </div>
                </div>
              </div>
            );
          })()}
            </div>
          )}

          {/* MOBILE GUIDED NEXT STEP BUTTON (<1024px) */}
          <div className="p-2 border-t border-[#1e293b] bg-[#0a0e14] lg:hidden shrink-0 mt-auto">
            <button
              onClick={() => setActiveMobileTab('scope')}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-mono font-black text-xs shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer transition-all border border-purple-400"
            >
              <span>👉 Next: View Live Oscilloscope &amp; Telemetry</span>
              <span>➔</span>
            </button>
          </div>
        </div>

        {/* COLUMN 3 (RIGHT 3.5 COLS): OSCILLOSCOPE WAVEFORMS + DYNAMIC IV CURVE */}
        <div className={`${activeMobileTab === 'scope' ? 'flex' : shouldHideSidePanels ? 'hidden' : 'hidden lg:flex'} flex-col bg-[#141a24] border border-[#1e293b] rounded-2xl shadow-xl border-t-4 border-t-[#8957e5] w-full lg:w-[320px] xl:w-[350px] lg:shrink-0 lg:h-full lg:min-h-0 lg:overflow-hidden`}>
          <div className="flex items-center justify-between border-b border-[#1e293b] px-3 py-2 bg-[#0a0e14] rounded-t-xl shrink-0 border-l-4 border-l-[#8957e5]">
            <h3 className="text-xs font-extrabold text-white font-mono uppercase tracking-wider flex items-center gap-1.5 m-0">
              <Activity className="w-4 h-4 text-[#d2a8ff]" />
              <span>Scope &amp; Telemetry</span>
            </h3>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={exportScopeWaveformCSV}
                className="text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
                title="Export live CRT waveform samples to CSV"
              >
                <Download className="w-3 h-3" />
                <span>CSV</span>
              </button>
              <button
                type="button"
                onClick={exportEngineeringReport}
                className="text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded bg-sky-950/50 hover:bg-sky-900/60 border border-sky-500/40 text-sky-300 uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
                title="Download printable Engineering Lab Report"
              >
                <FileText className="w-3 h-3" />
                <span>Report</span>
              </button>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[#d2a8ff] uppercase tracking-wider">DSP</span>
            </div>
          </div>

          {/* Scrollable Column 3 Container */}
          <div className="flex-1 min-h-0 overflow-y-auto p-2 flex flex-col gap-1.5">
            {/* 1. LIVE DUAL CHANNEL OSCILLOSCOPE (ALWAYS PROMINENTLY VISIBLE) */}
            <div className="bg-[#0d1117] border border-[#30363d] rounded-xl p-1.5 flex flex-col gap-1 shadow-md">
              <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#8b949e] flex-wrap gap-1">
                <span className="text-[#38bdf8] flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5" />
                  <span>CRT OSCILLOSCOPE:</span>
                </span>
                <div className="flex items-center gap-1.5 text-[10px]">
                  <button
                    onClick={() => setShowChannelA(!showChannelA)}
                    className={`px-2 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                      showChannelA ? 'bg-[#1f6beb]/20 text-[#58a6ff] border-[#1f6beb]' : 'bg-[#161b22] text-[#484f58] border-[#30363d]'
                    }`}
                  >
                    ● {activeTopic === 'transistor' ? 'CH1 Vds' : 'CH1 Vin'}
                  </button>
                  <button
                    onClick={() => setShowChannelB(!showChannelB)}
                    className={`px-2 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                      showChannelB ? 'bg-[#238636]/20 text-[#3fb950] border-[#238636]' : 'bg-[#161b22] text-[#484f58] border-[#30363d]'
                    }`}
                  >
                    ● {activeTopic === 'transistor' ? 'CH2 Id' : 'CH2 Vout'}
                  </button>
                  {activeTopic === 'transistor' && (
                    <button
                      onClick={() => setShowInstantPower(!showInstantPower)}
                      className={`px-2 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                        showInstantPower ? 'bg-[#f85149]/25 text-[#ff7b72] border-[#f85149]' : 'bg-[#161b22] text-[#484f58] border-[#30363d]'
                      }`}
                      title="Instantaneous Switching Power Loss P(t) = Vds * Id"
                    >
                      ● P(t)
                    </button>
                  )}
                  <button
                    onClick={() => setShowFftMode(!showFftMode)}
                    className={`px-1.5 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                      showFftMode ? 'bg-[#8957e5]/20 text-[#d2a8ff] border-[#8957e5]' : 'bg-[#161b22] text-[#8b949e] border-[#30363d]'
                    }`}
                  >
                    FFT
                  </button>
                  <button
                    onClick={() => setTriggerSync(!triggerSync)}
                    className={`px-1.5 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                      triggerSync ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500' : 'bg-[#161b22] text-[#8b949e] border-[#30363d]'
                    }`}
                    title="Lock waveform phase to Trigger Sync (Zero-Crossing / Gate)"
                  >
                    TRIG
                  </button>
                  <button
                    onClick={() => setTriggerSlope(triggerSlope === 'rising' ? 'falling' : 'rising')}
                    className="px-1.5 py-0.5 rounded font-bold border bg-[#161b22] text-sky-300 border-[#30363d] hover:border-sky-500 cursor-pointer"
                    title="Toggle Trigger Slope (Rising ↑ / Falling ↓)"
                  >
                    {triggerSlope === 'rising' ? '↑' : '↓'}
                  </button>
                  <button
                    onClick={() => setShowCursors(!showCursors)}
                    className={`px-1.5 py-0.5 rounded font-bold border transition-all cursor-pointer ${
                      showCursors ? 'bg-amber-500/20 text-amber-300 border-amber-500' : 'bg-[#161b22] text-[#8b949e] border-[#30363d]'
                    }`}
                    title="Toggle Dual Measurement Cursors (C1 & C2)"
                  >
                    C1/C2
                  </button>
                </div>
              </div>

              {/* Scope Scale Toolbar (Calibrated V/div & ms/div) */}
              <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-2 py-1 flex items-center justify-between text-[9.5px] font-mono">
                <div className="flex items-center gap-1 text-[#8b949e]">
                  <span>V/div:</span>
                  {[
                    { scale: 2.0, label: '50V' },
                    { scale: 1.0, label: '100V' },
                    { scale: 0.5, label: '200V' }
                  ].map((v) => (
                    <button
                      key={v.scale}
                      onClick={() => setVoltsPerDiv(v.scale)}
                      className={`px-1.5 py-0.5 rounded cursor-pointer ${voltsPerDiv === v.scale ? 'bg-emerald-500 text-slate-950 font-black' : 'text-slate-300 hover:text-white'}`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1 text-[#8b949e]">
                  <span>ms/div:</span>
                  {[
                    { scale: 2.0, label: '1ms' },
                    { scale: 1.0, label: '2ms' },
                    { scale: 0.5, label: '5ms' }
                  ].map((t) => (
                    <button
                      key={t.scale}
                      onClick={() => setTimePerDiv(t.scale)}
                      className={`px-1.5 py-0.5 rounded cursor-pointer ${timePerDiv === t.scale ? 'bg-sky-500 text-slate-950 font-black' : 'text-slate-300 hover:text-white'}`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scope Canvas Box */}
              <div className="relative bg-black rounded-xl overflow-hidden border border-[#21262d]">
                {fuseBlown && (
                  <div className="absolute inset-0 bg-black/85 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-3 text-center border border-[#f85149] rounded-xl gap-2">
                    <span className="text-xs font-mono font-bold text-[#f85149] uppercase animate-pulse">
                      ⚠️ HIGH-SPEED SEMICONDUCTOR FUSE TRIPPED (I²t OVERLOAD)
                    </span>
                    <button
                      onClick={() => {
                        setFuseBlown(false);
                        setDiodeFault('none');
                        setTransistorFault('none');
                        setScrFault('none');
                      }}
                      className="px-3 py-1 bg-[#238636] hover:bg-[#2ea043] text-white font-mono text-xs font-bold rounded border border-[#3fb950] transition-all cursor-pointer"
                    >
                      RESET FUSE &amp; CLEAR FAULT
                    </button>
                  </div>
                )}
                <canvas ref={scopeCanvasRef} width={340} height={105} className="w-full h-[105px] block" />
              </div>

              {/* Dual Measurement Cursors Readout & Sliders (shown when C1/C2 is active) */}
              {showCursors && !showFftMode && (() => {
                let winSec = 0.02 / timePerDiv;
                if (activeTopic === 'transistor' && gateMode === 'pwm') {
                  winSec = (4 / Math.max(10, pwmFreq * 1000)) / timePerDiv;
                } else if (activeTopic === 'pwm') {
                  winSec = (pwmScopeChannel === 'ref_carrier' || pwmScopeChannel === 'gates' || pwmScopeChannel === 'vsw'
                    ? 12 / Math.max(10, pwmFc)
                    : 1 / Math.max(1, pwmF1)) / timePerDiv;
                }
                const dtMs = Math.abs(cursor2Pct - cursor1Pct) * winSec * 1000;
                const fHz = dtMs > 0.001 ? 1000 / dtMs : 0;
                return (
                  <div className="bg-[#161b22] border border-amber-500/40 rounded-lg px-2 py-1 flex flex-col gap-1 text-[9.5px] font-mono">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-amber-300 font-bold">Δt: {dtMs.toFixed(2)} ms</span>
                      <span className="text-sky-300 font-bold">1/Δt: {fHz >= 1000 ? `${(fHz / 1000).toFixed(2)} kHz` : `${fHz.toFixed(1)} Hz`}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 items-center">
                      <label className="flex items-center gap-1 text-amber-300">
                        <span>C1</span>
                        <input
                          type="range"
                          min="0.05"
                          max="0.95"
                          step="0.01"
                          value={cursor1Pct}
                          onChange={(e) => {
                            const pct = Number(e.target.value);
                            setCursor1Pct(pct);
                            setIsPlaying(false);
                            const tTarget = Math.max(0, pct * winSec);
                            setTime(tTarget);
                            setSimState((prev) => advanceSimulationState({ ...prev, simTime: tTarget }, simInputRef.current, 1e-6));
                          }}
                          className="w-full h-1 accent-amber-400 cursor-pointer"
                          title="Scrub Cursor C1 — syncs SLD canvas & physics to this exact instant"
                        />
                      </label>
                      <label className="flex items-center gap-1 text-sky-300">
                        <span>C2</span>
                        <input type="range" min="0.05" max="0.95" step="0.01" value={cursor2Pct} onChange={(e) => setCursor2Pct(Number(e.target.value))} className="w-full h-1 accent-sky-400 cursor-pointer" />
                      </label>
                    </div>
                    {/* Conduction-Interval Timeline (click to jump cursor & canvas) */}
                    <div className="grid grid-cols-3 gap-1 pt-0.5 border-t border-slate-800">
                      {[
                        { label: '0° / ON', pct: 0.15, tJump: 0.002 },
                        { label: '135° / MID', pct: 0.38, tJump: 0.0075 },
                        { label: '225° / OFF', pct: 0.65, tJump: 0.0125 },
                      ].map((iv) => (
                        <button
                          key={iv.label}
                          type="button"
                          onClick={() => {
                            setCursor1Pct(iv.pct);
                            setIsPlaying(false);
                            setTime(iv.tJump);
                            setSimState((prev) => advanceSimulationState({ ...prev, simTime: iv.tJump }, simInputRef.current, 1e-6));
                          }}
                          className="px-1 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[8.5px] text-slate-300 font-bold cursor-pointer"
                        >
                          {iv.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* 2. PROMINENT ZERO-SCROLL SEGMENTED TAB SWITCHER */}
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#0a0e14] border border-[#30363d] rounded-xl shrink-0">
              <button
                type="button"
                onClick={() => setRightTelemetryTab('telemetry')}
                className={`py-1.5 px-2 rounded-lg text-xs font-mono font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  rightTelemetryTab === 'telemetry'
                    ? 'bg-[#1f6beb] text-white shadow-md border border-[#58a6ff]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Activity className="w-3.5 h-3.5 text-sky-300" />
                <span>📊 Live Telemetry</span>
              </button>
              <button
                type="button"
                onClick={() => setRightTelemetryTab('iv_curve')}
                className={`py-1.5 px-2 rounded-lg text-xs font-mono font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  rightTelemetryTab === 'iv_curve'
                    ? 'bg-[#8957e5] text-white shadow-md border border-[#d2a8ff]'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5 text-purple-300" />
                <span>📈 Dynamic I-V Curve</span>
              </button>
            </div>

            {/* 3. TAB CONTENT: EITHER LIVE TELEMETRY OR DYNAMIC IV CHARACTERISTIC */}
            {rightTelemetryTab === 'telemetry' ? (
              <div className="flex flex-col gap-1.5">
                {/* Coupled Electro-Thermal & SOA Model Box (Single Source of Truth) */}
                {(() => {
                  const pLossWatts = liveSimState.losses.pTotal;
                  const tj = liveSimState.thermal.Tj;
                  const rthTotal = liveSimState.thermal.rthTotal;
                  const soaLimit = activeTopic === 'transistor' && transistorType === 'sic_mosfet' ? 175 : 150;
                  const isRunaway = tj > soaLimit;
                  const isDerating = tj > soaLimit - 25 && !isRunaway;

                  return (
                    <div className="bg-[#0d1117] border border-[#e3b341]/40 rounded-xl p-1.5 flex flex-col gap-1 text-xs font-mono shadow-sm">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-bold text-[#e3b341] uppercase tracking-wider flex items-center gap-1">
                          <span>THERMAL &amp; SOA (Ta={liveSimState.thermal.Ta}°C):</span>
                        </span>
                        <span className={`text-[9.5px] font-black px-1.5 py-0.5 rounded border ${
                          isRunaway
                            ? 'bg-red-950 text-[#f85149] border-red-500 animate-pulse'
                            : isDerating
                            ? 'bg-amber-950 text-amber-300 border-amber-500'
                            : 'bg-emerald-950 text-[#3fb950] border-emerald-500/70'
                        }`}>
                          Tj {tj.toFixed(1)}°C / {soaLimit}°C
                        </span>
                      </div>
                      <div className="flex justify-between text-[9.5px] text-[#8b949e]">
                        <span>Ploss: <b className="text-white">{pLossWatts.toFixed(1)} W</b></span>
                        <span>Rth: <b className="text-white">{rthTotal.toFixed(1)}°C/W</b></span>
                        <span className={`font-bold ${isRunaway ? 'text-rose-400' : isDerating ? 'text-amber-400' : 'text-emerald-400'}`}>
                          {isRunaway ? 'SOA BREACH' : isDerating ? 'DERATING' : 'SOA SAFE'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-1.5 pt-0.5 border-t border-[#21262d] text-[9px] text-slate-400">
                        <button
                          type="button"
                          onClick={() => setHasHeatsink(!hasHeatsink)}
                          className={`px-1.5 py-0.5 rounded font-bold border cursor-pointer ${hasHeatsink ? 'bg-sky-950/60 border-sky-500/50 text-sky-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'}`}
                          title="Toggle external heatsink (without heatsink uses TO-247 RthJA = 62°C/W)"
                        >
                          {hasHeatsink ? `Heatsink RthSA=${heatsinkRth.toFixed(1)}` : 'No HS (62°C/W)'}
                        </button>
                        {hasHeatsink && (
                          <input
                            type="range"
                            min="0.2"
                            max="10.0"
                            step="0.2"
                            value={heatsinkRth}
                            onChange={(e) => setHeatsinkRth(parseFloat(e.target.value))}
                            className="w-24 h-1 accent-sky-400 cursor-pointer"
                            title="Heatsink Thermal Resistance RthSA (°C/W)"
                          />
                        )}
                      </div>
                      {liveSimState.invariantViolations.length > 0 && (
                        <div className="text-[9px] text-rose-300 bg-rose-950/60 border border-rose-500/50 rounded px-1.5 py-0.5 font-bold">
                          INVARIANT: {liveSimState.invariantViolations[0]}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Automated Telemetry Cards Grid */}
                {activeTopic === 'pwm' ? (
                  <div className="bg-[#0d1117] border border-pink-500/40 rounded-xl p-2.5 flex flex-col gap-2 font-mono text-xs shadow-lg">
                    <div className="flex items-center justify-between text-xs border-b border-[#21262d] pb-1 flex-wrap gap-1">
                      <span className="font-extrabold text-pink-300 uppercase flex items-center gap-1 text-[11px]">
                        <Activity className="w-3.5 h-3.5 text-pink-400" />
                        PWM &amp; IEC 61800-9-2 TELEMETRY:
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[9.5px] font-black ${
                        pwmDeadTime === 0
                          ? 'bg-red-500/20 text-red-400 border border-red-500 animate-pulse'
                          : pwmMa > 1.0
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500'
                      }`}>
                        {pwmDeadTime === 0 ? '⚠️ SHOOT-THROUGH' : pwmMa > 1.0 ? '🟡 OVERMOD' : '🟢 SPWM OK'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
                      {/* Fundamental Voltage (Ideal & Dead-Time Corrected) */}
                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d] flex flex-col">
                        <span className="text-[9px] text-[#8b949e]">V1rms (Ideal / Net):</span>
                        <span className="text-[12px] font-extrabold text-[#3fb950]">
                          {pwmPhysics.v1RmsIdeal.toFixed(1)}V / {pwmPhysics.v1RmsNet.toFixed(1)}V
                        </span>
                      </div>

                      {/* Load Current */}
                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d] flex flex-col">
                        <span className="text-[9px] text-[#8b949e]">I1 LOAD (RMS):</span>
                        <span className="text-sm font-extrabold text-[#58a6ff]">{pwmPhysics.iLoadRms.toFixed(1)} A</span>
                      </div>

                      {/* Active Power & Loss Breakdown */}
                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d] flex flex-col">
                        <span className="text-[9px] text-[#8b949e]">Pcond + Psw:</span>
                        <span className="text-[11px] font-extrabold text-amber-300">
                          {pwmPhysics.pCondWatts.toFixed(1)}W + {(pwmPhysics.pSwWatts + pwmPhysics.pDiodeWatts).toFixed(1)}W
                        </span>
                      </div>

                      {/* Voltage THD (IEC 61000-4-7 method) */}
                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d] flex flex-col">
                        <span className="text-[9px] text-[#8b949e]">THD (IEC 61000-4-7):</span>
                        <span className={`text-sm font-extrabold ${pwmPhysics.thdTotalV <= 8.0 ? 'text-[#3fb950]' : 'text-amber-400'}`}>
                          {pwmPhysics.thdTotalV.toFixed(1)} %
                        </span>
                      </div>

                      {/* LC Cutoff + 10*f1 < f0 < fc/10 Check */}
                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d] flex flex-col">
                        <span className="text-[9px] text-[#8b949e]">LC f0 ({(10 * pwmF1 < pwmPhysics.filterCutoffHz && pwmPhysics.filterCutoffHz < pwmFc / 10) ? 'OK' : 'WARN'}):</span>
                        <span className={`text-sm font-extrabold ${(10 * pwmF1 < pwmPhysics.filterCutoffHz && pwmPhysics.filterCutoffHz < pwmFc / 10) ? 'text-cyan-300' : 'text-amber-400'}`}>
                          {pwmPhysics.filterCutoffHz.toFixed(0)} Hz
                        </span>
                      </div>

                      {/* Inverter Efficiency */}
                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d] flex flex-col">
                        <span className="text-[9px] text-[#8b949e]">EFFICIENCY η:</span>
                        <span className="text-sm font-extrabold text-emerald-400">{pwmPhysics.efficiencyPct.toFixed(1)} %</span>
                      </div>
                    </div>
                  </div>
                ) : (() => {
                  // Physics-accurate Vdc, Form Factor (FF), Ripple Factor (RF), and Commutation Overlap
                  let vdcOut = 0;
                  let ff = 1.11;
                  let rfPct = 48.2;
                  let subNote = '';

                  if (fuseBlown) {
                    vdcOut = 0;
                  } else if (activeTopic === 'diode') {
                    const vfBase = diodeType === 'schottky' ? 0.38 : diodeType === 'fast' ? 0.95 : 0.75;
                    const vfTj = Math.max(0.2, vfBase - 0.002 * (diodeTemp - 25));
                    if (diodeFault === 'short') {
                      vdcOut = 0;
                      ff = 1.0;
                      rfPct = 0;
                    } else if (diodeFault === 'open') {
                      vdcOut = 0;
                      ff = 0;
                      rfPct = 0;
                    } else {
                      const vPk = diodeAcVac * Math.SQRT2;
                      vdcOut = Math.max(0, (vPk - vfTj) / Math.PI + diodeBias * 0.5);
                      ff = 1.57;
                      rfPct = 121.0;
                      subNote = `Vf=${vfTj.toFixed(2)}V`;
                    }
                  } else if (activeTopic === 'rectifiers') {
                    const vPk = rectifierVac * Math.SQRT2;
                    const vfDrop = rectifierType === 'half' || rectifierType === 'center_tap' ? 0.85 : 1.7;
                    const fRipple = rectifierType === 'half' ? 50 : rectifierType === 'three_phase' ? 300 : 100;
                    if (rectifierLoadType === 'RC') {
                      const cFarads = Math.max(1e-6, filterCapacitance * 1e-6);
                      const vPeakNet = Math.max(0, (rectifierType === 'three_phase' ? rectifierVac * Math.SQRT2 : vPk) - vfDrop);
                      const iDcEst = vPeakNet / Math.max(1, rectifierLoad);
                      const vRipplePp = Math.min(vPeakNet * 0.8, iDcEst / (fRipple * cFarads));
                      vdcOut = Math.max(0, vPeakNet - 0.5 * vRipplePp);
                      const vRippleRms = vRipplePp / (2 * Math.sqrt(3));
                      rfPct = vdcOut > 0.1 ? (vRippleRms / vdcOut) * 100 : 0;
                      ff = Math.sqrt(1 + Math.pow(rfPct / 100, 2));
                      subNote = 'RC Filter';
                    } else {
                      const idealVdc = rectifierType === 'half' ? vPk / Math.PI : rectifierType === 'three_phase' ? 1.35 * rectifierVac : (2 * vPk) / Math.PI;
                      vdcOut = Math.max(0, idealVdc - vfDrop);
                      if (rectifierType === 'half') {
                        ff = 1.57;
                        rfPct = 121.0;
                      } else if (rectifierType === 'three_phase') {
                        ff = 1.001;
                        rfPct = rectifierLoadType === 'RL' ? 1.8 : 4.2;
                      } else {
                        ff = 1.11;
                        rfPct = rectifierLoadType === 'RL' ? 18.5 : 48.2;
                      }
                    }
                  } else if (activeTopic === 'transistor') {
                    if (!gateDriveOn || transistorFault === 'gate_open' || liveSimState.deviceStates.gateOvervoltageFault) {
                      vdcOut = 0;
                      ff = 0;
                      rfPct = 0;
                    } else {
                      const d = gateMode === 'manual' ? 1.0 : Math.max(0.01, pwmDuty / 100);
                      vdcOut = gateMode === 'manual' ? liveSimState.voltages.vOut : liveSimState.voltages.vOutAvg;
                      ff = 1 / Math.sqrt(d);
                      rfPct = Math.sqrt(Math.max(0, 1 / d - 1)) * 100;
                      subNote = `Vds=${liveSimState.voltages.vDeviceDrop.toFixed(2)}V`;
                    }
                  } else if (activeTopic === 'scr') {
                    const aRad = (scrFiringAlpha * Math.PI) / 180;
                    vdcOut = Math.max(0, (0.45 * scrAnodeVin * (1 + Math.cos(aRad)) / 2) - 1.2);
                    const sin2a = Math.sin(2 * aRad);
                    const vrmsRatio = Math.sqrt(Math.max(0, (Math.PI - aRad + 0.5 * sin2a) / (2 * Math.PI)));
                    const vdcRatio = (1 + Math.cos(aRad)) / (2 * Math.PI);
                    ff = vdcRatio > 0.02 ? vrmsRatio / vdcRatio : 0;
                    rfPct = ff > 1 ? Math.sqrt(ff * ff - 1) * 100 : 0;
                  } else {
                    const aRad = (firingAngle * Math.PI) / 180;
                    if (ctrlRectType === '1ph_half') {
                      vdcOut = Math.max(0, (0.45 * 230 / 2) * (1 + Math.cos(aRad)) - 1.4);
                      ff = 1.57 + (firingAngle / 180) * 0.9;
                      rfPct = Math.sqrt(ff * ff - 1) * 100;
                    } else if (ctrlRectType === '1ph_full') {
                      vdcOut = Math.max(0, (0.90 * 230) * Math.cos(aRad) - 2.4);
                      ff = Math.max(1.11, 1.11 / Math.max(0.15, Math.cos(aRad)));
                      rfPct = Math.sqrt(Math.max(0, ff * ff - 1)) * 100;
                    } else {
                      const omega = 2 * Math.PI * 50;
                      const lsH = commutationLc / 1000;
                      const vdcIdeal = (3 * Math.SQRT2 / Math.PI) * 415 * Math.cos(aRad);
                      const deltaVcomm = (3 * omega * lsH * ctrlLoadCurrent) / Math.PI;
                      vdcOut = Math.max(0, vdcIdeal - deltaVcomm - 2.4);
                      const cosAlphaMu = Math.max(-1, Math.min(1, Math.cos(aRad) - (2 * omega * lsH * ctrlLoadCurrent) / (Math.SQRT2 * 415)));
                      const muDeg = Math.max(0, (Math.acos(cosAlphaMu) * 180) / Math.PI - firingAngle);
                      subNote = `μ=${muDeg.toFixed(1)}°`;
                      ff = 1.001 + 0.08 * Math.pow(Math.sin(aRad), 2);
                      rfPct = Math.sqrt(Math.max(0, ff * ff - 1)) * 100;
                    }
                  }

                  return (
                    <div
                      onClick={() => setCenterWorkbenchTab('theory')}
                      className="bg-[#0d1117] border border-[#30363d] hover:border-sky-400/60 rounded-xl p-2 grid grid-cols-2 gap-1.5 text-xs font-mono shadow-md cursor-pointer transition-colors"
                      title="Click any telemetry tile to open Theory & Formulas"
                    >
                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d]">
                        <div className="text-[9px] text-[#8b949e] flex items-center justify-between">
                          <span>OUTPUT Vdc:</span>
                          {subNote && <span className="text-sky-400 font-bold">{subNote}</span>}
                        </div>
                        <div className={`text-sm font-black ${fuseBlown ? 'text-[#f85149]' : 'text-[#3fb950]'}`}>
                          {vdcOut.toFixed(1)} V
                        </div>
                      </div>

                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d]">
                        <div className="text-[9px] text-[#8b949e]">
                          {activeTopic === 'transistor' ? 'DUTY / fsw:' : 'FORM FACTOR (FF):'}
                        </div>
                        <div className="text-sm font-black text-[#58a6ff]">
                          {activeTopic === 'transistor'
                            ? (gateMode === 'manual' ? '100% DC' : `${pwmDuty}% · ${(pwmFreq / 1000).toFixed(1)}kHz`)
                            : ff.toFixed(2)}
                        </div>
                      </div>

                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d]">
                        <div className="text-[9px] text-[#8b949e]">
                          {activeTopic === 'transistor' ? 'Pcond + Psw / Esw:' : 'RIPPLE FACTOR (RF):'}
                        </div>
                        <div className={`text-sm font-black ${activeTopic === 'transistor' ? 'text-amber-300 text-[11px]' : rfPct > 60 ? 'text-[#f85149]' : rfPct > 20 ? 'text-amber-400' : 'text-[#3fb950]'}`}>
                          {activeTopic === 'transistor'
                            ? `${liveSimState.losses.pCond.toFixed(1)}W + ${liveSimState.losses.pSw.toFixed(1)}W`
                            : `${rfPct.toFixed(1)} %`}
                        </div>
                      </div>

                      <div className="bg-[#161b22] p-1.5 rounded-lg border border-[#21262d]">
                        <div className="text-[9px] text-[#8b949e]">FUSE / STATUS:</div>
                        <div className={`text-sm font-black ${fuseBlown ? 'text-[#f85149]' : 'text-[#3fb950]'}`}>
                          {fuseBlown ? 'BLOWN' : 'OK (100A)'}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            ) : (
              /* DYNAMIC IV CHARACTERISTIC CANVAS TAB */
              <div className="bg-[#0d1117] border border-[#30363d] rounded-xl p-2 flex flex-col gap-1.5 shadow-md">
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#8b949e]">
                  <span>TRANSFER / I-V PLOT:</span>
                  <span className="text-[#d2a8ff]">
                    {activeTopic === 'diode'
                      ? 'I_D vs V_D (Exponential)'
                      : activeTopic === 'transistor'
                      ? 'I_D vs V_DS (MOSFET Q-Point)'
                      : activeTopic === 'scr'
                      ? 'V-I Latching Curve'
                      : activeTopic === 'pwm'
                      ? 'V1(rms) vs Ma (Transfer)'
                      : activeTopic === 'rectifiers'
                      ? 'Ripple vs Filter Parameter'
                      : 'Vdc vs Firing Angle α'}
                  </span>
                </div>
                <div className="bg-black rounded-lg p-1 border border-[#21262d]">
                  <canvas ref={ivCanvasRef} width={340} height={140} className="w-full h-[140px] block" />
                </div>
              </div>
            )}
          </div>

        {/* MOBILE GUIDED NEXT STEP BUTTON (<1024px) */}
          <div className="p-2 border-t border-[#1e293b] bg-[#0a0e14] lg:hidden shrink-0 mt-auto">
            <button
              onClick={() => setActiveMobileTab('controls')}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-slate-950 font-mono font-black text-xs shadow-lg shadow-amber-900/30 flex items-center justify-center gap-2 cursor-pointer transition-all border border-amber-400"
            >
              <span>↺ Back to Circuit Controls &amp; Parameters</span>
              <span>➔</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 my-2 items-stretch">
      {TOPICS.map((topic) => {
        const isDone = completedTopics[topic.id];
        return (
          <button
            key={topic.id}
            onClick={() => setActiveTopic(topic.id)}
            className="group relative flex flex-col justify-between text-left p-5 rounded-2xl border transition-all duration-200 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 overflow-hidden cursor-pointer w-full min-h-[210px] bg-[#111827]/95 border-slate-800/90 hover:border-slate-600"
          >
            {/* Top Accent Strip */}
            <div
              className="absolute top-0 left-0 right-0 h-1 transition-all duration-300 group-hover:h-1.5"
              style={{ backgroundColor: topic.colorHex }}
            />

            {/* Subtle Background Radial Light Overlay */}
            <div
              className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full blur-3xl pointer-events-none opacity-15 group-hover:opacity-35 transition-opacity"
              style={{ backgroundColor: topic.colorHex }}
            />

            <div>
              {/* Top Row: Icon Box, Standard Badge, Completion Badge */}
              <div className="flex items-center justify-between gap-2 mb-3 pt-0.5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center border shadow-inner transition-transform group-hover:scale-105 shrink-0"
                  style={{
                    backgroundColor: `${topic.colorHex}18`,
                    borderColor: `${topic.colorHex}45`,
                    color: topic.colorHex
                  }}
                >
                  {renderTopicIcon(topic.id, 'w-5 h-5')}
                </div>

                <div className="flex items-center gap-1.5">
                  {isDone && (
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-950/90 border border-emerald-500/60 text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>DONE</span>
                    </span>
                  )}
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-[#0a0e14] border border-slate-800 text-slate-300">
                    {topic.standard}
                  </span>
                </div>
              </div>

              {/* Title & Badge */}
              <div className="flex flex-col gap-1.5 mb-2">
                <span
                  className="text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded-md w-fit border"
                  style={{
                    backgroundColor: `${topic.colorHex}15`,
                    borderColor: `${topic.colorHex}40`,
                    color: topic.colorHex
                  }}
                >
                  {topic.badgeText}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-sky-300 transition-colors leading-tight tracking-tight m-0">
                  {topic.title}
                </h3>
              </div>

              {/* Short Description */}
              <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-2 m-0">
                {topic.shortDesc}
              </p>
            </div>

            {/* Bottom Action Footer */}
            <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between w-full">
              <span className="text-xs font-semibold text-slate-200 group-hover:text-white transition-colors flex items-center gap-1.5">
                <span>Launch Module</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" style={{ color: topic.colorHex }} />
              </span>
              <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-300 transition-colors">
                Interactive Lab
              </span>
            </div>
          </button>
        );
      })}
    </div>
  )}

      {/* 5. FIXED BOTTOM TAB BAR FOR MOBILE */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0a0e14]/90 backdrop-blur-md border-t border-[#1e293b] flex items-center justify-around z-40 select-none">
        <button
          onClick={() => setActiveMobileTab('controls')}
          className={`flex flex-col items-center justify-center gap-1 flex-1 h-full min-h-[44px] transition-all cursor-pointer ${
            activeMobileTab === 'controls' ? 'text-[#10b981] font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sliders className="w-5 h-5" />
          <span className="text-[10px]">Controls</span>
        </button>

        <button
          onClick={() => setActiveMobileTab('circuit')}
          className={`flex flex-col items-center justify-center gap-1 flex-1 h-full min-h-[44px] transition-all cursor-pointer ${
            activeMobileTab === 'circuit' ? 'text-[#10b981] font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Cpu className="w-5 h-5" />
          <span className="text-[10px]">Circuit</span>
        </button>

        <button
          onClick={() => setActiveMobileTab('scope')}
          className={`flex flex-col items-center justify-center gap-1 flex-1 h-full min-h-[44px] transition-all cursor-pointer ${
            activeMobileTab === 'scope' ? 'text-[#10b981] font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Activity className="w-5 h-5" />
          <span className="text-[10px]">Scope</span>
        </button>
      </div>
    </div>
  );
};
