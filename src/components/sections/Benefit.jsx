import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Benefit = () => {
  const benefitCards = [
    {
      title: "혜택 유형",
      content: [
        "시기 및 운영 정책에 따라 선택적으로 제공됩니다.",
        "—",
        "내부 기준에 따른 소정의 참여 감사 혜택으로 프로그램 운영 중 제공되는 비정기 혜택입니다.",
        "—",
        "※ 모든 혜택은 현금 지급이 아닌 방식으로 제공될 수 있습니다."
      ]
    },
    {
      title: "제공 기준",
      content: [
        "프로그램 참여 및 정보 공유 완료 여부",
        "운영 정책 및 제공 가능 시점",
        "내부 기준 충족 여부",
        "—",
        "혜택 제공 여부는 개별 상황에 따라 달라질 수 있으며,",
        "모든 참여자에게 동일하게 제공되지 않을 수 있습니다."
      ]
    },
    {
      title: "꼭 알아두세요",
      content: [
        "본 프로그램 참여는 자율적 선택 사항이며 혜택은 참여에 대한 보상이나 대가의 개념이 아닙니다.",
        "혜택 제공을 이유로 교육 서비스 이용을 유도하거나 제한하지 않습니다.",
        "프로그램은 언제든 변경되거나 종료될 수 있습니다."
      ]
    }
  ];

  return (
    <div id="benefit" className="flex flex-col">
      {/* Top Section: Dark Sidebar Style Area */}
      <section className="py-24 bg-[#3d3939] text-white overflow-hidden">
        <div className="container mx-auto px-6 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-[#58ccff]">혜택안내</h2>
            <div className="space-y-4 max-w-4xl">
              <p className="text-lg md:text-xl font-[200] leading-relaxed">
                본 프로그램은 정보 공유에 대한 감사의 의미로 제공되는<br />
                <span className='font-[500]'>선택형 혜택 프로그램</span>입니다.
              </p>
              <p className="text-lg md:text-xl font-[200] leading-relaxed">
                프로그램에 참여 함으로 향 후 교육 서비스, 수업 이용, 유학 · 입학 조건 등에<br />
                <span className='font-[500]'>직접적 또는 간접적으로 어떠한 영향도 미치지 않습니다.</span>
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefitCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-8 text-slate-800 shadow-xl min-h-[400px]"
              >
                <h3 className="text-xl font-bold mb-8">{card.title}</h3>
                <div className="space-y-4 text-sm md:text-base text-slate-600 leading-relaxed">
                  {card.content.map((line, lIdx) => (
                    <p key={lIdx}>{line}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Section: Mint Highlight Area */}
      <section className="py-24 bg-[#74f0ff] overflow-hidden">
        <div className="container mx-auto px-6 lg:px-20">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/3"
            >
              <h2 className="text-5xl md:text-6xl font-medium text-slate-800 leading-tight">
                이런<br />
                점이 편하실 수<br />
                있어요
              </h2>
            </motion.div>

            <div className="flex-grow flex flex-wrap justify-center gap-8 lg:gap-12">
              {[
                "강요 없는\n참여 구조",
                "참여하지\n않아도\n불이익 없음",
                "정보 공유\n참여자가\n직접 선택"
              ].map((text, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="w-40 h-40 md:w-56 md:h-56 rounded-full border-10 border-white/40 bg-transparent flex items-center justify-center text-center p-6"
                >
                  <span className="text-lg md:text-2xl font-bold text-slate-800 whitespace-pre-line leading-tight">
                    {text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-8">
            <Link
              to="/apply"
              className="bg-transparent border-2 border-slate-800 rounded-lg px-10 py-3 text-slate-800 font-bold flex items-center hover:bg-slate-800 hover:text-[#74f0ff] transition-all"
            >
              신청하기 <ChevronRight size={20} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Benefit;
