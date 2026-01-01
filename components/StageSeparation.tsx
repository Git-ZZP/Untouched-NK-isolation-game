import React, { useState } from 'react';
import { Button } from './Button';
import { Frown } from 'lucide-react';

interface Props {
  onComplete: () => void;
  onFail: (reason: string) => void;
  addScore: (points: number) => void;
}

export const StageSeparation: React.FC<Props> = ({ onComplete, onFail, addScore }) => {
  const [showFailFeedback, setShowFailFeedback] = useState(false);
  // [NEW] 状态：是否正在收集（用于显示加载动画和禁用按钮）
  const [isCollecting, setIsCollecting] = useState(false);

  const handleCollectFlowThrough = () => {
    // 1. 设置正在收集状态
    setIsCollecting(true);
    
    // 2. 加分
    addScore(150);
    
    // 3. 延迟跳转，展示 1.5 秒的收集反馈
    setTimeout(() => {
      onComplete();
    }, 1500);
  };

  const handleCollectElute = () => {
    setShowFailFeedback(true);
    // Delay actual fail to show the sad face
    setTimeout(() => {
       onFail("Oh no! Those are the impurities! In Negative Selection, the good cells flow right through!");
    }, 2000);
  };

  // Animation keyframes injected locally
  const styles = `
    @keyframes flowDown {
      0% { transform: translateY(-40px); opacity: 1; }
      90% { transform: translateY(300px); opacity: 1; }
      100% { transform: translateY(320px); opacity: 0; }
    }
    @keyframes stickLeft {
      0% { transform: translate(32px, -40px); opacity: 1; }
      40% { transform: translate(32px, 80px); }
      60% { transform: translate(12px, 120px); }
      90% { transform: translate(12px, 120px); opacity: 1; }
      100% { transform: translate(12px, 120px); opacity: 0; }
    }
    @keyframes stickRight {
      0% { transform: translate(32px, -40px); opacity: 1; }
      40% { transform: translate(32px, 100px); }
      60% { transform: translate(52px, 140px); }
      90% { transform: translate(52px, 140px); opacity: 1; }
      100% { transform: translate(52px, 140px); opacity: 0; }
    }
    @keyframes liquidLevel {
      0% { height: 20%; }
      50% { height: 25%; }
      100% { height: 20%; }
    }
  `;

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-right-8 duration-500">
      <style>{styles}</style>
      <div className="grid md:grid-cols-2 gap-8 items-center">
        
        {/* Cartoon Column Visual */}
        <div className="relative h-[36rem] bg-white rounded-3xl border-4 border-comic-dark shadow-comic-lg flex justify-center items-center p-8">
           
           {/* Sad Cell Overlay on Fail */}
           {showFailFeedback && (
             <div className="absolute inset-0 z-20 bg-white/90 flex flex-col items-center justify-center rounded-3xl animate-in zoom-in">
                <Frown className="w-24 h-24 text-red-500 mb-4" />
                <div className="text-2xl font-black text-red-600 text-center px-4">
                   "Don't flush me! I'm the trash!"
                </div>
             </div>
           )}

           {/* Apparatus Container */}
           <div className="relative w-full h-full flex flex-col items-center justify-center">
              
              <div className="relative z-10">
                {/* Magnets (N/S) - Shortened to approx 2/3 of column */}
                
                {/* Left Magnet N */}
                <div className="absolute -left-10 top-12 flex flex-col items-end">
                   <div className="w-8 h-40 border-l-8 border-t-4 border-b-4 border-slate-600 rounded-l-2xl bg-gradient-to-r from-slate-200 to-transparent flex items-center justify-center">
                   </div>
                   <div className="absolute top-1/2 -translate-y-1/2 right-full mr-2 font-black text-3xl text-red-600">N</div>
                </div>

                {/* Right Magnet S */}
                <div className="absolute -right-10 top-12 flex flex-col items-start">
                   <div className="w-8 h-40 border-r-8 border-t-4 border-b-4 border-slate-600 rounded-r-2xl bg-gradient-to-l from-slate-200 to-transparent flex items-center justify-center">
                   </div>
                   <div className="absolute top-1/2 -translate-y-1/2 left-full ml-2 font-black text-3xl text-blue-600">S</div>
                </div>

                {/* Column */}
                <div className="w-16 h-64 bg-white border-4 border-comic-dark rounded-lg relative overflow-visible z-10 shadow-sm mx-auto">
                   {/* Top Cap */}
                   <div className="absolute top-0 w-full h-4 bg-medical-400 border-b-4 border-comic-dark z-20"></div>

                   {/* Internal Animation Layer */}
                   <svg width="100%" height="100%" viewBox="0 0 64 256" className="absolute inset-0 pointer-events-none z-10 overflow-hidden rounded-lg">
                      <defs>
                          <radialGradient id="gradBlue" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                              <stop offset="0%" style={{stopColor:"#60a5fa", stopOpacity:1}} />
                              <stop offset="100%" style={{stopColor:"#2563eb", stopOpacity:1}} />
                          </radialGradient>
                          <radialGradient id="gradRed" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                              <stop offset="0%" style={{stopColor:"#f87171", stopOpacity:1}} />
                              <stop offset="100%" style={{stopColor:"#dc2626", stopOpacity:1}} />
                          </radialGradient>
                          <radialGradient id="gradOrange" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                              <stop offset="0%" style={{stopColor:"#fbbf24", stopOpacity:1}} />
                              <stop offset="100%" style={{stopColor:"#d97706", stopOpacity:1}} />
                          </radialGradient>
                      </defs>

                      {/* Flow-Through Cells (Blue - NK) - Size 2x (r=8) */}
                      <circle r="8" fill="url(#gradBlue)" cx="32" cy="0" style={{animation: 'flowDown 2.5s linear infinite', animationDelay: '0s', transformOrigin: 'center'}} />
                      <circle r="8" fill="url(#gradBlue)" cx="16" cy="0" style={{animation: 'flowDown 2.5s linear infinite', animationDelay: '0.8s', transformOrigin: 'center'}} />
                      <circle r="8" fill="url(#gradBlue)" cx="48" cy="0" style={{animation: 'flowDown 2.5s linear infinite', animationDelay: '1.6s', transformOrigin: 'center'}} />
                      
                      {/* Magnetic Capture Cells - Size 2x (r=8) */}
                      <circle r="8" fill="url(#gradRed)" cx="0" cy="0" style={{animation: 'stickLeft 3s ease-in-out infinite', animationDelay: '0.2s'}} />
                      <circle r="8" fill="url(#gradOrange)" cx="0" cy="0" style={{animation: 'stickRight 3s ease-in-out infinite', animationDelay: '1.0s'}} />
                      <circle r="8" fill="url(#gradRed)" cx="0" cy="0" style={{animation: 'stickLeft 3s ease-in-out infinite', animationDelay: '1.8s'}} />
                      <circle r="8" fill="url(#gradOrange)" cx="0" cy="0" style={{animation: 'stickRight 3s ease-in-out infinite', animationDelay: '2.4s'}} />
                   </svg>
                   
                   {/* Dripping Drop */}
                   <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full animate-bounce opacity-80 z-0"></div>
                </div>
              </div>

              {/* Collection Tube - Enlarged to match column size */}
              <div className="relative w-16 h-32 mt-2 bg-white/80 border-4 border-comic-dark rounded-b-2xl flex flex-col justify-end overflow-hidden shadow-comic z-0">
                 
                 {/* Collected Balls (Visual) - Matching Size r=8 (16px width) */}
                 <div className="absolute bottom-2 w-full flex justify-center flex-wrap px-0.5 gap-0.5 z-10 opacity-90">
                    <div className="w-4 h-4 rounded-full bg-blue-500 border border-blue-600"></div>
                    <div className="w-4 h-4 rounded-full bg-blue-400 border border-blue-500"></div>
                    <div className="w-4 h-4 rounded-full bg-blue-600 border border-blue-700"></div>
                    <div className="w-4 h-4 rounded-full bg-blue-500 border border-blue-600"></div>
                    <div className="w-4 h-4 rounded-full bg-blue-400 border border-blue-500"></div>
                 </div>
                 
                 {/* Liquid Base */}
                 <div className="w-full bg-blue-200/50 absolute bottom-0 z-0" style={{animation: 'liquidLevel 4s infinite ease-in-out'}}></div>
              </div>

           </div>
        </div>

        {/* Decision Panel */}
        <div className="space-y-6">
          <div className="bg-yellow-50 p-6 rounded-3xl border-4 border-comic-dark shadow-comic">
             <h2 className="text-2xl font-black text-yellow-800 mb-2">Critical Choice!</h2>
             <p className="text-slate-800 font-bold">
               The magnet is holding the bead-labeled cells (red/orange). Where are the NK cells (blue)?
             </p>
          </div>

          <div className="space-y-4">
             {/* [UPDATED BUTTON] */}
             <Button 
               onClick={handleCollectFlowThrough}
               variant="success"
               fullWidth
               size="lg"
               className="h-24 text-left relative overflow-hidden group"
               disabled={isCollecting || showFailFeedback} // 禁用防止重复点击
             >
               <span className="relative z-10">
                 {isCollecting ? "Collecting..." : "Collect Flow-Through 💧"}
               </span>
               <span className="block text-sm font-normal opacity-90 relative z-10">
                 {isCollecting ? "Great job!" : "The liquid dripping out"}
               </span>
             </Button>

             <Button 
               onClick={handleCollectElute}
               variant="secondary"
               fullWidth
               size="lg"
               className="h-24 text-left opacity-80 hover:opacity-100"
               disabled={isCollecting || showFailFeedback}
             >
               <span>Flush Column 🗑️</span>
               <span className="block text-sm font-normal opacity-70">Push the plunger</span>
             </Button>
          </div>
        </div>

      </div>
    </div>
  );
};
