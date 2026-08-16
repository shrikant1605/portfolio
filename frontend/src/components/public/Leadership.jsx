import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { publicApi } from '../../api/endpoints';

const Leadership = () => {
  const [leadership, setLeadership] = useState([]);

  useEffect(() => {
    publicApi.getLeadership().then(res => setLeadership(res.data.sort((a,b) => a.displayOrder - b.displayOrder))).catch(console.error);
  }, []);

  if (leadership.length === 0) return null;

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold">Leadership & Extracurriculars</h2>
            <div className="h-px bg-border flex-1 max-w-sm"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map(item => (
              <div key={item.id} className="bg-surface border border-border p-6 rounded-xl hover:border-accent/30 transition-colors">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="font-bold text-lg text-primary">{item.organization}</h3>
                  <span className="text-xs font-mono text-muted whitespace-nowrap">{item.period}</span>
                </div>
                <h4 className="text-accent font-medium mb-3">{item.role}</h4>
                <p className="text-sm text-primary/70 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Leadership;
