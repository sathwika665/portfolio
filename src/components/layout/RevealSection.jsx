import { motion } from 'framer-motion';

export const RevealSection = ({ children, id, className, ariaLabel }) => (
    <motion.section
        id={id}
        className={className}
        aria-label={ariaLabel}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
    >
        {children}
    </motion.section>
);
