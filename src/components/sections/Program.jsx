import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

// Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const Program = () => {
  const images = [
    { src: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800', alt: 'program 1' },
    { src: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800', alt: 'program 2' },
    { src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800', alt: 'program 3' },
    { src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800', alt: 'program 4' },
    { src: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800', alt: 'program 5' },
    { src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800', alt: 'program 6' },
  ];

  return (
    <section id="program" className="py-32 bg-[#efefef]">
      <div className="container mx-auto px-6 lg:px-20">

        {/* Top Header Section */}
        <div className="flex flex-col lg:flex-row items-start justify-start mb-16 gap-8 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-shrink-0 lg:w-1/4"
          >
            <h2 className="text-3xl font-bold text-slate-800 leading-tight">
              프로그램<br />참여 안내
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-grow max-w-3xl"
          >
            <p className="text-[1.1rem] text-slate-700 leading-relaxed font-medium font-[200]">
              본 프로그램 참여 여부는 수업 배정, 레벨 테스트 결과,<br />
              <span className="font-[800]">유학 · 입학 · 교육 서비스 이용 조건에 어떠한 영향도 미치지 않습니다.</span><br />
              참여는 전적으로 자율이며, 언제든 중단할 수 있습니다.
            </p>
          </motion.div>
        </div>

        {/* Swiper Slider Area */}
        <div className="mb-24 relative">
          <div className="flex items-center space-x-4 mb-8">
            <button className="swiper-button-prev-custom w-10 h-10 rounded-full border border-slate-400 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer">
              <ChevronLeft size={20} />
            </button>
            <button className="swiper-button-next-custom w-10 h-10 rounded-full border border-slate-400 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer">
              <ChevronRight size={20} />
            </button>
          </div>

          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1.2}
            navigation={{
              prevEl: '.swiper-button-prev-custom',
              nextEl: '.swiper-button-next-custom',
            }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3 },
            }}
            className="w-full"
          >
            {images.map((img, idx) => (
              <SwiperSlide key={idx}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="aspect-[16/10] rounded-2xl overflow-hidden shadow-lg"
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h3 className="text-3xl md:text-4xl text-slate-700 leading-snug mb-2">
              경험이나 정보를 공유하는 데 부담이 없는 분
            </h3>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-700 leading-snug mb-2">
              주변에 교육 · 유학 정보를 묻는 지인이 있는 분
            </h3>
            <h3 className="text-3xl md:text-4xl text-slate-700 leading-snug">
              강요 없는 참여 프로그램을 원하시는 분
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right"
          >
            <h4 className="text-2xl font-bold text-slate-800 mb-8">
              이런 분께<br />적합해요
            </h4>
            <Link
              to="/apply"
              className="inline-flex items-center text-slate-600 font-bold hover:text-black transition-colors"
            >
              참여하기 <ArrowRight size={18} className="ml-2" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Program;
