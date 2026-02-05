
import React from 'react';
import { Prize } from '../types';
import { COLORS } from '../constants';

interface WheelProps {
  rotation: number;
  prizes: Prize[];
  isSpinning: boolean;
}

const Wheel: React.FC<WheelProps> = ({ rotation, prizes, isSpinning }) => {
  const segmentAngle = 360 / prizes.length;

  return (
    <div className="relative w-full h-full flex items-center justify-center drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
      {/* Pointer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-40">
        <svg width="46" height="52" viewBox="0 0 46 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
          <path d="M23 52L45.5167 0.25H0.483337L23 52Z" fill="#FFD700" />
          <path d="M23 42L38 4L8 4L23 42Z" fill="#FACC15" />
        </svg>
      </div>

      {/* Main Wheel Ring */}
      <div 
        className="w-full h-full rounded-full relative shadow-[inset_0_0_20px_rgba(0,0,0,0.2)] overflow-hidden border-[10px] border-white ring-8 ring-pink-500/50"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: isSpinning ? 'transform 5s cubic-bezier(0.1, 0, 0.1, 1)' : 'none'
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {prizes.map((prize, i) => {
            const startAngle = i * segmentAngle;
            const endAngle = (i + 1) * segmentAngle;
            
            const startRad = (startAngle * Math.PI) / 180;
            const endRad = (endAngle * Math.PI) / 180;
            
            const x1 = 50 + 50 * Math.cos(startRad);
            const y1 = 50 + 50 * Math.sin(startRad);
            const x2 = 50 + 50 * Math.cos(endRad);
            const y2 = 50 + 50 * Math.sin(endRad);

            const midAngle = startAngle + segmentAngle / 2;
            const midRad = (midAngle * Math.PI) / 180;
            const contentRadius = 30;
            const tx = 50 + contentRadius * Math.cos(midRad);
            const ty = 50 + contentRadius * Math.sin(midRad);

            return (
              <g key={prize.id}>
                <path
                  d={`M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`}
                  fill={prize.color}
                  stroke="rgba(237, 27, 107, 0.1)"
                  strokeWidth="0.5"
                />
                
                <g transform={`translate(${tx}, ${ty}) rotate(${midAngle + 90})`}>
                  {/* Hiển thị ảnh nếu có, nếu không thì hiện icon emoji */}
                  {prize.image ? (
                    <image
                      href={prize.image}
                      x="-7"
                      y="-17"
                      width="14"
                      height="14"
                      preserveAspectRatio="xMidYMid slice"
                    />
                  ) : (
                    <text y="-10" textAnchor="middle" fontSize="7">{prize.icon}</text>
                  )}
                  
                  <text 
                    y="3" 
                    textAnchor="middle" 
                    fontSize="2.8" 
                    className="fill-current uppercase" 
                    style={{ fill: prize.textColor, fontWeight: 800, letterSpacing: '0.02em' }}
                  >
                    {prize.label}
                  </text>
                  {prize.subLabel && (
                    <text 
                      y="7.5" 
                      textAnchor="middle" 
                      fontSize="3.8" 
                      className="fill-current uppercase" 
                      style={{ fill: prize.textColor, fontWeight: 900 }}
                    >
                      {prize.subLabel}
                    </text>
                  )}
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
        <div className="w-[24%] h-[24%] bg-white rounded-full border-4 border-pink-500 shadow-xl flex items-center justify-center p-1">
            <div className="bg-pink-600 w-full h-full rounded-full flex flex-col items-center justify-center border-2 border-white/50">
                <span className="text-white font-black italic text-[8px] leading-none">concung</span>
                <span className="text-pink-200 text-[6px] font-bold">.com</span>
            </div>
        </div>
      </div>
      
      <div className="absolute inset-[-12px] rounded-full border-[2px] border-dashed border-white/30 animate-[spin_20s_linear_infinite]"></div>
    </div>
  );
};

export default Wheel;
