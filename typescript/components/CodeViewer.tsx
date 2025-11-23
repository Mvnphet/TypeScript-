import React from 'react';

export const CodeViewer: React.FC = () => {
  const codeString = `
// 1. Définition de l'interface
interface Véhicule {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// 2. Implémentation de la classe
class Voiture implements Véhicule {
  make: string;
  model: string;
  year: number;

  // 3. Constructeur
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // 4. Méthode start
  start(): void {
    console.log("Car engine started");
  }
}

// 5. Utilisation (Test)
const maVoiture = new Voiture("Toyota", "Corolla", 2024);
maVoiture.start(); // Affiche: "Car engine started"
`;

  return (
    <div className="bg-vs-bg rounded-xl shadow-2xl border border-gray-700 overflow-hidden text-gray-300 h-full">
      <div className="bg-vs-sidebar px-4 py-2 border-b border-gray-700 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <span className="ml-4 text-xs font-mono text-gray-400">solution.ts</span>
      </div>
      <div className="p-6 overflow-auto h-[calc(100vh-200px)]">
        <pre className="font-mono text-sm leading-relaxed">
          <code dangerouslySetInnerHTML={{
            __html: codeString
              .replace(/interface/g, '<span class="text-pink-500">interface</span>')
              .replace(/class/g, '<span class="text-pink-500">class</span>')
              .replace(/implements/g, '<span class="text-pink-500">implements</span>')
              .replace(/constructor/g, '<span class="text-blue-400">constructor</span>')
              .replace(/number/g, '<span class="text-green-400">number</span>')
              .replace(/string/g, '<span class="text-green-400">string</span>')
              .replace(/void/g, '<span class="text-green-400">void</span>')
              .replace(/console/g, '<span class="text-blue-300">console</span>')
              .replace(/.log/g, '<span class="text-yellow-300">.log</span>')
              .replace(/"(.*?)"/g, '<span class="text-orange-300">"$1"</span>')
              .replace(/\/\/(.*)/g, '<span class="text-green-600 italic">//$1</span>')
          }} />
        </pre>
      </div>
    </div>
  );
};