import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold">About Me</h2>
            <div className="h-px bg-border flex-1 max-w-sm"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="text-muted leading-relaxed space-y-6 text-lg">
              <p>
                Final-year B.Tech Computer Engineering student at MIT Academy of Engineering, Pune (graduating 2027).
              </p>
              <p>
                I specialize in building robust backend systems with <strong className="text-primary font-medium">Java and Spring Boot</strong>. I am passionate about clean architecture, secure authentication, and managing real data efficiently.
              </p>
              <p>
                When I'm not writing code, I'm usually exploring new system design patterns or contributing to open-source communities.
              </p>
            </div>

            <div className="bg-surface border border-border rounded-xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-accent/10 rounded-lg text-accent">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold">Education</h3>
              </div>
              
              <div className="space-y-4 relative">
                <div className="absolute left-2.5 top-2 bottom-2 w-px bg-border"></div>
                
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 w-5 h-5 bg-background border-2 border-accent rounded-full"></div>
                  <h4 className="text-lg font-bold text-primary">B.Tech Computer Engineering</h4>
                  <p className="text-accent font-medium mt-1">MIT Academy of Engineering</p>
                  
                  <div className="flex items-center gap-4 mt-3 text-sm text-muted">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" /> 2023 - 2027
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" /> Pune, India
                    </span>
                  </div>
                  <div className="mt-3 inline-block bg-elevated border border-border px-3 py-1 rounded-md text-sm font-mono text-primary">
                    CGPA: 7.3
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
