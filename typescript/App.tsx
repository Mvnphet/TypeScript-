import React, { useState, useEffect } from 'react';
import { Terminal, Play, PlusCircle, CarFront, Code2, Trash2, CheckCircle2 } from 'lucide-react';
import { Voiture } from './services/carImplementation';
import { TerminalOutput } from './components/TerminalOutput';
import { CodeViewer } from './components/CodeViewer';

const App: React.FC = () => {
  // Form State
  const [make, setMake] = useState<string>('Toyota');
  const [model, setModel] = useState<string>('Corolla');
  const [year, setYear] = useState<string>('2024');

  // Application State
  const [activeCar, setActiveCar] = useState<Voiture | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'demo' | 'code'>('demo');

  // Override console.log locally to capture output for the demo
  useEffect(() => {
    const originalLog = console.log;
    console.log = (...args) => {
      // Keep original behavior
      originalLog(...args);
      // Capture for UI
      const message = args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
      ).join(' ');
      
      // Filter for our specific message to highlight it, or just add all
      setLogs(prev => [...prev, `> ${message}`]);
    };

    return () => {
      console.log = originalLog;
    };
  }, []);

  const handleCreateCar = (e: React.FormEvent) => {
    e.preventDefault();
    const yearNum = parseInt(year, 10);
    
    if (isNaN(yearNum)) {
      console.log("Erreur: L'année doit être un nombre.");
      return;
    }

    const newCar = new Voiture(make, model, yearNum);
    setActiveCar(newCar);
    setLogs(prev => [...prev, `INFO: Nouvelle instance de Voiture créée: ${make} ${model} (${yearNum})`]);
  };

  const handleStartEngine = () => {
    if (activeCar) {
      activeCar.start();
    }
  };

  const handleReset = () => {
    setActiveCar(null);
    setLogs([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-vs-sidebar text-white p-4 shadow-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-typescript-blue p-2 rounded-md">
              <span className="font-bold text-lg">TS</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Checkpoint TypeScript Fundamentals</h1>
              <p className="text-xs text-gray-400">Interfaces & Classes</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveTab('demo')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'demo' ? 'bg-typescript-blue text-white' : 'hover:bg-gray-700 text-gray-300'}`}
            >
              Démonstration
            </button>
            <button 
              onClick={() => setActiveTab('code')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'code' ? 'bg-typescript-blue text-white' : 'hover:bg-gray-700 text-gray-300'}`}
            >
              Code Source
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow p-4 md:p-8 max-w-6xl mx-auto w-full">
        {activeTab === 'demo' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            
            {/* Left Column: Controls */}
            <div className="flex flex-col gap-6">
              
              {/* Construction Form */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 border-b border-gray-200 p-4 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-typescript-blue" />
                  <h2 className="font-semibold text-gray-800">1. Constructeur</h2>
                </div>
                <div className="p-6">
                  <form onSubmit={handleCreateCar} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Make (Marque)</label>
                      <input 
                        type="text" 
                        value={make}
                        onChange={(e) => setMake(e.target.value)}
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-typescript-blue focus:ring-typescript-blue sm:text-sm p-2 border"
                        placeholder="ex: Peugeot"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Model (Modèle)</label>
                      <input 
                        type="text" 
                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-typescript-blue focus:ring-typescript-blue sm:text-sm p-2 border"
                        placeholder="ex: 208"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Year (Année)</label>
                      <input 
                        type="number" 
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="w-full rounded-md border-gray-300 shadow-sm focus:border-typescript-blue focus:ring-typescript-blue sm:text-sm p-2 border"
                        placeholder="ex: 2024"
                        required
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-typescript-blue hover:bg-typescript-dark text-white font-medium py-2 px-4 rounded-md transition-colors"
                    >
                      Instancier la Voiture
                    </button>
                  </form>
                </div>
              </div>

              {/* Instance Controller */}
              <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-opacity duration-300 ${!activeCar ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
                <div className="bg-gray-50 border-b border-gray-200 p-4 flex items-center gap-2">
                  <CarFront className="w-5 h-5 text-green-600" />
                  <h2 className="font-semibold text-gray-800">2. Instance Active</h2>
                </div>
                <div className="p-6 flex flex-col gap-4">
                  {activeCar ? (
                    <>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2 text-green-800 font-semibold">
                          <CheckCircle2 className="w-4 h-4" />
                          Objet instancié avec succès
                        </div>
                        <div className="font-mono text-sm text-green-900 bg-white/50 p-2 rounded">
                          {`const myCar = new Voiture("${activeCar.make}", "${activeCar.model}", ${activeCar.year});`}
                        </div>
                      </div>
                      
                      <button 
                        onClick={handleStartEngine}
                        className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-md shadow-sm transition-all transform active:scale-95"
                      >
                        <Play className="w-5 h-5 fill-current" />
                        Appeler .start()
                      </button>
                    </>
                  ) : (
                    <div className="text-center text-gray-500 italic py-4">
                      Veuillez d'abord créer une voiture ci-dessus.
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Right Column: Visualization & Console */}
            <div className="flex flex-col gap-6 h-full">
              
              {/* Object Inspector */}
              <div className="bg-vs-bg rounded-xl shadow-lg border border-gray-700 overflow-hidden flex flex-col">
                <div className="bg-vs-sidebar p-3 border-b border-gray-700 flex justify-between items-center">
                  <span className="text-gray-300 text-sm font-mono flex items-center gap-2">
                    <Code2 className="w-4 h-4" />
                    Inspecteur d'Objet
                  </span>
                </div>
                <div className="p-4 font-mono text-sm overflow-auto max-h-[200px]">
                  {activeCar ? (
                    <div className="text-blue-300">
                      <span className="text-pink-400">Voiture</span> {'{'}
                      <div className="pl-4">
                        <span className="text-blue-200">make</span>: <span className="text-orange-300">"{activeCar.make}"</span>,
                      </div>
                      <div className="pl-4">
                        <span className="text-blue-200">model</span>: <span className="text-orange-300">"{activeCar.model}"</span>,
                      </div>
                      <div className="pl-4">
                        <span className="text-blue-200">year</span>: <span className="text-green-300">{activeCar.year}</span>,
                      </div>
                      <div className="pl-4">
                        <span className="text-yellow-200">start</span>: <span className="text-yellow-400">Function</span>
                      </div>
                      {'}'}
                    </div>
                  ) : (
                    <span className="text-gray-500">// En attente d'instanciation...</span>
                  )}
                </div>
              </div>

              {/* Console Output */}
              <div className="flex-grow flex flex-col bg-black rounded-xl shadow-lg border border-gray-800 overflow-hidden">
                <div className="bg-gray-900 p-3 border-b border-gray-800 flex justify-between items-center">
                  <span className="text-gray-300 text-sm font-mono flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    Console
                  </span>
                  <button onClick={handleReset} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
                    <Trash2 className="w-3 h-3" /> Effacer
                  </button>
                </div>
                <TerminalOutput logs={logs} />
              </div>

            </div>
          </div>
        ) : (
          <CodeViewer />
        )}
      </main>
    </div>
  );
};

export default App;