import React, { useState, useEffect } from 'react';
import { adminProjectsApi, adminExperienceApi, adminLeadershipApi, adminSkillsApi } from '../../api/endpoints';
import { FolderKanban, Briefcase, Users, Code2 } from 'lucide-react';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    projects: 0,
    experience: 0,
    leadership: 0,
    skills: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projRes, expRes, leadRes, skillRes] = await Promise.all([
          adminProjectsApi.list(),
          adminExperienceApi.list(),
          adminLeadershipApi.list(),
          adminSkillsApi.list()
        ]);
        
        setStats({
          projects: projRes.data.length,
          experience: expRes.data.length,
          leadership: leadRes.data.length,
          skills: skillRes.data.length
        });
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { label: 'Projects', count: stats.projects, icon: FolderKanban, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Experience', count: stats.experience, icon: Briefcase, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Leadership', count: stats.leadership, icon: Users, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Skills', count: stats.skills, icon: Code2, color: 'text-accent', bg: 'bg-accent/10' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Shrikant</h1>
        <p className="text-muted">Here's an overview of your portfolio data.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-surface border border-border rounded-xl p-6 flex items-center gap-4">
            <div className={`p-4 rounded-lg ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-muted text-sm font-medium">{stat.label}</p>
              <h3 className="text-3xl font-bold mt-1 font-mono">{stat.count}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
