import { useEffect, useRef } from 'react';
import black from '../assets/liquid-black.webp';
import white from '../assets/liquid-white.webp';
import { registerStage } from '../liquid/stage';

const LiquidStage = ({ mode, className = '' }) => {
  const ref = useRef(null);

  useEffect(() => registerStage(ref.current, mode), [mode]);

  return (
    <div ref={ref} className={`liquid-stage ${className}`} aria-hidden="true">
      {/* Black liquid on white sections, white liquid on black ones. */}
      <img src={mode === 'work' || mode === 'experience' ? black : white} alt="" loading="lazy" className="liquid-still" />
    </div>
  );
};

export default LiquidStage;
