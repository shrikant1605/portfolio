import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FileText, Maximize2, Minimize2 } from 'lucide-react';
import api from '../../api/axios';

// Extract Google Drive file ID from any Drive share URL
const extractFileId = (url) => {
  if (!url) return null;
  const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
};

const Resume = () => {
  const [expanded, setExpanded] = useState(false);
  const [driveUrl, setDriveUrl] = useState('');
  const [fileId, setFileId] = useState('');

  useEffect(() => {
    api.get('/api/public/settings/resume-url')
      .then(res => {
        const url = res.data?.url || '';
        setDriveUrl(url);
        setFileId(extractFileId(url) || '');
      })
      .catch(console.error);
  }, []);

  const previewUrl = fileId ? `https://drive.google.com/file/d/${fileId}/preview` : '';
  const openUrl = driveUrl || '#';

  if (!fileId) return null;

  return (
    <section id="resume" className="py-24 bg-surface/30">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-bold">Resume</h2>
              <div className="h-px bg-border w-24"></div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setExpanded(!expanded)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-elevated text-muted hover:text-accent hover:border-accent/50 transition-colors text-sm font-medium"
              >
                {expanded
                  ? <><Minimize2 className="w-4 h-4" /> Collapse</>
                  : <><Maximize2 className="w-4 h-4" /> Expand</>}
              </button>
              <a
                href={openUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-background font-medium text-sm hover:bg-accent/90 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Open in Drive
              </a>
            </div>
          </div>

          {/* Preview Card */}
          <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-2xl">
            {/* Browser chrome bar */}
            <div className="bg-elevated border-b border-border px-5 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/70"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/70"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/70"></div>
              </div>
              <div className="flex items-center gap-2 bg-background/60 border border-border rounded-md px-3 py-1 flex-1 max-w-sm mx-auto">
                <FileText className="w-3 h-3 text-muted shrink-0" />
                <span className="text-xs font-mono text-muted truncate">Shrikant_Mhaske_Resume.pdf</span>
              </div>
              <a
                href={openUrl}
                target="_blank"
                rel="noreferrer"
                className="text-muted hover:text-accent transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Embedded preview */}
            <motion.div
              animate={{ height: expanded ? 900 : 600 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              style={{ overflow: 'hidden' }}
            >
              <iframe
                src={previewUrl}
                title="Shrikant Mhaske Resume"
                width="100%"
                height="100%"
                style={{ border: 'none', display: 'block' }}
                allow="autoplay"
              />
            </motion.div>

            {/* Footer bar */}
            <div className="bg-elevated border-t border-border px-5 py-3 flex items-center justify-between">
              <span className="text-xs font-mono text-muted">
                <span className="text-accent">$</span> Shrikant_Mhaske_Resume.pdf
              </span>
              <a
                href={openUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-muted hover:text-accent transition-colors flex items-center gap-1.5"
              >
                View full document <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <p className="text-center text-xs text-muted mt-4 font-mono">
            Always up-to-date · Hosted on Google Drive
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
