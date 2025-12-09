export enum TabType {
  CALCULATOR = 'CALCULATOR',
  PROCEDURES = 'PROCEDURES',
  MAINTENANCE = 'MAINTENANCE',
  ASK_AI = 'ASK_AI'
}

export enum CalcMode {
  TEMPERATURE = 'Temperature',
  PRESSURE = 'Pressure',
  CONDUCTIVITY = 'Conductivity',
  FLOW_RATE = 'Flow Rate',
  POWER = 'Power Consumption'
}

export interface FormulaInput {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit: string;
}

export interface FormulaConfig {
  mode: CalcMode;
  iconName: string; // Mapping string to Lucide icon
  description: string;
  formulaDisplay: string;
  xAxisLabel: string;
  yAxisLabel: string;
  inputs: FormulaInput[];
  calculate: (t: number, inputs: Record<string, number>) => number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
