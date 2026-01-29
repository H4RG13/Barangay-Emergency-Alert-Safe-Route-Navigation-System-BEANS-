import React, { useState, useEffect } from 'react';
import evacApi from '../../api/evacApi';
import Toast from '../../components/Toast';
import LoadingSpinner from '../../components/LoadingSpinner';

const EvacCenters = () => {
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    latitude: '',
    longitude: '',
    capacity: '',
  });

  useEffect(() => {
    fetchCenters();
  }, []);

  const fetchCenters = async () => {
    try {
      const response = await evacApi.getAllEvacCenters();
      setCenters(response.data);
    } catch (error) {
      setToast({ type: 'error', message: 'Failed to fetch centers' });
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
      address: '',
      latitude: '',
      longitude: '',
      capacity: '',
    });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await evacApi.updateEvacCenter(editingId, {
          name: formData.name,
          address: formData.address,
          capacity: parseInt(formData.capacity),
          currentOccupancy: 0,
        });
        setToast({ type: 'success', message: 'Center updated successfully' });
      } else {
        await evacApi.createEvacCenter({
          ...formData,
          latitude: parseFloat(formData.latitude),
          longitude: parseFloat(formData.longitude),
          capacity: parseInt(formData.capacity),
        });
        setToast({ type: 'success', message: 'Center created successfully' });
      }
      resetForm();
      setShowForm(false);
      fetchCenters();
    } catch (error) {
      setToast({ type: 'error', message: 'Operation failed' });
    }
  };

  const handleEdit = (center) => {
    setFormData({
      name: center.name,
      address: center.address,
      latitude: center.latitude.toString(),
      longitude: center.longitude.toString(),
      capacity: center.capacity.toString(),
    });
    setEditingId(center.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;

    try {
      await evacApi.deleteEvacCenter(id);
      setToast({ type: 'success', message: 'Center deleted' });
      fetchCenters();
    } catch (error) {
      setToast({ type: 'error', message: 'Failed to delete' });
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Evacuation Centers</h2>
        <button
          onClick={() => {
            resetForm();
            setShowForm(!showForm);
          }}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          {showForm ? 'Cancel' : 'Add Center'}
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
              <label className="block text-gray-700 mb-2">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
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

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Capacity</label>
              <input
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
            >
              {editingId ? 'Update' : 'Create'} Center
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {centers.map((center) => (
          <div key={center.id} className="bg-white p-4 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-lg">{center.name}</h3>
                <p className="text-gray-600 text-sm">{center.address}</p>
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(center)}
                  className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(center.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div>Capacity: {center.capacity}</div>
              <div>Occupancy: {center.currentOccupancy}/{center.capacity}</div>
              <div>📍 {center.latitude.toFixed(4)}, {center.longitude.toFixed(4)}</div>
            </div>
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

export default EvacCenters;
