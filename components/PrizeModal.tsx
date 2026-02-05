
import React from 'react';
import { Prize } from '../types';
import { MODAL_TEXT } from '../modalConfig';

interface PrizeModalProps {
  prize: Prize;
  onClose: () => void;
  aiMessage?: string;
}

const PrizeModal: React.FC<PrizeModalProps> = ({ prize, onClose, aiMessage }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-[2.5rem] w-full max-w-[320px] overflow-hidden relative shadow-2xl animate-pop-in">
        
        {/* Celebration Header */}
        <div className="bg-pink-600 pt-8 pb-12 text-center relative">
          <h3 className="text-white text-3xl font-black uppercase italic tracking-tighter drop-shadow-md">
            {MODAL_TEXT.headerTitle}
          </h3>
          <div className="absolute bottom-0 left-0 w-full h-6 bg-white rounded-t-[100%]"></div>
        </div>

        <div className="px-8 pb-8 pt-2 flex flex-col items-center text-center">
          {/* Ảnh sản phẩm trong Modal */}
          <div className="w-32 h-32 bg-pink-50 rounded-2xl flex items-center justify-center mb-4 shadow-inner overflow-hidden border-2 border-pink-100">
            {prize.image ? (
              <img src={prize.image} alt={prize.label} className="w-full h-full object-contain p-2" />
            ) : (
              <span className="text-6xl">{prize.icon}</span>
            )}
          </div>
          
          <p className="text-pink-400 text-sm font-bold uppercase tracking-widest mb-1">
            {MODAL_TEXT.wonLabel}
          </p>
          <h4 className="text-pink-600 text-2xl font-black uppercase mb-4 leading-tight">
            {prize.label} <br/> 
            <span className="text-pink-700 text-3xl">{prize.subLabel}</span>
          </h4>

          <div className="w-full h-px bg-pink-100 mb-4"></div>

          {/* Lời chúc từ AI hoặc mặc định */}
          <div className="bg-pink-50 p-4 rounded-2xl mb-4 text-sm italic text-pink-600 font-semibold leading-relaxed w-full min-h-[60px] flex items-center justify-center">
            {aiMessage ? (
               `"${aiMessage}"`
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="w-4 h-4 border-2 border-pink-200 border-t-pink-500 rounded-full animate-spin"></div>
                <span className="text-[10px] uppercase opacity-50 not-italic">Đang soạn lời chúc...</span>
              </div>
            )}
          </div>

          {/* Ghi chú liên hệ (Chỉnh sửa trong modalConfig.ts) */}
          <div className="mb-6 px-2 w-full">
            <p className="text-pink-700 text-[13px] font-bold bg-yellow-50 py-2.5 px-3 rounded-xl border border-yellow-200 shadow-sm animate-pulse">
              {MODAL_TEXT.contactNote}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full py-4 bg-pink-600 text-white rounded-2xl text-lg font-black uppercase shadow-[0_5px_0_rgb(157,23,77)] active:translate-y-1 active:shadow-none transition-all"
          >
            {MODAL_TEXT.buttonText}
          </button>
        </div>

        <div className="absolute top-4 left-4 text-xl opacity-50">✨</div>
        <div className="absolute top-6 right-6 text-xl opacity-50">🎉</div>
      </div>

      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pop-in { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.2s ease-out; }
        .animate-pop-in { animation: pop-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
      `}</style>
    </div>
  );
};

export default PrizeModal;
