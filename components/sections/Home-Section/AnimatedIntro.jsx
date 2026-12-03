'use client';

import { ReactTyped } from 'react-typed';

const AnimatedIntro = () => {
   return (
      <h2 className="mt-2 mb-5 text-xl font-extrabold leading-tight text-foreground md:text-2xl lg:text-3xl">
         <span className="text-slate-600 dark:text-slate-300">a </span>
         <ReactTyped
            className="text-brand-gradient uppercase tracking-wide"
            strings={[
               'Full Stack Developer',
               "Backend Developer",
               'Frontend Developer',
               'Web Developer',
            ]}
            typeSpeed={60}
            backSpeed={40}
            loop
         />
      </h2>
   );
};

export default AnimatedIntro;
