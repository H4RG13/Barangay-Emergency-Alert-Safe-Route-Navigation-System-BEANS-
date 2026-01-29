import React, { useState, useEffect } from 'react';
import hazardApi from '../../api/hazardApi';
import Toast from '../../components/Toast';
import LoadingSpinner from '../../components/LoadingSpinner';

const Hazards = () => {
  const [hazards, setHazards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'landslide',
    latitude: '',
    longitude: '',
  });

  useEffect(() => {
    fetchHazards();
  }, []);

  const fetchHazards = async () => {
    try {
      const response = await hazardApi.getAllHazards();
      setHazards(response.data);
    } catch (error) {
      setToast({ type: 'error', message: 'Failed to fetch hazards' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: 'landslide',
      latitude: '',
      longitude: '',
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await hazardApi.updateHazard(editingId, {
          ...formData,
          latitude: parseFloat(formData.latitude),
          longitude: parseFloat(formData.longitude),
        });
        setToast({ type: 'success', message: 'Hazard updated successfully' });
      } else {
        await hazardApi.createHazard({
          ...formData,
          latitude: parseFloat(formData.latitude),
          longitude: parseFloat(formData.longitude),
        });
        setToast({ type: 'success', message: 'Hazard created successfully' });
      }
      resetForm();
      setShowForm(false);
      fetchHazards();
    } catch (error) {
      setToast({ type: 'error', message: 'Operation failed' });
    }
  };

  const handleEdit = (hazard) => {
    setFormData({
      name: hazard.name,
      description: hazard.description,
      category: hazard.category,
      latitude: hazard.latitude.toString(),
      longitude: hazard.longitude.toString(),
    });
    setEditingId(hazard.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;

    try {
      await hazardApi.deleteHazard(id);
      setToast({ type: 'success', message: 'Hazard deleted' });
      fetchHazards();
    } catch (error) {
      setToast({ type: 'error', message: 'Failed to delete' });
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Hazards Management</h2>
        <button
          onClick={() => {
            resetForm();
            setShowForm(!showForm);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {showForm ? 'Cancel' : 'Add Hazard'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
                rows="3"
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
              >
                <option value="landslide">Landslide</option>
                <option value="flood">Flood</option>
                <option value="fire">Fire</option>
                <option value="gwapo">Gwapo</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 mb-2">Latitude</label>
                <input
                  type="number"
                  name="latitude"
                  value={formData.latitude}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  step="0.0001"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Longitude</label>
                <input
                  type="number"
                  name="longitude"
                  value={formData.longitude}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  step="0.0001"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              {editingId ? 'Update' : 'Create'} Hazard
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {hazards.map((hazard) => (
          <div key={hazard.id} className="bg-white p-4 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-lg">{hazard.name}</h3>
                <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                  {hazard.category}
                </span>
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(hazard)}
                  className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(hazard.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-2">{hazard.description}</p>
            <p className="text-xs text-gray-500">
              📍 {hazard.latitude.toFixed(4)}, {hazard.longitude.toFixed(4)}
            </p>
          </div>
        ))}
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default Hazards;
