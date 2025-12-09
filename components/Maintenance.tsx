import React, { useState } from 'react';
import { MAINTENANCE_STEPS } from '../constants';
import { Calendar, CheckSquare, Square, Wrench } from 'lucide-react';

const Maintenance: React.FC = () => {
  // Simple state to track checked items (not persisted for this demo)
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggleCheck = (id: string) => {
    setChecked(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
       <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 mb-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Wrench size={120} />
        </div>
        <h2 className="text-3xl font-bold mb-2">Device Maintenance</h2>
        <p className="text-blue-100 max-w-xl">
          Regular maintenance ensures the longevity of your distillation unit and guarantees the purity of the distilled water.
        </p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MAINTENANCE_STEPS.map((section, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col">
              <div className="p-5 border-b border-gray-100 flex items-center gap-2">
                <Calendar className="text-blue-500" size={20}/>
                <h3 className="font-bold text-gray-800 text-lg">{section.frequency}</h3>
              </div>
              <div className="p-5 flex-grow">
                <ul className="space-y-4">
                  {section.tasks.map((task, tIdx) => {
                    const id = `${idx}-${tIdx}`;
                    const isChecked = checked[id];
                    return (
                      <li 
                        key={tIdx} 
                        className={`
                          flex items-start gap-3 cursor-pointer group transition-all duration-200
                          ${isChecked ? 'opacity-50' : 'opacity-100'}
                        `}
                        onClick={() => toggleCheck(id)}
                      >
                        <div className={`mt-0.5 transition-colors ${isChecked ? 'text-blue-500' : 'text-gray-300 group-hover:text-blue-400'}`}>
                          {isChecked ? <CheckSquare size={20} /> : <Square size={20} />}
                        </div>
                        <span className={`text-sm leading-relaxed ${isChecked ? 'line-through text-gray-400' : 'text-gray-600'}`}>
                          {task}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="p-4 bg-gray-50 rounded-b-2xl border-t border-gray-100">
                <div className="w-full bg-gray-200 rounded-full h-2">
                   <div 
                     className="bg-blue-500 h-2 rounded-full transition-all duration-500" 
                     style={{ 
                       width: `${(section.tasks.filter((_, tIdx) => checked[`${idx}-${tIdx}`]).length / section.tasks.length) * 100}%` 
                     }}
                   ></div>
                </div>
                <p className="text-xs text-gray-400 text-right mt-2">Progress</p>
              </div>
            </div>
          ))}
       </div>
    </div>
  );
};

export default Maintenance;
