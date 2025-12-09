import React, { useState, useMemo, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts';
import { CalcMode } from '../types';
import { FORMULA_CONFIGS } from '../constants';
import * as LucideIcons from 'lucide-react';

interface CalculatorProps {
  // Empty props
}

const Calculator: React.FC<CalculatorProps> = () => {
  const [activeTab, setActiveTab] = useState<CalcMode>(CalcMode.TEMPERATURE);
  const [inputs, setInputs] = useState<Record<string, number>>({});

  const config = FORMULA_CONFIGS[activeTab];

  // Initialize inputs when tab changes
  useEffect(() => {
    const defaultInputs: Record<string, number> = {};
    config.inputs.forEach(input => {
      defaultInputs[input.id] = input.defaultValue;
    });
    setInputs(defaultInputs);
  }, [activeTab, config.inputs]);

  const handleInputChange = (id: string, value: number) => {
    setInputs(prev => ({ ...prev, [id] : value }));
  };

  const IconComponent = (LucideIcons as any)[config.iconName] || LucideIcons.Activity;

  // Generate Data for Chart
  const chartData = useMemo(() => {
    const data = [];
    const points = 50; // Resolution
    for (let i = 0; i <= points; i++) {
      const t = i; // Time in minutes (0 to 50)
      
      // Safety check to ensure inputs are loaded
      if (Object.keys(inputs).length === 0) continue;

      const val = config.calculate(t, inputs);
      data.push({
        time: t,
        value: Number(val.toFixed(2))
      });
    }
    return data;
  }, [inputs, config]);

  // Calculate summary stats
  const initialValue = chartData.length > 0 ? chartData[0].value : 0;
  const finalValue = chartData.length > 0 ? chartData[chartData.length - 1].value : 0;
  const changePercent = initialValue !== 0 
    ? ((finalValue - initialValue) / initialValue) * 100 
    : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Navigation Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4">
        {Object.values(FORMULA_CONFIGS).map((tabConfig) => {
          const TabIcon = (LucideIcons as any)[tabConfig.iconName] || LucideIcons.Activity;
          const isActive = activeTab === tabConfig.mode;
          return (
            <button
              key={tabConfig.mode}
              onClick={() => setActiveTab(tabConfig.mode)}
              className={`
                flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 border
                ${isActive 
                  ? 'bg-white border-blue-500 shadow-md text-blue-600 scale-105 transform' 
                  : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50 hover:border-gray-300'}
              `}
            >
              <TabIcon size={24} className="mb-2" />
              <span className="text-xs md:text-sm font-medium">{tabConfig.mode}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel: Inputs */}
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <IconComponent className="text-blue-500" />
              {activeTab}
            </h2>
            <p className="text-xs text-gray-400 font-mono mt-2 bg-gray-50 p-2 rounded border border-gray-100 break-words">
              {config.formulaDisplay}
            </p>
            <p className="text-sm text-gray-500 mt-2">{config.description}</p>
          </div>

          <div className="space-y-6 flex-grow">
            {config.inputs.map((input) => (
              <div key={input.id}>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-gray-700">{input.label}</label>
                  <span className="text-sm font-bold text-blue-600">
                    {inputs[input.id] ?? input.defaultValue} <span className="text-xs font-normal text-gray-400">{input.unit}</span>
                  </span>
                </div>
                <input
                  type="range"
                  min={input.min}
                  max={input.max}
                  step={input.step}
                  value={inputs[input.id] ?? input.defaultValue}
                  onChange={(e) => handleInputChange(input.id, parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-600 transition-colors"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>{input.min}</span>
                  <span>{input.max}</span>
                </div>
                <input 
                   type="number"
                   value={inputs[input.id] ?? input.defaultValue}
                   onChange={(e) => handleInputChange(input.id, parseFloat(e.target.value))}
                   className="mt-2 w-full p-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>
            ))}
          </div>

          <div className="mt-8">
            <button 
              onClick={() => {
                const defaultInputs: Record<string, number> = {};
                config.inputs.forEach(input => defaultInputs[input.id] = input.defaultValue);
                setInputs(defaultInputs);
              }}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all active:scale-95"
            >
              Reset to Defaults
            </button>
          </div>
        </div>

        {/* Right Panel: Visualization */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[400px]">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Real-Time Visualization</h3>
            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="time" 
                    label={{ value: config.xAxisLabel, position: 'insideBottomRight', offset: -5 }} 
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                  />
                  <YAxis 
                    label={{ value: config.yAxisLabel, angle: -90, position: 'insideLeft' }} 
                    stroke="#94a3b8"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    labelStyle={{ color: '#64748b' }}
                    itemStyle={{ color: '#0ea5e9', fontWeight: 600 }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#0ea5e9" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                    animationDuration={500}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
             <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Initial Value</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800">{initialValue.toFixed(2)}</p>
             </div>
             <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Final Value</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800">{finalValue.toFixed(2)}</p>
             </div>
             <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Total Change</p>
                <p className={`text-xl md:text-2xl font-bold ${changePercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {changePercent > 0 ? '+' : ''}{changePercent.toFixed(1)}%
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
