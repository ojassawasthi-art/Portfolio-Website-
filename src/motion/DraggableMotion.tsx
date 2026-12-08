import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface DraggableMotionProps {
  children: ReactNode;
  rot: number;
  className?: string;
  snapToOrigin?: boolean;
  onFastShake?: () => void;
}

export function DraggableMotion({
  children,
  rot,
  className = '',
  snapToOrigin = false,
  onFastShake,
}: DraggableMotionProps) {
  return (
    <motion.div
      drag
      dragSnapToOrigin={snapToOrigin}
      dragElastic={snapToOrigin ? 0.25 : 0.18}
      dragMomentum={!snapToOrigin}
      dragConstraints={
        snapToOrigin ? undefined : { left: -120, right: 120, top: -90, bottom: 90 }
      }
      whileHover={snapToOrigin ? undefined : { scale: 1.09, rotate: rot > 0 ? rot + 3 : rot - 3 }}
      whileTap={snapToOrigin ? undefined : { scale: 0.94 }}
      onDragEnd={
        onFastShake
          ? (_, info) => {
              const speed = Math.hypot(info.velocity.x, info.velocity.y);
              if (speed > 420) onFastShake();
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
