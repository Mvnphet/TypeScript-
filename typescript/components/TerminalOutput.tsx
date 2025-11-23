import React, { useEffect, useRef } from 'react';

interface TerminalOutputProps {
  logs: string[];
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="flex-grow p-4 font-mono text-sm overflow-y-auto bg-black text-white">
      {logs.length === 0 && (
        <div className="text-gray-600 italic select-none">
          En attente de logs...
        </div>
      )}
      {logs.map((log, index) => {
        const isError = log.includes('Error') || log.includes('Erreur');
        const isInfo = log.includes('INFO');
        const isOutput = log.includes('Car engine started');

        let colorClass = 'text-gray-300';
        if (isError) colorClass = 'text-red-400';
        else if (isInfo) colorClass = 'text-blue-400';
        else if (isOutput) colorClass = 'text-green-400 font-bold';

        return (
          <div key={index} className={`mb-1 ${colorClass} border-l-2 border-transparent pl-2 hover:bg-gray-900 hover:border-gray-700`}>
            {log}
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
};