import { useEffect, useRef } from 'react';
import still from '../assets/liquid-still.webp';
import { registerStage } from '../liquid/stage';

const LiquidStage = ({ mode, className = '' }) => {
  const ref = useRef(null);

  useEffect(() => registerStage(ref.current, mode), [mode]);

  return (
    <div ref={ref} className={`liquid-stage ${className}`} aria-hidden="true">
      <img src={still} alt="" loading="lazy" className="liquid-still" />
    </div>
  );
};

export default LiquidStage;
