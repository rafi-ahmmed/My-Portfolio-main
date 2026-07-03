'use client';
import { ReactTyped } from 'react-typed';

const AnimatedIntro = () => {
   return (
      <h2 className="text-4xl md:text-3xl lg:text-4xl font-extrabold mt-4 mb-6 text-foreground leading-tight">
         <span>a</span>{' '}
         <ReactTyped
            className="text-amber-500 uppercase"
            strings={[
               'Frontend Developer',
               'Full Stack Developer',
               'Web developer',
            ]}
            typeSpeed={60}
            backSpeed={40}
            loop
         />
      </h2>
   );
};

export default AnimatedIntro;
