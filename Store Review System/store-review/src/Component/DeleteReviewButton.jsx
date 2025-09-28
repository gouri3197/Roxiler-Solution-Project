import React from 'react';
import { deleteRating } from '../Services/storeService';
import { toast } from 'react-toastify';
import { Button } from './ui/Button';

const DeleteRatingButton = ({ storeId, ratingId, onDelete }) => {
  const handleDelete = async () => {
    try {
      const res = await deleteRating(storeId, ratingId);
      if (res.status === 200) {
        toast.success('Rating deleted successfully!');
        onDelete(); // refresh parent list
      } else {
        toast.error('Failed to delete rating!');
      }
    } catch (error) {
      console.error('Error during deletion:', error);
      toast.error(error?.response?.data?.message || 'Error while deleting rating');
    }
  };

  return (
    <Button variant="destructive" onClick={handleDelete} size="sm">
      Delete
    </Button>
  );
};

export default DeleteRatingButton;
