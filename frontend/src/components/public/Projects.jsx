import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Lightbulb } from 'lucide-react';
import { publicApi } from '../../api/endpoints';

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    publicApi.getProjects().then(res => setProjects(res.data.sort((a,b) => a.displayOrder - b.displayOrder))).catch(console.error);
  }, []);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold">Featured Projects</h2>
            <div className="h-px bg-border flex-1 max-w-sm"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div 
                key={project.id}
                whileHover={{ y: -5 }}
                className="bg-surface border border-border rounded-xl p-8 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(0,212,170,0.1)] transition-all duration-300 group flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="text-4xl font-mono text-accent/20 group-hover:text-accent/40 transition-colors">
                    0{idx + 1}
                  </div>
                  <div className="flex gap-4">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-accent transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{project.title}</h3>
                
                <p className="text-muted leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {project.keyChallenge && (
                  <div className="mb-6 p-4 bg-elevated rounded-lg border border-border flex gap-3 items-start">
                    <Lightbulb className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <p className="text-sm text-primary/80 leading-relaxed">
                      <span className="font-medium text-accent">Challenge:</span> {project.keyChallenge}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map(tech => (
                    <span key={tech} className="text-xs font-mono text-accent bg-accent/10 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
