import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ChapterFooter from './ChapterFooter';

const pageVariants = {
  initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -16,
    filter: 'blur(4px)',
    transition: { duration: 0.24 },
  },
};

export default function PageWrapper({ children, hideFooter = false }) {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {children}
      {!hideFooter && <ChapterFooter />}
    </motion.div>
  );
}
