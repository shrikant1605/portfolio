import React, { useState, useEffect } from 'react';
import { adminExperienceApi } from '../../api/endpoints';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/admin/Modal';
import FormField from '../../components/admin/FormField';
import Toast from '../../components/ui/Toast';
import { Plus } from 'lucide-react';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const AdminExperience = () => {
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    period: '',
    descriptions: '',
    displayOrder: 0
  });

  const fetchExperience = async () => {
    setLoading(true);
    try {
      const res = await adminExperienceApi.list();
      setExperience(res.data);
    } catch (error) {
      setToast({ message: 'Failed to fetch experience', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperience();
  }, []);

  const handleOpenModal = (exp = null) => {
    if (exp) {
      setEditingId(exp.id);
      setFormData({
        ...exp,
        descriptions: Array.isArray(exp.descriptions) ? exp.descriptions.join('\n') : exp.descriptions
      });
    } else {
      setEditingId(null);
      setFormData({
        company: '',
        role: '',
        period: '',
        descriptions: '',
        displayOrder: experience.length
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
        descriptions: formData.descriptions.split('\n').filter(Boolean)
      };

      if (editingId) {
        await adminExperienceApi.update(editingId, payload);
        setToast({ message: 'Experience updated successfully', type: 'success' });
      } else {
        await adminExperienceApi.create(payload);
        setToast({ message: 'Experience created successfully', type: 'success' });
      }
      handleCloseModal();
      fetchExperience();
    } catch (error) {
      setToast({ message: 'Failed to save experience', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this experience entry?')) {
      try {
        await adminExperienceApi.delete(id);
        setToast({ message: 'Experience deleted', type: 'success' });
        fetchExperience();
      } catch (error) {
        setToast({ message: 'Failed to delete experience', type: 'error' });
      }
    }
  };

  const columns = [
    { header: 'Company', accessor: 'company' },
    { header: 'Role', accessor: 'role' },
    { header: 'Period', accessor: 'period' },
    { header: 'Order', accessor: 'displayOrder' },
  ];

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Experience</h1>
          <p className="text-muted text-sm mt-1">Manage your work experience.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-accent text-background px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Experience
        </button>
      </div>

      {loading ? <LoadingSpinner /> : (
        <DataTable 
          columns={columns} 
          data={experience} 
          onEdit={handleOpenModal} 
          onDelete={handleDelete} 
        />
      )}

      <Modal isOpen={modalOpen} onClose={handleCloseModal} title={editingId ? 'Edit Experience' : 'Add Experience'}>
        <form onSubmit={handleSubmit}>
          <FormField label="Company" name="company" value={formData.company} onChange={handleChange} />
          <FormField label="Role" name="role" value={formData.role} onChange={handleChange} />
          <FormField label="Period" name="period" value={formData.period} onChange={handleChange} />
          <FormField label="Descriptions (one per line)" name="descriptions" type="textarea" value={formData.descriptions} onChange={handleChange} />
          <FormField label="Display Order" name="displayOrder" type="number" value={formData.displayOrder} onChange={handleChange} />
          
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={handleCloseModal} className="px-4 py-2 rounded-lg text-muted hover:bg-elevated transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-accent text-background font-medium hover:bg-accent/90 transition-colors">Save Experience</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminExperience;
