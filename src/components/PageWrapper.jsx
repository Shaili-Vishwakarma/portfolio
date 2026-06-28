import { motion } from 'framer-motion';

const variants = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.42, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:   { opacity: 0, y: -10, transition: { duration: 0.22 } },
};

export default function PageWrapper({ children }) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="show"
      exit="exit"
      className="page"
    >
      {children}
    </motion.div>
  );
}
