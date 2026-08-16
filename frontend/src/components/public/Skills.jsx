import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { publicApi } from '../../api/endpoints';

const Skills = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    publicApi.getSkills().then(res => setSkills(res.data)).catch(console.error);
  }, []);

  const categories = ['LANGUAGE', 'FRAMEWORK', 'DATABASE', 'TOOL'];

  return (
    <section id="skills" className="py-24 bg-surface/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold">Technical Skills</h2>
            <div className="h-px bg-border flex-1 max-w-sm"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((cat, idx) => {
              const catSkills = skills.filter(s => s.category === cat).sort((a,b) => a.displayOrder - b.displayOrder);
              if (catSkills.length === 0) return null;
              
              return (
                <div key={cat} className="bg-surface border border-border rounded-xl p-6">
                  <h3 className="text-lg font-bold mb-6 capitalize text-primary flex items-center gap-2">
                    <span className="text-accent text-sm">0{idx + 1}.</span> {cat.toLowerCase()}s
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {catSkills.map(skill => (
                      <span 
                        key={skill.id} 
                        className="px-3 py-1.5 bg-elevated border border-border rounded-md text-sm font-mono text-muted hover:text-accent hover:border-accent/50 transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
