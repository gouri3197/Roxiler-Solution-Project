import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStoreById, updateRating } from '../Services/storeService';
import { toast } from 'react-toastify';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

const EditStoreRatingForm = () => {
  const { id } = useParams(); // storeId
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    storeName: '',
    address: '',
    rating: ''
  });

  useEffect(() => {
    const fetchStore = async () => {
      try {
        const res = await getStoreById(id);
        if (res.data) {
          setFormData({
            storeName: res.data.name,
            address: res.data.address,
            rating: res.data.userRating || '' // user’s previous rating if available
          });
        }
      } catch (error) {
        toast.error("Failed to fetch store details");
      }
    };
    fetchStore();
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await updateRating(id, formData.rating);
      if (res.status === 200) {
        toast.success('Rating updated successfully');
        navigate('/stores'); // redirect to store list
      }
    } catch {
      toast.error('Failed to update rating');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-6 space-y-4">
      <h2 className="text-xl font-bold">Edit Store Rating</h2>

      {/* Store Name (read-only) */}
      <Input
        name="storeName"
        value={formData.storeName}
        disabled
      />

      {/* Store Address (read-only) */}
      <Input
        name="address"
        value={formData.address}
        disabled
      />

      {/* Rating (1–5) */}
      <Input
        type="number"
        name="rating"
        value={formData.rating}
        onChange={handleChange}
        min="1"
        max="5"
        required
      />

      <Button type="submit">Update Rating</Button>
    </form>
  );
};

export default EditStoreRatingForm;
