import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle } from 'lucide-react';
import { contactApi } from '../../api/endpoints';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Show success instantly — don't make the user wait for the API
    const snapshot = { ...formData };
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    // Fire-and-forget in background
    contactApi.sendMessage(snapshot.name, snapshot.email, snapshot.message)
      .catch(() => {
        // silent — user already got success feedback, email may still arrive
      });
  };

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <section id="contact" className="py-24 bg-surface/30">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <p className="text-accent font-mono mb-4">04. What's Next?</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
            <p className="text-muted max-w-xl mx-auto text-lg">
              I'm currently looking for new opportunities. Whether you have a question, a project proposal, or just want to say hi, I'll get back to you!
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-12">
            {/* Left — contact info */}
            <div className="md:col-span-2 space-y-8">
              <div className="bg-surface border border-border p-6 rounded-xl">
                <h3 className="font-bold text-lg mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <a href="mailto:shrikantmhaske05@gmail.com" className="flex items-center gap-4 text-muted hover:text-accent transition-colors group">
                    <div className="p-3 bg-elevated rounded-lg group-hover:bg-accent/10 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span className="text-sm">shrikantmhaske05@gmail.com</span>
                  </a>
                  <a href="https://github.com/shrikantmhaske" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-muted hover:text-accent transition-colors group">
                    <div className="p-3 bg-elevated rounded-lg group-hover:bg-accent/10 transition-colors">
                      <Github className="w-5 h-5" />
                    </div>
                    <span className="text-sm">github.com/shrikantmhaske</span>
                  </a>
                  <a href="https://linkedin.com/in/shrikant-mhaske" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-muted hover:text-accent transition-colors group">
                    <div className="p-3 bg-elevated rounded-lg group-hover:bg-accent/10 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <span className="text-sm">linkedin.com/in/shrikant-mhaske</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right — form or success */}
            <div className="md:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-surface border border-accent/30 p-8 rounded-xl flex flex-col items-center justify-center gap-4 h-full min-h-[300px] text-center"
                >
                  <div className="p-4 bg-accent/10 rounded-full">
                    <CheckCircle className="w-10 h-10 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">Message Sent!</h3>
                  <p className="text-muted">Thanks for reaching out. I'll get back to you soon.</p>
                  <button
                    onClick={() => { setSubmitted(false); setError(''); }}
                    className="mt-2 text-sm text-accent hover:underline font-mono"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-surface border border-border p-8 rounded-xl space-y-6">
                  {error && (
                    <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 px-4 py-3 rounded-lg">{error}</p>
                  )}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">Name</label>
                      <input
                        type="text" id="name" name="name"
                        value={formData.name} onChange={handleChange} required
                        className="w-full bg-elevated border border-border rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">Email</label>
                      <input
                        type="email" id="email" name="email"
                        value={formData.email} onChange={handleChange} required
                        className="w-full bg-elevated border border-border rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">Message</label>
                    <textarea
                      id="message" name="message"
                      value={formData.message} onChange={handleChange} required rows={5}
                      className="w-full bg-elevated border border-border rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-y"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-accent text-background font-medium py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
