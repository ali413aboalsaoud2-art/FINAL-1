import React from 'react';
import { PROCEDURES_DATA } from '../constants';
import { CheckCircle2, ChevronRight } from 'lucide-react';

const Procedures: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Standard Operating Procedures</h2>
        <p className="text-gray-500">Follow these guidelines to ensure safe and efficient water distillation.</p>
      </div>

      <div className="space-y-8">
        {PROCEDURES_DATA.map((section, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-gray-50 p-4 border-b border-gray-100 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">
                {idx + 1}
              </span>
              <h3 className="text-lg font-semibold text-gray-800">{section.title}</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-4">
                {section.steps.map((step, sIdx) => (
                  <li key={sIdx} className="flex items-start gap-3 text-gray-600">
                    <CheckCircle2 size={20} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl flex items-start gap-4">
        <div className="bg-yellow-100 p-2 rounded-full text-yellow-600">
          <ChevronRight size={24} />
        </div>
        <div>
          <h4 className="font-bold text-yellow-800">Safety Notice</h4>
          <p className="text-sm text-yellow-700 mt-1">
            Always allow the unit to cool down completely before opening the boiling chamber. Steam burns can be severe. Ensure proper ventilation during operation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Procedures;
