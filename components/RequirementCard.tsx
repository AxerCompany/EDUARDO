
import React from 'react';
import { FileRequirement } from '../types';

interface Props {
  requirement: FileRequirement;
}

const RequirementCard: React.FC<Props> = ({ requirement }) => {
  const importanceColors = {
    critical: 'bg-red-100 text-red-700 border-red-200',
    important: 'bg-amber-100 text-amber-700 border-amber-200',
    useful: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 transition-all hover:shadow-md hover:border-indigo-200 group">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
          <i className={`fas ${requirement.icon} text-xl`}></i>
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-slate-800 text-lg">{requirement.title}</h3>
            <span className={`text-xs px-2 py-1 rounded-full border font-medium ${importanceColors[requirement.importance]}`}>
              {requirement.importance.toUpperCase()}
            </span>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed mb-4">
            {requirement.description}
          </p>
          <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 font-mono text-xs text-slate-500 overflow-x-auto">
            <span className="text-indigo-500 block mb-1 font-sans font-bold">Exemplo/Dica:</span>
            {requirement.example}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequirementCard;
