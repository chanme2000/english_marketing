import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, ChevronDown, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Information from './Information';

const ApplyRequest = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [gender, setGender] = useState(''); // 'Male', 'Female'
  const [origin, setOrigin] = useState(''); // 'Foreigner', 'Local'
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) return;
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#3d3939] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-6"
        >
          <div className="w-20 h-20 bg-[#74f0ff]/20 text-[#74f0ff] rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-bold text-white">신청 완료!</h2>
          <p className="text-white/60 leading-relaxed">
            성공적으로 접수되었습니다.<br />
            관리자 승인 후 참여가 확정됩니다.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="mt-8 px-12 py-3 border border-white/30 rounded-full text-white font-bold hover:bg-white/10 transition-all"
          >
            확인
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-[#3d3939] text-white pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-2xl">

          {/* Header Area */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl font-bold mb-6 text-[#74f0ff]">혜택 신청</h1>
            <p className="text-white/70 leading-relaxed font-light">
              본 프로그램에서 제공되는 혜택 참여는<br />
              관리자 승인 후 참여가 확정됩니다.
            </p>
          </motion.div>

          {/* Form Area */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-4">
              <input
                required
                type="text"
                placeholder="First Name"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-4 focus:outline-none focus:border-[#74f0ff]/50 placeholder:text-white/20 text-white transition-all"
              />
              <input
                type="text"
                placeholder="Middle Name"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-4 focus:outline-none focus:border-[#74f0ff]/50 placeholder:text-white/20 text-white transition-all"
              />
              <input
                required
                type="text"
                placeholder="Last Name"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-4 focus:outline-none focus:border-[#74f0ff]/50 placeholder:text-white/20 text-white transition-all"
              />
              <input
                required
                type="tel"
                placeholder="Mobile"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-4 focus:outline-none focus:border-[#74f0ff]/50 placeholder:text-white/20 text-white transition-all"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-4 focus:outline-none focus:border-[#74f0ff]/50 placeholder:text-white/20 text-white transition-all"
              />
            </div>

            {/* Selector Buttons */}
            <div className="grid grid-cols-4 gap-2 py-2">
              {[
                { label: 'Male', group: 'gender', active: gender === 'Male' },
                { label: 'Female', group: 'gender', active: gender === 'Female' },
                { label: 'Foreigner', group: 'origin', active: origin === 'Foreigner' },
                { label: 'Local', group: 'origin', active: origin === 'Local' }
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => btn.group === 'gender' ? setGender(btn.label) : setOrigin(btn.label)}
                  className={`py-3 rounded-md border transition-all text-sm font-light ${btn.active
                    ? 'bg-[#74f0ff]/20 border-[#74f0ff] text-[#74f0ff]'
                    : 'bg-white/5 border-white/10 text-white/40 hover:border-white/30'
                    }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Select Dropdown */}
            <div className="relative group">
              <select
                className="w-full bg-white/5 border border-white/10 rounded-md px-4 py-4 focus:outline-none focus:border-[#74f0ff]/50 text-white/40 font-light transition-all appearance-none cursor-pointer"
                required
              >
                <option value="" disabled selected>Participation path</option>
                <option value="SNS">SNS (Instagram, Facebook)</option>
                <option value="Search">Search Engine</option>
                <option value="Friend">Friend Recommendation</option>
                <option value="Other">Other</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">
                <ChevronDown size={20} />
              </div>
            </div>

            {/* Agreement Checkbox */}
            <div className="pt-6 pb-10">
              <label className="flex items-center space-x-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={agreed}
                    onChange={() => setAgreed(!agreed)}
                  />
                  <div className={`w-5 h-5 rounded-full border transition-all flex items-center justify-center ${agreed ? 'bg-white border-white' : 'border-white/30'}`}>
                    {agreed && <div className="w-2 h-2 rounded-full bg-[#3d3939]" />}
                  </div>
                </div>
                <span className="text-[14px] text-white/80 font-light select-none">
                  본인은 혜택 관련 약관을 확인하였으며, 이에 동의합니다.
                  <button
                    type="button"
                    onClick={() => setIsTermsModalOpen(true)}
                    className="text-white font-bold hover:underline ml-2 underline-offset-2"
                  >
                    혜택 관련 약관 보기
                  </button>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={agreed ? { scale: 1.02 } : {}}
              whileTap={agreed ? { scale: 0.98 } : {}}
              disabled={!agreed || isLoading}
              type="submit"
              className={`w-full py-4 rounded-lg border flex items-center justify-center font-bold transition-all text-lg ${agreed
                ? 'border-white text-[#74f0ff] hover:bg-white/5'
                : 'border-white/20 text-white/20 cursor-not-allowed'
                }`}
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-[#74f0ff]/30 border-t-[#74f0ff] rounded-full animate-spin" />
              ) : (
                <>신청완료 <ChevronRight className="ml-2" size={20} /></>
              )}
            </motion.button>
          </form>
        </div>
      </div>

      {/* Terms Modal */}
      <Information
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
      />
    </>
  );
};

export default ApplyRequest;
