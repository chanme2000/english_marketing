import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroBg from '../../assets/hero-bg.jpg';

const Hero = () => {
  return (
    <div className="relative" style={{ clipPath: 'inset(0)' }}>
      {/* Fixed Background Layer (Limited to Hero area) */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundAttachment: 'fixed'
        }}
      />

      {/* Section 1: Top Typography (100vh) */}
      <section className="relative z-10 h-screen flex flex-col items-start justify-center overflow-hidden">
        <div className="select-none pointer-events-none px-6 md:px-12 lg:px-20 mt-[-15vh] md:mt-[-30vh]">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-8xl lg:text-[12rem] font-black tracking-tighter sm:tracking-tighter opacity-80"
            style={{
              color: 'white',
              fontWeight: '100',
            }}
          >
            STUDY ABROAD
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl sm:text-6xl md:text-8xl lg:text-[12rem] font-black tracking-tighter sm:tracking-tighter opacity-80 leading-[0.8] ml-4 sm:ml-20 md:ml-[10rem]"
            style={{
              color: 'white',
              fontWeight: '500',
            }}
          >
            ENGLISH CLASS
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-4xl sm:text-6xl md:text-8xl lg:text-[12rem] font-black tracking-tighter sm:tracking-tighter opacity-80 leading-[0.8]"
            style={{
              color: 'white',
              fontWeight: '100',
            }}
          >
            LANGUAGES
          </motion.h2>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/70 border-4 border-white/50 rounded-full p-2"
        >
          <span className="text-[10px] mb-2">&nbsp;</span>
          <div className="w-[1px] h-6 bg-white/50" />
          <span className="text-lg mt-1">↓</span>
        </motion.div>
      </section>

      {/* Section 2: Bottom Content (100vh) */}
      <section className="relative z-10 h-screen flex flex-col justify-end pb-20 md:pb-32 bg-black/40 backdrop-blur-[2px]">
        <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-end justify-between">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-8 lg:text-[5rem]">
                <span className='font-[100]'>경험과 정보를 <br /> 나누고<br /></span>
                소소한 혜택을 받는 <br /> 참여 프로그램
              </h1>
              <p className="text-sm md:text-base text-white/80 font-medium leading-relaxed max-w-lg lg:text-[1.4rem]">
                본 프로그램은 교육 · 수업 · 유학 서비스와 별도로 운영되는<br className="hidden md:block" />
                정보 공유기반 참여형 프로그램입니다.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 md:mt-0"
          >
            <Link
              to="/apply"
              className="group relative flex items-center justify-center w-32 h-32 md:w-40 md:h-40 rounded-full border-5 border-white/30 text-white font-bold hover:bg-white hover:text-black transition-all duration-500 overflow-hidden"
            >
              <span className="z-10 text-center leading-tight md:text-[1.2rem]">
                혜택<br />보기
              </span>
              <div className="absolute inset-0 bg-white scale-0 group-hover:scale-100 transition-transform duration-500 origin-center rounded-full" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
