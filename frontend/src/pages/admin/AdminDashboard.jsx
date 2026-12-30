import React, { useState, useEffect } from 'react';
import { adminProjectsApi, adminExperienceApi, adminLeadershipApi, adminSkillsApi, adminAnalyticsApi, adminSettingsApi } from '../../api/endpoints';
import { FolderKanban, Briefcase, Users, Code2, Eye, TrendingUp, Calendar, Clock, FileText, Check, Pencil } from 'lucide-react';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import Toast from '../../components/ui/Toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ projects: 0, experience: 0, leadership: 0, skills: 0 });
  const [visitors, setVisitors] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resumeUrl, setResumeUrl] = useState('');
  const [resumeInput, setResumeInput] = useState('');
  const [editingResume, setEditingResume] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [projRes, expRes, leadRes, skillRes, visitorRes, resumeRes] = await Promise.all([
          adminProjectsApi.list(),
          adminExperienceApi.list(),
          adminLeadershipApi.list(),
          adminSkillsApi.list(),
          adminAnalyticsApi.getVisitors(),
          adminSettingsApi.getResumeUrl(),
        ]);
        setStats({
          projects: projRes.data.length,
          experience: expRes.data.length,
          leadership: leadRes.data.length,
          skills: skillRes.data.length,
        });
        setVisitors(visitorRes.data);
        setResumeUrl(resumeRes.data?.url || '');
        setResumeInput(resumeRes.data?.url || '');
      } catch (err) {
        console.error('Dashboard fetch error', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const handleResumeSave = async () => {
    try {
      await adminSettingsApi.updateResumeUrl(resumeInput);
      setResumeUrl(resumeInput);
      setEditingResume(false);
      setToast({ message: 'Resume URL updated', type: 'success' });
    } catch {
      setToast({ message: 'Failed to update resume URL', type: 'error' });
    }
  };

  if (loading) return <LoadingSpinner />;

  const contentCards = [
    { label: 'Projects',   count: stats.projects,   icon: FolderKanban, color: 'text-blue-400',   bg: 'bg-blue-400/10' },
    { label: 'Experience', count: stats.experience, icon: Briefcase,     color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Leadership', count: stats.leadership, icon: Users,         color: 'text-green-400',  bg: 'bg-green-400/10' },
    { label: 'Skills',     count: stats.skills,     icon: Code2,         color: 'text-accent',     bg: 'bg-accent/10' },
  ];

  const trafficCards = visitors ? [
    { label: 'Today',      count: visitors.today,      icon: Clock,       color: 'text-cyan-400',   bg: 'bg-cyan-400/10' },
    { label: 'This Week',  count: visitors.thisWeek,   icon: Calendar,    color: 'text-orange-400', bg: 'bg-orange-400/10' },
    { label: 'This Month', count: visitors.thisMonth,  icon: TrendingUp,  color: 'text-pink-400',   bg: 'bg-pink-400/10' },
    { label: 'All Time',   count: visitors.allTime,    icon: Eye,         color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  ] : [];

  const chart = visitors?.chart || [];
  const maxVisits = Math.max(...chart.map(d => d.visits), 1);

  return (
    <div className="space-y-10">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold mb-1">Welcome back, Shrikant</h1>
        <p className="text-muted">Here's an overview of your portfolio.</p>
      </div>

      {/* ── Visitor Traffic ── */}
      {visitors && (
        <div>
          <p className="text-xs font-mono text-muted uppercase tracking-widest mb-4">// visitor traffic</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {trafficCards.map((stat, i) => (
              <div key={i} className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-muted text-xs font-medium">{stat.label}</p>
                  <h3 className="text-2xl font-bold font-mono mt-0.5">{stat.count}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Bar Chart */}
          <div className="bg-surface border border-border rounded-xl p-6">
            <h3 className="text-sm font-semibold text-muted mb-6 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent" />
              Visits — Last 7 Days
            </h3>
            <div className="flex items-end gap-3" style={{ height: '144px' }}>
              {chart.map((d, i) => {
                const heightPct = Math.max((d.visits / maxVisits) * 100, d.visits > 0 ? 8 : 2);
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-xs font-mono text-muted" style={{ minHeight: '16px' }}>
                      {d.visits > 0 ? d.visits : ''}
                    </span>
                    <div className="w-full flex items-end flex-1">
                      <div
                        className="w-full rounded-t-md bg-accent/60 hover:bg-accent transition-all duration-500 relative group cursor-default"
                        style={{ height: `${heightPct}%` }}
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-elevated border border-border text-xs font-mono px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                          {d.visits} visit{d.visits !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-muted font-mono whitespace-nowrap">{d.day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── Portfolio Content ── */}
      <div>
        <p className="text-xs font-mono text-muted uppercase tracking-widest mb-4">// portfolio content</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {contentCards.map((stat, i) => (
            <div key={i} className="bg-surface border border-border rounded-xl p-5 flex items-center gap-4">
              <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-muted text-xs font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold font-mono mt-0.5">{stat.count}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Resume URL ── */}
      <div>
        <p className="text-xs font-mono text-muted uppercase tracking-widest mb-4">// settings</p>
        <div className="bg-surface border border-border rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-accent/10 rounded-lg text-accent">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">Resume Link</h3>
              <p className="text-xs text-muted">Google Drive share URL — updates live on the public site instantly</p>
            </div>
          </div>

          {editingResume ? (
            <div className="flex gap-3">
              <input
                type="url"
                value={resumeInput}
                onChange={e => setResumeInput(e.target.value)}
                className="flex-1 bg-elevated border border-border rounded-lg px-4 py-2.5 text-primary text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent font-mono"
                placeholder="https://drive.google.com/file/d/.../view"
                autoFocus
              />
              <button
                onClick={handleResumeSave}
                className="flex items-center gap-2 px-4 py-2.5 bg-accent text-background rounded-lg font-medium text-sm hover:bg-accent/90 transition-colors"
              >
                <Check className="w-4 h-4" /> Save
              </button>
              <button
                onClick={() => { setResumeInput(resumeUrl); setEditingResume(false); }}
                className="px-4 py-2.5 rounded-lg border border-border text-muted hover:text-primary transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-elevated border border-border rounded-lg px-4 py-2.5 font-mono text-sm text-muted truncate">
                {resumeUrl || 'No URL set'}
              </div>
              <button
                onClick={() => setEditingResume(true)}
                className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg text-muted hover:text-accent hover:border-accent/50 transition-colors text-sm"
              >
                <Pencil className="w-4 h-4" /> Edit
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
