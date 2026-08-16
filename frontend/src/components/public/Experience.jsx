import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { publicApi } from '../../api/endpoints';

const Experience = () => {
  const [experience, setExperience] = useState([]);

  useEffect(() => {
    publicApi.getExperience().then(res => setExperience(res.data.sort((a,b) => a.displayOrder - b.displayOrder))).catch(console.error);
  }, []);

  if (experience.length === 0) return null;

  return (
    <section id="experience" className="py-24 bg-surface/30">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl font-bold">Experience</h2>
            <div className="h-px bg-border flex-1"></div>
          </div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
            {experience.map((exp, idx) => (
              <div key={exp.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                
                <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-accent bg-background shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_10px_rgba(0,212,170,0.2)] z-10"></div>
                
                <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.5rem)] p-6 rounded-xl border border-border bg-surface hover:border-accent/30 transition-colors shadow-lg">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                    <h3 className="font-bold text-xl text-primary">{exp.role}</h3>
                    <span className="text-sm font-mono text-accent bg-accent/10 px-3 py-1 rounded-full w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <h4 className="text-lg font-medium text-muted mb-4">{exp.company}</h4>
                  <ul className="space-y-2">
                    {exp.descriptions.map((desc, i) => (
                      <li key={i} className="text-primary/70 text-sm flex gap-3">
                        <span className="text-accent mt-1">▹</span>
                        <span className="leading-relaxed">{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
