import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: 'words' | 'letters';
  direction?: 'top' | 'bottom';
}

export function BlurText({
  text,
  delay = 100,
  className = '',
  animateBy = 'words',
  direction = 'top',
}: BlurTextProps) {
  // Split by newline first to keep them intact, then split by words or letters
  const elements = animateBy === 'words' 
    ? text.split(/(\n| )/)
    : text.split(/(\n)/);
    
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: delay / 1000 },
    },
  };

  const defaultAnimations = {
    hidden: {
      filter: 'blur(10px)',
      opacity: 0,
      y: direction === 'top' ? -20 : 20,
    },
    visible: {
      filter: 'blur(0px)',
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={`flex flex-wrap ${className}`}
      variants={container}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {elements.map((element, index) => {
        if (element === '\n') {
          return <br key={index} className="w-full" />;
        }
        if (element === '' || element === ' ') return null;
        
        return (
          <motion.span
            variants={defaultAnimations}
            key={index}
            className="inline-block"
            style={{ marginRight: animateBy === 'words' ? '0.25em' : '0' }}
          >
            {element}
          </motion.span>
        );
      })}
    </motion.div>
  );
}
