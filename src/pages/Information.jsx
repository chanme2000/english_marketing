import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Information = ({ isOpen, onClose }) => {
  const terms = [
    {
      id: "제1조 (혜택의 성격)",
      content: "본 프로그램에서 제공되는 혜택은 참여에 대한 감사의 표시로 제공되는 선택적 혜택이며, 금전적 보상, 대가, 수수료 또는 지급을 의미하지 않습니다."
    },
    {
      id: "제2조 (혜택 제공의 비보장성)",
      content: "혜택은 프로그램 운영 상황 및 내부 기준에 따라 선택적으로 제공될 수 있으며, 모든 참여자에게 동일하게 제공됨을 보장하지 않습니다."
    },
    {
      id: "제3조 (교육 서비스와의 분리)",
      content: "본 프로그램 및 혜택은 수업, 레벨 테스트, 유학 · 입학 · 교육 서비스 이용 조건과 어떠한 직접적 · 간접적 연관도 갖지 않습니다."
    },
    {
      id: "제4조 (혜택 제공 방식)",
      content: "혜택은 현금 지급이 아닌 방식으로 제공될 수 있으며, 제공 방식, 내용, 시점은 운영 정책에 따라 변경될 수 있습니다."
    },
    {
      id: "제5조 (혜택 변경 및 종료)",
      content: "운영자는 사전 고지 없이 혜택의 내용, 제공 기준, 제공 여부를 변경하거나 종료할 수 있습니다."
    },
    {
      id: "제6조 (참여의 자율성)",
      content: "프로그램 참여 여부는 전적으로 참여자의 선택이며, 참여하지 않거나 중단하더라도 어떠한 불이익도 발생하지 않습니다."
    },
    {
      id: "제7조 (책임의 제한)",
      content: "혜택 미제공, 변경 또는 종료로 인하여 발생하는 어떠한 기대 손실에 대해서도 운영자는 책임을 지지 않습니다."
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl max-h-[85vh] bg-[#3d3939] border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 md:p-10 border-b border-white/10 flex items-center justify-between bg-[#3d3939]">
              <h2 className="text-2xl md:text-3xl font-bold text-[#74f0ff]">혜택 관련 약관 안내</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all"
              >
                <X size={28} />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-grow overflow-y-auto p-6 md:p-10 space-y-10 custom-scrollbar">
              {terms.map((item, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-lg font-bold text-white/90">{item.id}</h3>
                  <p className="text-[15px] md:text-[16px] text-white/70 leading-relaxed font-light">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-6 md:p-8 border-t border-white/10 bg-[#3d3939] flex justify-center">
              <button
                onClick={onClose}
                className="px-12 py-3 bg-[#74f0ff] text-[#3d3939] rounded-full font-bold hover:scale-105 transition-all shadow-[0_0_20px_rgba(116,240,255,0.2)]"
              >
                닫기
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Information;
