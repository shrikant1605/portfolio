import React, { useState, useEffect } from 'react';
import { adminSkillsApi } from '../../api/endpoints';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/admin/Modal';
import FormField from '../../components/admin/FormField';
import Toast from '../../components/ui/Toast';
import { Plus } from 'lucide-react';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const AdminSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    displayOrder: 0
  });

  const categoryOptions = [
    { label: 'Language', value: 'LANGUAGE' },
    { label: 'Framework', value: 'FRAMEWORK' },
    { label: 'Database', value: 'DATABASE' },
    { label: 'Tool', value: 'TOOL' }
  ];

  const fetchSkills = async () => {
    setLoading(true);
    try {
      const res = await adminSkillsApi.list();
      setSkills(res.data);
    } catch (error) {
      setToast({ message: 'Failed to fetch skills', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleOpenModal = (skill = null) => {
    if (skill) {
      setEditingId(skill.id);
      setFormData(skill);
    } else {
      setEditingId(null);
      setFormData({
        name: '',
        category: '',
        displayOrder: skills.length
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
      if (editingId) {
        await adminSkillsApi.update(editingId, formData);
        setToast({ message: 'Skill updated successfully', type: 'success' });
      } else {
        await adminSkillsApi.create(formData);
        setToast({ message: 'Skill created successfully', type: 'success' });
      }
      handleCloseModal();
      fetchSkills();
    } catch (error) {
      setToast({ message: 'Failed to save skill', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        await adminSkillsApi.delete(id);
        setToast({ message: 'Skill deleted', type: 'success' });
        fetchSkills();
      } catch (error) {
        setToast({ message: 'Failed to delete skill', type: 'error' });
      }
    }
  };

  const columns = [
    { header: 'Name', accessor: 'name' },
    { 
      header: 'Category', 
      accessor: 'category',
      render: (row) => (
        <span className="px-2 py-1 text-xs rounded-full bg-elevated border border-border">
          {row.category}
        </span>
      )
    },
    { header: 'Order', accessor: 'displayOrder' },
  ];

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Skills</h1>
          <p className="text-muted text-sm mt-1">Manage your technical skills.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-accent text-background px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Skill
        </button>
      </div>

      {loading ? <LoadingSpinner /> : (
        <DataTable 
          columns={columns} 
          data={skills} 
          onEdit={handleOpenModal} 
          onDelete={handleDelete} 
        />
      )}

      <Modal isOpen={modalOpen} onClose={handleCloseModal} title={editingId ? 'Edit Skill' : 'Add Skill'}>
        <form onSubmit={handleSubmit}>
          <FormField label="Name" name="name" value={formData.name} onChange={handleChange} />
          <FormField 
            label="Category" 
            name="category" 
            type="select"
            options={categoryOptions}
            value={formData.category} 
            onChange={handleChange} 
          />
          <FormField label="Display Order" name="displayOrder" type="number" value={formData.displayOrder} onChange={handleChange} />
          
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={handleCloseModal} className="px-4 py-2 rounded-lg text-muted hover:bg-elevated transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-accent text-background font-medium hover:bg-accent/90 transition-colors">Save Skill</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminSkills;
