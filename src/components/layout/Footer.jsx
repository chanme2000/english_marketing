import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black/90 text-white/80 py-20 border-t border-white/5 mt-[-1px]">
      <div className="container mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">

          {/* Logo & Info Section */}
          <div className="md:col-span-5 flex flex-col space-y-8">
            <Link to="/" className="text-3xl font-bold tracking-tight text-white">
              DKMH
            </Link>
            <div className="space-y-4 text-[15px] leading-relaxed">
              <p className='font-bold'>
                DKMH는 개인의 성장을 지원하고 경험을 공유하는<br />
                창의적인 영어 교육 참여 프로그램을 운영합니다.
              </p>
              <div className="space-y-1">
                <p>주식회사 디케이엠에이치 | 대표이사 : 홍길동</p>
                <p>사업자등록번호 : 000-00-00000 | 통신판매업신고 : 제2026-서울-0000호</p>
                <p>서울특별시 강남구 테헤란로 000, 00층</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col space-y-6">
            <h4 className="text-white font-bold text-lg">Menu</h4>
            <ul className="space-y-3 text-[15px]">
              <li><Link to="/" className="hover:text-white transition-colors">프로그램소개</Link></li>
              <li><Link to="/#program" className="hover:text-white transition-colors">참여방법</Link></li>
              <li><Link to="/#benefit" className="hover:text-white transition-colors">혜택안내</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">이용약관</Link></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4 flex flex-col space-y-6">
            <h4 className="text-white font-bold text-lg">Contact Us</h4>
            <div className="space-y-4 text-[15px]">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-white/50" />
                <span>support@dkmh.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-white/50" />
                <span>02-1234-5678 (평일 10:00 - 17:00)</span>
              </div>
            </div>
            <div className="flex items-center space-x-4 pt-4">
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Instagram size={20} className="text-white" />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Facebook size={20} className="text-white" />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                <Youtube size={20} className="text-white" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/30 flex flex-col md:flex-row justify-between items-center gap-4 text-[13px] text-white/60">
          <p>© 2026 DKMH. All rights reserved.</p>
          <div className="flex space-x-6">
            <button className="hover:text-white transition-colors">개인정보처리방침</button>
            <button className="hover:text-white transition-colors">이메일무단수집거부</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
