import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { contactApi } from '../../api/endpoints';
import Toast from '../ui/Toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [toast, setToast] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      await contactApi.sendMessage(formData.name, formData.email, formData.message);
      setStatus('success');
      setToast({ message: 'Message sent successfully!', type: 'success' });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus('error');
      setToast({ message: 'Failed to send message. Please try again.', type: 'error' });
    } finally {
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  return (
    <section id="contact" className="py-24 bg-surface/30">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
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
              I'm currently looking for new opportunities. Whether you have a question, a project proposal, or just want to say hi, I'll try my best to get back to you!
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-12">
            <div className="md:col-span-2 space-y-8">
              <div className="bg-surface border border-border p-6 rounded-xl">
                <h3 className="font-bold text-lg mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <a href="mailto:shrikantmhaske05@gmail.com" className="flex items-center gap-4 text-muted hover:text-accent transition-colors group">
                    <div className="p-3 bg-elevated rounded-lg group-hover:bg-accent/10 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span>shrikantmhaske05@gmail.com</span>
                  </a>
                  <a href="https://github.com/shrikantmhaske" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-muted hover:text-accent transition-colors group">
                    <div className="p-3 bg-elevated rounded-lg group-hover:bg-accent/10 transition-colors">
                      <Github className="w-5 h-5" />
                    </div>
                    <span>github.com/shrikantmhaske</span>
                  </a>
                  <a href="https://linkedin.com/in/shrikant-mhaske" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-muted hover:text-accent transition-colors group">
                    <div className="p-3 bg-elevated rounded-lg group-hover:bg-accent/10 transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <span>linkedin.com/in/shrikant-mhaske</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-3">
              <form onSubmit={handleSubmit} className="bg-surface border border-border p-8 rounded-xl space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-elevated border border-border rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-elevated border border-border rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-elevated border border-border rounded-lg px-4 py-3 text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-y"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full bg-accent text-background font-medium py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors disabled:opacity-70"
                >
                  {status === 'submitting' ? 'Sending...' : (
                    <>Send Message <Send className="w-4 h-4" /></>
                  )}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
