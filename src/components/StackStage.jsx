import { useEffect, useRef } from 'react';
import still from '../assets/stack-still.webp';
import { registerStage } from '../three/stage';

const StackStage = ({ mode, className = '' }) => {
  const ref = useRef(null);

  useEffect(() => registerStage(ref.current, mode), [mode]);

  return (
    <div ref={ref} className={`stack-stage ${className}`} aria-hidden="true">
      <img src={still} alt="" loading="lazy" className="stack-still" />
    </div>
  );
};

export default StackStage;
