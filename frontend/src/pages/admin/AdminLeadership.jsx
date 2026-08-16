import React, { useState, useEffect } from 'react';
import { adminLeadershipApi } from '../../api/endpoints';
import DataTable from '../../components/admin/DataTable';
import Modal from '../../components/admin/Modal';
import FormField from '../../components/admin/FormField';
import Toast from '../../components/ui/Toast';
import { Plus } from 'lucide-react';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const AdminLeadership = () => {
  const [leadership, setLeadership] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  
  const [formData, setFormData] = useState({
    organization: '',
    role: '',
    period: '',
    description: '',
    displayOrder: 0
  });

  const fetchLeadership = async () => {
    setLoading(true);
    try {
      const res = await adminLeadershipApi.list();
      setLeadership(res.data);
    } catch (error) {
      setToast({ message: 'Failed to fetch leadership', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeadership();
  }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingId(item.id);
      setFormData(item);
    } else {
      setEditingId(null);
      setFormData({
        organization: '',
        role: '',
        period: '',
        description: '',
        displayOrder: leadership.length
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
        await adminLeadershipApi.update(editingId, formData);
        setToast({ message: 'Leadership entry updated successfully', type: 'success' });
      } else {
        await adminLeadershipApi.create(formData);
        setToast({ message: 'Leadership entry created successfully', type: 'success' });
      }
      handleCloseModal();
      fetchLeadership();
    } catch (error) {
      setToast({ message: 'Failed to save leadership entry', type: 'error' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this leadership entry?')) {
      try {
        await adminLeadershipApi.delete(id);
        setToast({ message: 'Leadership entry deleted', type: 'success' });
        fetchLeadership();
      } catch (error) {
        setToast({ message: 'Failed to delete leadership entry', type: 'error' });
      }
    }
  };

  const columns = [
    { header: 'Organization', accessor: 'organization' },
    { header: 'Role', accessor: 'role' },
    { header: 'Period', accessor: 'period' },
    { header: 'Order', accessor: 'displayOrder' },
  ];

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Leadership</h1>
          <p className="text-muted text-sm mt-1">Manage your leadership & extracurriculars.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-accent text-background px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-accent/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Leadership
        </button>
      </div>

      {loading ? <LoadingSpinner /> : (
        <DataTable 
          columns={columns} 
          data={leadership} 
          onEdit={handleOpenModal} 
          onDelete={handleDelete} 
        />
      )}

      <Modal isOpen={modalOpen} onClose={handleCloseModal} title={editingId ? 'Edit Leadership' : 'Add Leadership'}>
        <form onSubmit={handleSubmit}>
          <FormField label="Organization" name="organization" value={formData.organization} onChange={handleChange} />
          <FormField label="Role" name="role" value={formData.role} onChange={handleChange} />
          <FormField label="Period" name="period" value={formData.period} onChange={handleChange} />
          <FormField label="Description" name="description" type="textarea" value={formData.description} onChange={handleChange} />
          <FormField label="Display Order" name="displayOrder" type="number" value={formData.displayOrder} onChange={handleChange} />
          
          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={handleCloseModal} className="px-4 py-2 rounded-lg text-muted hover:bg-elevated transition-colors">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-accent text-background font-medium hover:bg-accent/90 transition-colors">Save Entry</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminLeadership;
