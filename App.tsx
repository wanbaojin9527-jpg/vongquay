
import React, { useState, useCallback, useEffect } from 'react';
import Wheel from './components/Wheel';
import { PRIZES, COLORS } from './constants';
import { Prize } from './types';
import PrizeModal from './components/PrizeModal';
import { MODAL_TEXT } from './modalConfig';
import { GoogleGenAI } from "@google/genai";

const STORAGE_KEY = 'concung_lucky_spin_used';

const App: React.FC = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winningPrize, setWinningPrize] = useState<Prize | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [aiMessage, setAiMessage] = useState<string>('');
  const [hasSpun, setHasSpun] = useState<boolean>(false);

  // Kiểm tra xem thiết bị này đã quay chưa khi ứng dụng khởi chạy
  useEffect(() => {
    const used = localStorage.getItem(STORAGE_KEY);
    if (used) {
      setHasSpun(true);
    }
  }, []);

  const generateCongratulation = async (prize: Prize) => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Bạn là nhân viên tại Con Cưng. Hãy viết một lời chúc cực kỳ ngắn gọn (dưới 15 từ), dễ thương cho khách hàng vừa trúng: ${prize.label} ${prize.subLabel || ''}.`
      });
      setAiMessage(response.text || `Chúc mừng ba mẹ đã trúng ${prize.label}!`);
    } catch (e) {
      setAiMessage(`Chúc mừng ba mẹ đã trúng ${prize.label}!`);
    }
  };

  const handleSpin = useCallback(() => {
    if (isSpinning || hasSpun) return;

    setIsSpinning(true);
    setWinningPrize(null);
    setAiMessage('');

    // TỶ LỆ TRÚNG THEO PRODUCT_DATA
// 0 → Nồi chiên
// 1 → Chúc bạn may mắn (đã tắt)
// 2 → Xe đạp
// 3 → Máy xay
// 4 → Máy hút bụi
// 5 → Xe ô tô điện

const weights = [
  20, // Nồi chiên
  0,  // Chúc bạn may mắn ❌ 0%
  20, // Xe đạp
  20, // Máy xay
  20, // Máy hút bụi
  20  // Xe ô tô điện
];

const total = weights.reduce((a, b) => a + b, 0);
let rand = Math.random() * total;

let prizeIndex = 0;

for (let i = 0; i < weights.length; i++) {
  rand -= weights[i];
  if (rand <= 0) {
    prizeIndex = i;
    break;
  }
}

    const selectedPrize = PRIZES[prizeIndex];

    const segmentAngle = 360 / PRIZES.length;
    const extraSpins = (10 + Math.floor(Math.random() * 5)) * 360;
    
    const stopAngle = 360 - (prizeIndex * segmentAngle) - (segmentAngle / 2);
    const currentRotationBase = Math.ceil(rotation / 360) * 360;
    const targetRotation = currentRotationBase + extraSpins + stopAngle;

    setRotation(targetRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setWinningPrize(selectedPrize);
      setHasSpun(true);
      // Lưu vào localStorage để chặn lần quay sau
      localStorage.setItem(STORAGE_KEY, 'true');
      
      generateCongratulation(selectedPrize);
      setShowModal(true);
    }, 5000);
  }, [isSpinning, hasSpun, rotation]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-between py-6 px-4 text-white overflow-hidden select-none" 
         style={{ backgroundColor: COLORS.bg }}>
      
      {/* Header section */}
      <div className="w-full flex flex-col items-center z-20">
        <div className="bg-white px-6 py-2 rounded-full shadow-xl mb-4 transform scale-90 sm:scale-100">
            <h1 className="text-pink-600 font-black italic text-2xl tracking-tighter">
                concung<span className="text-pink-400">.com</span>
            </h1>
        </div>

        <div className="text-center space-y-0 px-2">
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight drop-shadow-lg leading-tight">
            Vòng Quay
          </h2>
          <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-yellow-300 drop-shadow-lg leading-tight">
            May Mắn
          </h2>
          <div className="inline-block mt-2 px-4 py-1 bg-pink-700/30 rounded-full backdrop-blur-sm">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest opacity-90">
                Quà nào cũng thích
            </p>
          </div>
        </div>
      </div>

      {/* Wheel Section */}
      <div className="relative w-full flex-1 flex items-center justify-center max-h-[60vh] my-4">
        <div className="w-full max-w-[min(85vw,400px)] aspect-square relative">
          <Wheel rotation={rotation} prizes={PRIZES} isSpinning={isSpinning} />
          <div className="absolute -top-4 -left-4 text-2xl animate-pulse">✨</div>
          <div className="absolute -bottom-4 -right-4 text-2xl animate-pulse" style={{ animationDelay: '0.5s' }}>✨</div>
        </div>
      </div>

      {/* Button Section */}
      <div className="w-full max-w-sm px-4 pb-4 z-20">
        <button
          onClick={handleSpin}
          disabled={isSpinning || hasSpun}
          className={`group relative w-full py-4 rounded-2xl text-2xl font-black uppercase shadow-[0_10px_0_rgb(190,24,93)] transition-all active:translate-y-1 active:shadow-[0_5px_0_rgb(190,24,93)] ${
            (isSpinning || hasSpun)
              ? 'bg-pink-300 text-pink-100 cursor-not-allowed shadow-none translate-y-2' 
              : 'bg-white text-pink-600 hover:bg-pink-50'
          }`}
        >
          {isSpinning ? 'Đang quay...' : (hasSpun ? MODAL_TEXT.alreadySpunButton : (
            <>
              <span className="relative z-10">Quay Ngay</span>
              <div className="absolute inset-0 bg-white/20 rounded-2xl animate-ping group-hover:hidden pointer-events-none opacity-50"></div>
            </>
          ))}
        </button>
        <p className="text-center text-[10px] uppercase font-bold mt-4 opacity-60 tracking-widest">
          {hasSpun ? MODAL_TEXT.alreadySpunMessage : 'Cơ hội trúng giải thưởng 5 triệu đồng'}
        </p>
      </div>

      {/* Prize Modal */}
      {showModal && winningPrize && (
        <PrizeModal 
          prize={winningPrize} 
          onClose={() => setShowModal(false)} 
          aiMessage={aiMessage}
        />
      )}

      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[40%] bg-pink-400 rounded-full blur-[100px] opacity-30"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[50%] bg-pink-300 rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      </div>
    </div>
  );
};

export default App;
