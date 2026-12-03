'use client';

import { motion } from 'motion/react';

const ContainerLayout = ({ children, bg = '', id = '', className = '' }) => {
   return (
      <section
         id={id}
         className={`${bg} px-5 py-12 md:px-6 md:py-16 lg:py-22 ${className}`}
      >
         <motion.div
            className="mx-auto max-w-7xl"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
               once: true,
               amount: 0.08,
            }}
            transition={{
               duration: 0.65,
               ease: [0.22, 1, 0.36, 1],
            }}
         >
            {children}
         </motion.div>
      </section>
   );
};

export default ContainerLayout;
