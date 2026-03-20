import Hero from '../components/sections/Hero';
import Program from '../components/sections/Program';
import Benefit from '../components/sections/Benefit';

const Landing = () => {
  return (
    <div className="flex flex-col">
      <Hero />
      <Program />
      <Benefit />
    </div>
  );
};

export default Landing;
