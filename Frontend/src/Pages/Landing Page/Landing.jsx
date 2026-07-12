import React from 'react';
import Hero from './component/Hero';
import Transform from './component/Transform';
import CaseStudy from './component/CaseStudy';
import Team from './component/Team';
import Contact from './component/Contact';

const Landing = () => {
  return (
    <div>
      <Hero />
      <Transform />
      <CaseStudy />
      <Team />
      <Contact />
    </div>
  );
};

export default Landing;
