import { CalcMode, FormulaConfig } from './types';

export const FORMULA_CONFIGS: Record<CalcMode, FormulaConfig> = {
  [CalcMode.TEMPERATURE]: {
    mode: CalcMode.TEMPERATURE,
    iconName: 'Thermometer',
    description: 'Models the heating curve of the distillation flask over time.',
    formulaDisplay: 'T(t) = T_0 + (T_max - T_0) × (1 - e^(-kt))',
    xAxisLabel: 'Time (minutes)',
    yAxisLabel: 'Temperature (°C)',
    inputs: [
      { id: 't0', label: 'Initial Temp (T₀)', min: 0, max: 50, step: 0.1, defaultValue: 20, unit: '°C' },
      { id: 'tMax', label: 'Max Temp (T_max)', min: 60, max: 150, step: 0.5, defaultValue: 100, unit: '°C' },
      { id: 'k', label: 'Rate Constant (k)', min: 0.01, max: 0.5, step: 0.01, defaultValue: 0.1, unit: 'min⁻¹' },
    ],
    calculate: (t, inputs) => {
      const { t0, tMax, k } = inputs;
      return t0 + (tMax - t0) * (1 - Math.exp(-k * t));
    }
  },
  [CalcMode.PRESSURE]: {
    mode: CalcMode.PRESSURE,
    iconName: 'Gauge',
    description: 'Vapor pressure estimation using a simplified Antoine-like relation based on temperature rise.',
    formulaDisplay: 'P(T) = P_atm × e^((ΔH/R) × (1/T_boil - 1/T))',
    xAxisLabel: 'Time (minutes)',
    yAxisLabel: 'Pressure (kPa)',
    inputs: [
      { id: 'pAtm', label: 'Atmospheric Pressure', min: 80, max: 120, step: 0.1, defaultValue: 101.3, unit: 'kPa' },
      { id: 'heatRate', label: 'Heating Rate', min: 1, max: 10, step: 0.5, defaultValue: 2.5, unit: '°C/min' },
      { id: 'startTemp', label: 'Start Temp', min: 20, max: 80, step: 1, defaultValue: 25, unit: '°C' },
    ],
    calculate: (t, inputs) => {
      const { pAtm, heatRate, startTemp } = inputs;
      // Simulating Temp at time t
      const currentTemp = startTemp + (heatRate * t);
      // Simplified Clausius-Clapeyron approx for water around boiling point (K)
      const T_kelvin = currentTemp + 273.15;
      const Tb_kelvin = 373.15; // Boiling point of water
      const H_vap_R = 40.65 * 1000 / 8.314; // Enthalpy / R approx ~ 4890
      
      // Calculate Pressure based on Temp
      const val = pAtm * Math.exp(4890 * (1/Tb_kelvin - 1/T_kelvin));
      return Math.min(val, 500); // Cap for visualization
    }
  },
  [CalcMode.CONDUCTIVITY]: {
    mode: CalcMode.CONDUCTIVITY,
    iconName: 'Zap',
    description: 'Distillate conductivity monitoring. Lower values indicate higher purity.',
    formulaDisplay: 'σ(t) = σ_feed × e^(-αt) + σ_base',
    xAxisLabel: 'Time (minutes)',
    yAxisLabel: 'Conductivity (µS/cm)',
    inputs: [
      { id: 'feedCond', label: 'Feed Conductivity', min: 100, max: 2000, step: 10, defaultValue: 800, unit: 'µS/cm' },
      { id: 'purifyRate', label: 'Purification Rate (α)', min: 0.05, max: 0.5, step: 0.01, defaultValue: 0.15, unit: '' },
      { id: 'baseline', label: 'Baseline Limit', min: 0.1, max: 50, step: 0.1, defaultValue: 5, unit: 'µS/cm' },
    ],
    calculate: (t, inputs) => {
      const { feedCond, purifyRate, baseline } = inputs;
      // Conductivity drops as distillation proceeds and pure water is collected
      return (feedCond * Math.exp(-purifyRate * t)) + baseline;
    }
  },
  [CalcMode.FLOW_RATE]: {
    mode: CalcMode.FLOW_RATE,
    iconName: 'Droplets',
    description: 'Cumulative volume collected based on constant flow rate.',
    formulaDisplay: 'V(t) = Flow_Rate × t × Efficiency',
    xAxisLabel: 'Time (minutes)',
    yAxisLabel: 'Volume Collected (mL)',
    inputs: [
      { id: 'rate', label: 'Theoretical Rate', min: 10, max: 100, step: 1, defaultValue: 50, unit: 'mL/min' },
      { id: 'efficiency', label: 'System Efficiency', min: 0.1, max: 1.0, step: 0.05, defaultValue: 0.85, unit: '%' },
    ],
    calculate: (t, inputs) => {
      const { rate, efficiency } = inputs;
      return rate * t * efficiency;
    }
  },
  [CalcMode.POWER]: {
    mode: CalcMode.POWER,
    iconName: 'BatteryCharging',
    description: 'Total energy consumption over the operation period.',
    formulaDisplay: 'E(t) = Power (kW) × t (h)',
    xAxisLabel: 'Time (minutes)',
    yAxisLabel: 'Energy Used (kWh)',
    inputs: [
      { id: 'power', label: 'Heater Power', min: 0.5, max: 5, step: 0.1, defaultValue: 1.5, unit: 'kW' },
      { id: 'coolingLoad', label: 'Cooling Pump Load', min: 0.05, max: 0.5, step: 0.01, defaultValue: 0.1, unit: 'kW' },
    ],
    calculate: (t, inputs) => {
      const { power, coolingLoad } = inputs;
      const hours = t / 60;
      return (power + coolingLoad) * hours;
    }
  },
};

export const MAINTENANCE_STEPS = [
  {
    frequency: 'Daily',
    tasks: [
      'Inspect feed water level.',
      'Check for any visible leaks in tubing.',
      'Verify distillate collection container is clean.',
      'Record initial conductivity reading.'
    ]
  },
  {
    frequency: 'Weekly',
    tasks: [
      'Clean the boiling chamber to remove scale buildup.',
      'Inspect silicone seals for wear or brittleness.',
      'Check cooling fan/water flow for obstruction.',
      'Sanitize the output nozzle.'
    ]
  },
  {
    frequency: 'Monthly',
    tasks: [
      'Deep descaling of the heating element (use citric acid solution).',
      'Replace charcoal post-filter (if applicable).',
      'Test safety shut-off sensors.',
      'Calibrate conductivity meter.'
    ]
  }
];

export const PROCEDURES_DATA = [
  {
    title: 'Preparation',
    steps: [
      'Ensure the device is placed on a flat, stable surface.',
      'Fill the boiling chamber with water up to the "MAX" line. Do not overfill.',
      'Connect the condensing unit top to the base, ensuring seals are aligned.',
      'Place the collection carafe directly under the distillation nozzle.'
    ]
  },
  {
    title: 'Operation',
    steps: [
      'Plug the power cord into a grounded outlet.',
      'Press the "Reset" or "Start" button to begin the heating cycle.',
      'The fan will start immediately. Distillation typically begins within 15-20 minutes.',
      'Monitor the first few drops. Discard the first 50mL if the unit has been sitting unused.'
    ]
  },
  {
    title: 'Post-Cycle',
    steps: [
      'The unit should shut off automatically when water is depleted.',
      'Unplug the unit and allow it to cool for at least 30 minutes before opening.',
      'Remove the lid and rinse the boiling chamber to prevent hard scale setting.',
      'Wipe down the exterior with a damp cloth.'
    ]
  }
];
