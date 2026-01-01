import React, { useState } from 'react';
import { GameStage } from './types';
import { COMPANY_NAME, STAGE_TITLES } from './constants';
import { StageBuffer } from './components/StageBuffer';
import { StageLabeling } from './components/StageLabeling';
import { StageSeparation } from './components/StageSeparation';
import { StageResults } from './components/StageResults';
import { Button } from './components/Button';
import { Microscope, ShieldCheck, Award, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [currentStage, setCurrentStage] = useState<GameStage>(GameStage.Intro);
  const [failReason, setFailReason] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const startGame = () => {
    setCurrentStage(GameStage.BufferPrep);
    setFailReason(null);
    setScore(0);
  };

  const restartGame = () => {
    setCurrentStage(GameStage.Intro);
    setFailReason(null);
    setScore(0);
  };

  const handleFail = (reason: string) => {
    setFailReason(reason);
    setCurrentStage(GameStage.GameOver);
  };

  const addScore = (points: number) => {
    setScore(prev => prev + points);
  };

  const nextStage = () => {
    switch (currentStage) {
      case GameStage.BufferPrep:
        setCurrentStage(GameStage.Labeling);
        break;
      case GameStage.Labeling:
        setCurrentStage(GameStage.Separation);
        break;
      case GameStage.Separation:
        setCurrentStage(GameStage.Results);
        break;
      default:
        break;
    }
  };

  const renderStage = () => {
    switch (currentStage) {
      case GameStage.Intro:
        return (
          <div className="text-center space-y-8 max-w-3xl mx-auto py-12">
            <div className="bg-white p-10 rounded-3xl shadow-comic-lg border-4 border-comic-dark relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-4 bg-medical-400"></div>
               
               <div className="w-32 h-32 bg-medical-50 rounded-full border-4 border-comic-dark flex items-center justify-center mx-auto mb-8 shadow-comic">
                 <Microscope className="w-16 h-16 text-medical-500" />
               </div>
               
               <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tight drop-shadow-sm">
                 OPERATION: <span className="text-medical-500">PURE NK</span>
               </h1>
               
               <p className="text-xl text-slate-600 font-bold mb-10 max-w-xl mx-auto leading-relaxed">
                 Your Mission: Rescue the NK Cells! Use the <span className="text-medical-600">SOLIDEX™ Kit</span> to separate the heroes from the crowd.
               </p>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-10">
                 <div className="p-4 bg-blue-50 rounded-2xl border-2 border-comic-dark shadow-comic-hover">
                   <ShieldCheck className="w-8 h-8 text-medical-500 mb-2" />
                   <div className="font-black text-lg">Untouched</div>
                   <div className="text-sm font-medium opacity-80">Preserves native state</div>
                 </div>
                 <div className="p-4 bg-green-50 rounded-2xl border-2 border-comic-dark shadow-comic-hover">
                   <Award className="w-8 h-8 text-green-500 mb-2" />
                   <div className="font-black text-lg">High purity</div>
                   <div className="text-sm font-medium opacity-80">High quality results</div>
                 </div>
                 <div className="p-4 bg-yellow-50 rounded-2xl border-2 border-comic-dark shadow-comic-hover">
                   <Zap className="w-8 h-8 text-yellow-500 mb-2" />
                   <div className="font-black text-lg">Super Fast</div>
                   <div className="text-sm font-medium opacity-80">Quick workflow</div>
                 </div>
               </div>
               
               <Button onClick={startGame} size="lg" className="text-xl px-12 py-6 animate-pulse">
                 START MISSION 🚀
               </Button>
            </div>
          </div>
        );
      case GameStage.BufferPrep:
        return <StageBuffer onComplete={nextStage} onFail={handleFail} addScore={addScore} />;
      case GameStage.Labeling:
        return <StageLabeling onComplete={nextStage} onFail={handleFail} addScore={addScore} />;
      case GameStage.Separation:
        return <StageSeparation onComplete={nextStage} onFail={handleFail} addScore={addScore} />;
      case GameStage.Results:
        return <StageResults onRestart={restartGame} score={score} />;
      case GameStage.GameOver:
        return (
          <div className="max-w-md mx-auto text-center pt-20">
             <div className="bg-white p-8 rounded-3xl shadow-comic-lg border-4 border-comic-dark">
                <div className="text-6xl mb-4">💥</div>
                <h2 className="text-3xl font-black text-red-600 mb-4 uppercase">Mission Failed</h2>
                <p className="text-slate-800 font-bold text-lg mb-8 bg-red-50 p-4 rounded-xl border-2 border-red-200">
                  {failReason}
                </p>
                <div className="mb-8 p-4 bg-slate-100 rounded-xl border-2 border-comic-dark border-dashed">
                  <span className="text-slate-500 uppercase text-xs font-bold tracking-widest">Score</span>
                  <div className="text-4xl font-black text-slate-700">{score}</div>
                </div>
                <Button onClick={restartGame} variant="primary" fullWidth>Try Again</Button>
             </div>
          </div>
        );
      default:
        return null;
    }
  };

  const getProgress = () => {
    switch (currentStage) {
      case GameStage.BufferPrep: return 25;
      case GameStage.Labeling: return 50;
      case GameStage.Separation: return 75;
      case GameStage.Results: return 100;
      default: return 0;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-blue-50 bg-[radial-gradient(#cbd5e1_2px,transparent_2px)] [background-size:24px_24px]">
      {/* Header */}
      <header className="bg-white border-b-4 border-comic-dark sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="font-black text-3xl text-medical-600 tracking-tighter drop-shadow-sm italic">{COMPANY_NAME}</div>
            <div className="h-8 w-1 bg-comic-dark mx-2 rotate-12 rounded-full"></div>
            <div className="text-sm font-bold text-slate-500 hidden sm:block bg-slate-100 px-3 py-1 rounded-lg border-2 border-comic-dark">Sim Mode</div>
          </div>
          <div className="flex items-center gap-4">
             {currentStage !== GameStage.Intro && currentStage !== GameStage.GameOver && (
               <>
                 <div className="hidden md:block text-sm font-black text-white bg-medical-500 px-4 py-2 rounded-xl border-2 border-comic-dark shadow-comic-hover transform -rotate-2">
                   {STAGE_TITLES[currentStage as keyof typeof STAGE_TITLES]}
                 </div>
                 <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-xl border-2 border-comic-dark shadow-comic-hover">
                    <Award className="w-6 h-6 text-orange-500" />
                    <span className="font-black text-xl text-slate-800">{score}</span>
                 </div>
               </>
             )}
          </div>
        </div>
        {/* Progress Bar */}
        {currentStage !== GameStage.Intro && (
          <div className="h-3 bg-slate-200 w-full border-t-4 border-comic-dark">
            <div 
              className="h-full bg-green-400 transition-all duration-500 ease-out relative" 
              style={{ width: `${getProgress()}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-comic-dark shadow-sm"></div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8">
        {renderStage()}
      </main>

      {/* Footer */}
      <footer className="bg-white py-8 border-t-4 border-comic-dark mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-500 text-sm font-bold">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. EDUCATIONAL USE ONLY.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;