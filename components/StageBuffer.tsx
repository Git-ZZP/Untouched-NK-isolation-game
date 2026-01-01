import React, { useState } from 'react';
import { Button } from './Button';
import { BufferIngredients, GameStage } from '../types';
import { Beaker, Check, AlertCircle, Sparkles } from 'lucide-react';
import { Tooltip } from './Tooltip';

interface Props {
  onComplete: () => void;
  onFail: (reason: string) => void;
  addScore: (points: number) => void;
}

export const StageBuffer: React.FC<Props> = ({ onComplete, onFail, addScore }) => {
  const [ingredients, setIngredients] = useState<BufferIngredients>({
    pbs: false,
    bsa: false,
    edta: false,
    water: false,
    ethanol: false,
    fbs: false,
  });

  const toggleIngredient = (key: keyof BufferIngredients) => {
    setIngredients(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = () => {
    const isCorrectIngredients = ingredients.pbs && ingredients.bsa && ingredients.edta && 
                                !ingredients.water && !ingredients.ethanol && !ingredients.fbs;
    
    if (!isCorrectIngredients) {
      onFail("Oops! Wrong potion mix. Remember: PBS, BSA, and EDTA!");
      return;
    }

    // Default points for correct ingredients
    addScore(100);
    onComplete();
  };

  const getIngredientStyle = (key: string) => {
    switch(key) {
      case 'pbs': return "bg-blue-100 text-blue-800";
      case 'bsa': return "bg-yellow-100 text-yellow-800";
      case 'edta': return "bg-purple-100 text-purple-800";
      case 'water': return "bg-cyan-100 text-cyan-800";
      case 'ethanol': return "bg-red-100 text-red-800";
      case 'fbs': return "bg-orange-100 text-orange-800";
      default: return "bg-slate-100";
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-6 rounded-3xl border-4 border-comic-dark shadow-comic-lg">
        <div className="flex items-center gap-4 mb-6">
          <div className="p-4 bg-medical-400 rounded-2xl border-2 border-comic-dark shadow-comic">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800">Brew the Buffer!</h2>
            <p className="text-slate-600 font-medium">Pick the right ingredients for the magic potion.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { key: 'pbs', label: 'PBS', desc: 'Physiological Base' },
            { key: 'water', label: 'Water', desc: 'Too pure!' },
            { key: 'bsa', label: '0.5% BSA', desc: 'Protein Shield' },
            { key: 'fbs', label: '10% FBS', desc: 'Too sticky!' },
            { key: 'edta', label: '2 mM EDTA', desc: 'Anti-Clump' },
            { key: 'ethanol', label: 'Ethanol', desc: 'Cell killer!' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => toggleIngredient(item.key as keyof BufferIngredients)}
              className={`relative p-4 rounded-xl border-2 border-comic-dark transition-all transform hover:-translate-y-1 ${
                ingredients[item.key as keyof BufferIngredients]
                  ? 'shadow-comic bg-green-200'
                  : 'shadow-sm hover:shadow-comic ' + getIngredientStyle(item.key)
              }`}
            >
              <div className="flex flex-col items-center justify-center text-center">
                <span className="font-black text-lg mb-1">{item.label}</span>
                <span className="text-xs font-bold opacity-70">{item.desc}</span>
                {ingredients[item.key as keyof BufferIngredients] && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1 border border-comic-dark">
                    <Check className="w-3 h-3" />
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        <Button onClick={handleSubmit} fullWidth size="lg" variant="success">
          Mix Potion!
        </Button>
      </div>
    </div>
  );
};