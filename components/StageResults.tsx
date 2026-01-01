import React, { useEffect, useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PRE_ISOLATION_DATA, POST_ISOLATION_DATA, PRODUCT_NAME } from '../constants';
import { Button } from './Button';
import { RotateCcw, Award, Download, PartyPopper } from 'lucide-react';

interface Props {
  onRestart: () => void;
  score: number;
}

export const StageResults: React.FC<Props> = ({ onRestart, score }) => {
  const [confetti, setConfetti] = useState<number[]>([]);

  useEffect(() => {
    // Generate confetti pieces
    const pieces = Array.from({ length: 50 }).map((_, i) => i);
    setConfetti(pieces);
  }, []);

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in zoom-in-95 duration-700 relative overflow-hidden">
      
      {/* Confetti */}
      {confetti.map((i) => (
        <div 
          key={i} 
          className="confetti" 
          style={{
            left: `${Math.random() * 100}%`,
            backgroundColor: ['#ff0000', '#00ff00', '#0000ff', '#ffff00'][Math.floor(Math.random() * 4)],
            animationDuration: `${Math.random() * 3 + 2}s`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}

      <div className="text-center mb-10 relative z-10">
        <div className="inline-flex items-center justify-center p-6 bg-green-400 text-white rounded-full mb-4 border-4 border-comic-dark shadow-comic lg animate-bounce">
          <PartyPopper className="w-16 h-16" />
        </div>
        <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tight">MISSION ACCOMPLISHED!</h2>
        <p className="text-2xl text-slate-700 font-bold max-w-2xl mx-auto">
           94.3% Purity Achieved!
        </p>
        
        <div className="mt-8 inline-flex items-center gap-4 bg-white px-8 py-4 rounded-2xl shadow-comic border-4 border-comic-dark">
           <Award className="w-12 h-12 text-orange-500" />
           <div className="text-left">
             <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">Final Score</div>
             <div className="text-4xl font-black text-slate-800">{score}</div>
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-10 relative z-10">
        {/* Pre-Isolation Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-comic border-4 border-comic-dark">
          <h3 className="text-xl font-black text-slate-700 mb-4 text-center">Before (Messy!)</h3>
          <div className="h-[250px] opacity-70">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" hide domain={[0, 1000]} />
                <YAxis type="number" dataKey="y" hide domain={[0, 1000]} />
                <Scatter name="Cells" data={PRE_ISOLATION_DATA} fill="#8884d8">
                  {PRE_ISOLATION_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.y > 600 && entry.x < 400 ? "#ef4444" : "#cbd5e1"} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center font-black text-red-500 text-xl mt-2">8.19% Pure</p>
        </div>

        {/* Post-Isolation Chart */}
        <div className="bg-white p-6 rounded-3xl shadow-comic border-4 border-comic-dark ring-4 ring-green-400 ring-offset-4">
          <h3 className="text-xl font-black text-medical-600 mb-4 text-center">After (Clean!)</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" hide domain={[0, 1000]} />
                <YAxis type="number" dataKey="y" hide domain={[0, 1000]} />
                <Scatter name="Cells" data={POST_ISOLATION_DATA} fill="#0056b3">
                   {POST_ISOLATION_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.y > 600 && entry.x < 400 ? "#0056b3" : "#cbd5e1"} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center font-black text-green-500 text-3xl mt-2">94.3% Pure!</p>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-4 relative z-10">
        <Button onClick={onRestart} variant="secondary" className="gap-2 flex items-center">
          <RotateCcw className="w-5 h-5" />
          Play Again
        </Button>
        <Button onClick={() => window.open('https://www.genemedi.net', '_blank')} variant="primary" className="gap-2 flex items-center">
          <Download className="w-5 h-5" />
          Get The Real Kit
        </Button>
      </div>
    </div>
  );
};