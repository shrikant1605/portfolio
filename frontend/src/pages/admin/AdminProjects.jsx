import React, { useState, useEffect } from 'react';
import { adminProjectsApi } from '../../api/endpoints';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/admin/Modal';
import FormField from '../../components/admin/FormField';
import Toast from '../../components/ui/Toast';
import { Plus } from 'lucide-react';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    techStack: '',
    liveUrl: '',
    githubUrl: '',
    keyChallenge: '',
    displayOrder: 0
  });

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await adminProjectsApi.list();
      setProjects(res.data);
    } catch (error) {
      setToast({ message: 'Failed to fetch projects', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleOpenModal = (project = null) => {
    if (project) {
      setEditingId(project.id);
      setFormData({
        ...project,
        techStack: Array.isArray(project.techStack) ? project.techStack.join(', ') : project.techStack
      });
    } else {
      setEditingId(null);
      setFormData({
        title: '',
        description: '',
        techStack: '',
        liveUrl: '',
        githubUrl: '',
        keyChallenge: '',
        displayOrder: projects.length
      });
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        techStack: formData.techStack.split(',').map(s => s.trim()).filter(Boolean)
      };

      if (editingId) {
        await adminProjectsApi.update(editingId, payload);
        setToast({ message: 'Project updated successfully', type: 'success' });
      } else {
        await adminProjectsApi.create(payload);
        setToast({ message: 'Project created successfully', type: 'success' });
      }
      handleCloseModal();
      fetchProjects();
    } catch (error) {
      setToast({ message: 'Failed to save project', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await adminProjectsApi.delete(id);
        setToast({ message: 'Project deleted', type: 'success' });
        fetchProjects();
      } catch (error) {
        setToast({ message: 'Failed to delete project', type: 'error' });
      }
    }
  };

  const columns = [
    { header: 'Title', accessor: 'title' },
    { 
      header: 'Tech Stack', 
      accessor: 'techStack',
      render: (row) => Array.isArray(row.techStack) ? row.techStack.join(', ') : row.techStack
    },
    { 
      header: 'Links', 
      render: (row) => (
        <div className="flex gap-2 text-xs">
          {row.liveUrl && <a href={row.liveUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">Live</a>}
          {row.githubUrl && <a href={row.githubUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">GitHub</a>}
        </div>
      )
    },
    { header: 'Order', accessor: 'displayOrder' },
  ];

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-muted text-sm mt-1">Manage your portfolio projects.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-accent text-background px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {loading ? <LoadingSpinner /> : (
        <DataTable 
          columns={columns} 
          data={projects} 
          onEdit={handleOpenModal} 
          onDelete={handleDelete} 
        />
      )}

      <Modal isOpen={modalOpen} onClose={handleCloseModal} title={editingId ? 'Edit Project' : 'Add Project'}>
        <form onSubmit={handleSubmit}>
          <FormField label="Title" name="title" value={formData.title} onChange={handleChange} />
          <FormField label="Description" name="description" type="textarea" value={formData.description} onChange={handleChange} />
          <FormField label="Tech Stack (comma separated)" name="techStack" value={formData.techStack} onChange={handleChange} />
          <FormField label="Live URL" name="liveUrl" type="url" required={false} value={formData.liveUrl} onChange={handleChange} />
          <FormField label="GitHub URL" name="githubUrl" type="url" required={false} value={formData.githubUrl} onChange={handleChange} />
          <FormField label="Key Challenge" name="keyChallenge" value={formData.keyChallenge} onChange={handleChange} />
          <FormField label="Display Order" name="displayOrder" type="number" value={formData.displayOrder} onChange={handleChange} />
          
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={handleCloseModal} className="px-4 py-2 rounded-lg text-muted hover:bg-elevated transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-accent text-background font-medium hover:bg-accent/90 transition-colors">Save Project</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminProjects;
