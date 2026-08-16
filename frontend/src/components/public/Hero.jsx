import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useTypewriter } from '../../hooks/useTypewriter';

const Hero = () => {
  const typingText = useTypewriter(['Backend Developer', 'Java & Spring Boot', 'Problem Solver']);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Subtle Background Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,170,0.03)_0,rgba(10,10,15,0)_100%)] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-accent font-mono mb-4">Hello, I'm</p>
          <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6 tracking-tight">
            Shrikant Mhaske
          </h1>
          <h2 className="text-2xl md:text-3xl text-muted font-medium mb-8 h-10">
            {typingText}<span className="animate-pulse text-accent">|</span>
          </h2>
          
          <div className="flex gap-4">
            <a 
              href="#projects"
              className="bg-accent text-background px-6 py-3 rounded-lg font-medium hover:bg-accent/90 transition-colors"
            >
              View My Work
            </a>
            <a 
              href="https://docs.google.com/document/d/1fpCpbgislXU4az3YLW-a6XM_WplmF_CeOyKhFOQjR_4/edit?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="border border-border bg-surface text-primary px-6 py-3 rounded-lg font-medium hover:border-accent/50 hover:text-accent transition-colors"
            >
              View Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:block"
        >
          <div className="bg-surface border border-border rounded-xl p-6 shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-8 bg-elevated border-b border-border rounded-t-xl flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <pre className="mt-6 font-mono text-sm overflow-hidden">
              <code className="text-primary">
                <span className="text-purple-400">@RestController</span><br/>
                <span className="text-purple-400">@RequestMapping</span>(<span className="text-green-300">"/api/v1"</span>)<br/>
                <span className="text-accent">public class</span> <span className="text-blue-300">DeveloperController</span> {'{'}<br/><br/>
                {'  '}
                <span className="text-purple-400">@Autowired</span><br/>
                {'  '}
                <span className="text-accent">private</span> <span className="text-blue-300">SkillService</span> skillService;<br/><br/>
                {'  '}
                <span className="text-purple-400">@GetMapping</span>(<span className="text-green-300">"/skills"</span>)<br/>
                {'  '}
                <span className="text-accent">public</span> ResponseEntity&lt;List&lt;Skill&gt;&gt; getSkills() {'{'}<br/>
                {'    '}
                <span className="text-accent">return</span> ResponseEntity.ok(skillService.findAll());<br/>
                {'  }'}<br/>
                {'}'}
              </code>
            </pre>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <a href="#about" className="text-muted hover:text-accent transition-colors flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
