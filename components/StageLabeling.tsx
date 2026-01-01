import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { TempCondition } from '../types';
import { Snowflake, Clock, ArrowRight } from 'lucide-react';
import { Tooltip, InfoIconTooltip } from './Tooltip';

interface Props {
  onComplete: () => void;
  onFail: (reason: string) => void;
  addScore: (points: number) => void;
}

enum LabelingStep {
  Resuspend,
  AddCocktail,
  MixCocktail,
  Incubate1,
  AddBeads,
  MixBeads,
  Incubate2,
  Complete
}

export const StageLabeling: React.FC<Props> = ({ onComplete, onFail, addScore }) => {
  const [step, setStep] = useState<LabelingStep>(LabelingStep.Resuspend);
  const [timeLeft, setTimeLeft] = useState(0);
  const [mixCount, setMixCount] = useState(0);
  const [tempSelection, setTempSelection] = useState<TempCondition | null>(null);
  const [isPipetting, setIsPipetting] = useState(false);
  const [hasLiquid, setHasLiquid] = useState(false);

  // Timer logic
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 500); // Speed up time for cartoon fun
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && (step === LabelingStep.Incubate1 || step === LabelingStep.Incubate2)) {
       handleIncubationEnd();
    }
  }, [timeLeft, step]);

  const handleIncubationEnd = () => {
    if (step === LabelingStep.Incubate1) {
      addScore(20);
      setStep(LabelingStep.AddBeads);
    } else if (step === LabelingStep.Incubate2) {
      addScore(50);
      onComplete();
    }
  };

  const addResuspendBuffer = () => {
    addScore(20);
    setStep(LabelingStep.AddCocktail);
  };

  const addCocktail = () => {
    // Animation: Plunger down, then up with liquid
    setIsPipetting(true);
    setTimeout(() => {
      setIsPipetting(false);
      setHasLiquid(true); // Fill tip
      
      // Short delay then transition to Mix step
      setTimeout(() => {
        addScore(50);
        setStep(LabelingStep.MixCocktail);
        setMixCount(0);
        setHasLiquid(false); // Dispense into main tube (visually empty tip)
      }, 1000);
    }, 500);
  };

  const handleCocktailMix = () => {
    if (mixCount >= 5) return;

    setIsPipetting(true);
    setTimeout(() => setIsPipetting(false), 200);

    const newCount = mixCount + 1;
    setMixCount(newCount);
    
    if (newCount >= 5) {
      setTimeout(() => {
        setStep(LabelingStep.Incubate1);
        setTimeLeft(5); 
      }, 500);
    }
  };

  const addBeads = () => {
    // Animation: Plunger down, then up with liquid (Similar to AddCocktail)
    setIsPipetting(true);
    setTimeout(() => {
      setIsPipetting(false);
      setHasLiquid(true); // Fill tip
      
      setTimeout(() => {
        addScore(50);
        setStep(LabelingStep.MixBeads);
        setMixCount(0);
        setHasLiquid(false); // Dispense
      }, 1000);
    }, 500);
  };

  const handleMixBeads = () => {
    if (mixCount >= 5) return;

    setIsPipetting(true);
    setTimeout(() => setIsPipetting(false), 200);

    const newCount = mixCount + 1;
    setMixCount(newCount);
    addScore(6);
  };

  const finishMixingBeads = () => {
    // Transition to Incubation 2 with timer
    setStep(LabelingStep.Incubate2);
    setTimeLeft(10);
  };

  const startFinalIncubation = (temp: TempCondition) => {
    // Fallback/Legacy logic if manual selection is needed (currently replaced by auto timer)
    setTempSelection(temp);
    if (temp === TempCondition.Freezer) {
      onFail("Oh no! The beads froze into ice cubes! Always store at 2-8°C.");
      return;
    }
    setTimeLeft(10); 
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Cartoon Workspace */}
      <div className="relative h-96 bg-white rounded-3xl border-4 border-comic-dark shadow-comic-lg overflow-hidden flex justify-center items-end p-4 mt-8">
        
        {/* Background Grid */}
        <div className="absolute inset-0 bg-blue-50 opacity-50" style={{backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>

        {/* Tube Label */}
        <div className={`absolute top-16 transition-all duration-500 font-black text-xl text-slate-600 z-20 
          ${(step === LabelingStep.AddCocktail || step === LabelingStep.AddBeads) ? 'left-1/3 -translate-x-1/2' : 'left-1/2 -translate-x-1/2'}
          ${step === LabelingStep.MixBeads ? 'opacity-0' : 'opacity-100'}
        `}>
          10^7 CELLS
        </div>

        {/* Main Tube */}
        <div className={`relative z-10 w-32 h-48 bg-slate-100 border-4 border-comic-dark rounded-b-3xl overflow-hidden flex flex-col justify-end transition-all duration-500 ${(step === LabelingStep.AddCocktail || step === LabelingStep.AddBeads) ? 'mr-20' : ''}`}>
           {/* Liquid */}
           <div className={`w-full bg-red-200 transition-all duration-1000 border-t-4 border-red-300 ${step === LabelingStep.Resuspend ? 'h-2' : 'h-1/3'}`}>
              {/* Bubbles */}
              {step !== LabelingStep.Resuspend && (
                <>
                  <div className="w-2 h-2 bg-white rounded-full absolute bottom-4 left-4 opacity-50 animate-bounce"></div>
                  <div className="w-3 h-3 bg-white rounded-full absolute bottom-8 right-6 opacity-50 animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </>
              )}
           </div>
        </div>

        {/* Reagent Tube (For Cocktail and Beads Steps) */}
        <div className={`relative z-0 w-16 h-24 transition-all duration-500 transform 
          ${(step === LabelingStep.AddCocktail || step === LabelingStep.AddBeads) ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0 absolute right-10'}
        `}>
           
           {/* Reagent Label - Moved to top-right to avoid pipette obstruction. Shifted right for AddBeads. */}
           <div className={`absolute -top-16 w-max text-left z-20 transition-all duration-500
             ${step === LabelingStep.AddBeads ? 'left-[4.5rem]' : 'left-12'}
           `}>
             <div className="bg-white border-2 border-comic-dark px-2 py-1 rounded-lg text-xs font-black text-slate-700 shadow-sm flex items-center gap-1">
               <div className={`w-2 h-2 rounded-full border border-comic-dark ${step === LabelingStep.AddBeads ? 'bg-purple-400' : 'bg-yellow-400'}`}></div>
               {step === LabelingStep.AddBeads ? "Anti-biotin Nanobeads" : "Antibody cocktail"}
             </div>
             {/* Angled pointer line - Hidden for AddBeads step */}
             {step !== LabelingStep.AddBeads && (
               <div className="absolute top-full left-2 w-0.5 h-6 bg-comic-dark rotate-[30deg] origin-top"></div>
             )}
           </div>
           
           {/* Tube Body */}
           <div className="w-full h-full bg-yellow-50 border-4 border-comic-dark rounded-b-2xl overflow-hidden flex flex-col justify-end">
             <div className={`w-full h-3/4 border-t-4 ${step === LabelingStep.AddBeads ? 'bg-purple-300 border-purple-400' : 'bg-yellow-300 border-yellow-400'}`}></div>
           </div>
        </div>

        {/* Cartoon Pipette */}
        {(step === LabelingStep.AddCocktail || step === LabelingStep.MixCocktail || step === LabelingStep.AddBeads || step === LabelingStep.MixBeads) && (
          <div className={`absolute z-30 transition-all duration-500 
            ${(step === LabelingStep.AddCocktail || step === LabelingStep.AddBeads) ? 'left-[63%] top-44' : 
              step === LabelingStep.MixCocktail ? 'left-1/2 -translate-x-1/2 top-14' : 
              step === LabelingStep.MixBeads ? 'left-[45%] -translate-x-1/2 top-14' : 
              'left-1/2 -translate-x-1/2 top-24'}
          `}>
             {/* Extended height and viewBox for longer tip */}
             <svg 
               width={(step === LabelingStep.AddCocktail || step === LabelingStep.AddBeads) ? "40" : "60"} 
               height={(step === LabelingStep.AddCocktail || step === LabelingStep.AddBeads) ? "160" : "240"} 
               viewBox="0 0 100 400"
             >
               {/* Plunger Group - Animates */}
               <g className={`transition-transform duration-150 ${isPipetting ? 'translate-y-4' : 'translate-y-0'}`}>
                 <rect x="40" y="0" width="20" height="50" rx="4" fill="#334155" stroke="#1e293b" strokeWidth="3" />
                 <rect x="30" y="0" width="40" height="10" rx="4" fill="#475569" stroke="#1e293b" strokeWidth="3" />
               </g>
               {/* Body */}
               <path d="M25 50 H75 L70 180 H30 Z" fill="#94a3b8" stroke="#1e293b" strokeWidth="3" />
               {/* Grip */}
               <path d="M20 50 Q10 50 10 70 L25 70 Z" fill="#64748b" stroke="#1e293b" strokeWidth="3" />
               <path d="M80 50 Q90 50 90 70 L75 70 Z" fill="#64748b" stroke="#1e293b" strokeWidth="3" />
               {/* Shaft */}
               <path d="M30 180 L35 230 L65 230 L70 180 Z" fill="#e2e8f0" stroke="#1e293b" strokeWidth="3" />
               
               {/* Extended Tip (Outer) - Goes down to 380. Black outline, white fill. */}
               <path d="M36 230 L48 380 L52 380 L64 230 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
               
               {/* Liquid inside tip (Animated) */}
               {/* For AddBeads (Step 3), fill only the front 1/3 (approx 330 to 380) */}
               <path 
                 d={step === LabelingStep.AddBeads ? "M44 330 L48 380 L52 380 L56 330 Z" : "M40 250 L48 380 L52 380 L60 250 Z"}
                 fill={step === LabelingStep.AddBeads ? "#d8b4fe" : "#fde047"} 
                 className={`transition-opacity duration-300 ${hasLiquid ? 'opacity-100' : 'opacity-0'}`}
               />

               {/* Cute Face */}
               <circle cx="40" cy="120" r="3" fill="#1e293b" />
               <circle cx="60" cy="120" r="3" fill="#1e293b" />
               <path d="M45 130 Q50 135 55 130" fill="none" stroke="#1e293b" strokeWidth="2" />
             </svg>
          </div>
        )}

        {/* Fridge Overlay */}
        {(step === LabelingStep.Incubate2) && (
          <div className="absolute inset-0 bg-blue-100 z-30 flex items-center justify-center border-4 border-comic-dark m-4 rounded-xl opacity-90">
             <div className="text-center">
                <Snowflake className="w-16 h-16 text-blue-500 animate-spin-slow mx-auto mb-2" />
                <div className="font-black text-blue-800 text-xl">Chilling...</div>
             </div>
          </div>
        )}
      </div>

      {/* Controls Area */}
      <div className="bg-white p-6 rounded-3xl border-4 border-comic-dark shadow-comic">
        <h2 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
          {step === LabelingStep.Resuspend && "Step 1: Preparation"}
          {(step === LabelingStep.AddCocktail || step === LabelingStep.MixCocktail) && "Step 2: Add Cocktail"}
          {step === LabelingStep.Incubate1 && "Incubating..."}
          {step === LabelingStep.AddBeads && "Step 3: Add Beads"}
          {step === LabelingStep.MixBeads && "Step 4: Gently Mix"}
          {step === LabelingStep.Incubate2 && "Final Incubation"}
        </h2>
        
        {step === LabelingStep.Resuspend && (
          <div className="space-y-4">
            <p className="text-slate-600 font-bold">Resuspend the cell pellet.</p>
            <Button onClick={addResuspendBuffer} fullWidth size="lg">Add 50µL Buffer 💧</Button>
          </div>
        )}

        {step === LabelingStep.AddCocktail && (
          <div className="space-y-4">
             <p className="text-slate-600 font-bold">Add 5µL of the GM-NK-Cocktail!</p>
             <Button onClick={addCocktail} fullWidth size="lg">Add Cocktail 🧪</Button>
          </div>
        )}

        {step === LabelingStep.MixCocktail && (
          <div className="space-y-4 text-center">
             <p className="text-slate-600 font-bold">Mix gently to ensure even labeling.</p>
             <div className="flex items-center justify-center gap-4">
               <Button onClick={handleCocktailMix} fullWidth size="lg" disabled={isPipetting}>
                 Gently Mix {mixCount}/5 🔄
               </Button>
             </div>
          </div>
        )}

        {step === LabelingStep.AddBeads && (
          <div className="space-y-4">
             <p className="text-slate-600 font-bold">Add 30µL of Anti-biotin Nanobeads!</p>
             <Button onClick={addBeads} fullWidth size="lg">Add Beads 🟣</Button>
          </div>
        )}

        {step === LabelingStep.MixBeads && (
          <div className="text-center space-y-6">
            <p className="text-slate-600 font-bold">Gently mix 5 times to bind the beads!</p>
            
            <div className="flex items-center justify-center gap-6">
               <div className="relative">
                 <Button 
                   onClick={handleMixBeads} 
                   disabled={mixCount >= 5}
                   variant="primary"
                   className={`w-32 h-32 rounded-full flex flex-col items-center justify-center text-lg leading-tight border-4 ${mixCount < 5 ? 'animate-pulse' : ''}`}
                 >
                   <span>Gently<br/>mix</span>
                 </Button>
                 {isPipetting && <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-xl font-black text-blue-500 animate-bounce">Squish!</div>}
               </div>

               <div className="flex flex-col items-center gap-2">
                 <div className="text-4xl font-black text-slate-800 font-mono bg-slate-100 p-2 rounded-xl border-2 border-comic-dark">
                   {mixCount}/5
                 </div>
                 <Button 
                   onClick={finishMixingBeads} 
                   disabled={mixCount < 5}
                   variant={mixCount >= 5 ? 'success' : 'secondary'}
                   className="mt-2"
                 >
                   Next <ArrowRight className="w-5 h-5 ml-1 inline" />
                 </Button>
               </div>
            </div>
          </div>
        )}

        {(step === LabelingStep.Incubate1 || step === LabelingStep.Incubate2) && timeLeft > 0 && (
          <div className="text-center py-4">
            {step === LabelingStep.Incubate2 && (
              <p className="text-xl font-black text-medical-600 mb-4 animate-pulse">Incubating at 4°C</p>
            )}
            <Clock className="w-16 h-16 text-medical-400 mx-auto mb-4 animate-spin" style={{animationDuration: '3s'}} />
            <p className="text-4xl font-black text-slate-800">{timeLeft} min</p>
          </div>
        )}

        {step === LabelingStep.Incubate2 && timeLeft === 0 && !tempSelection && (
          // Fallback UI (Should not be reached with automatic flow)
          <div className="space-y-4 hidden">
             {/* Hidden to rely on handleIncubationEnd auto-complete */}
          </div>
        )}
      </div>
    </div>
  );
};