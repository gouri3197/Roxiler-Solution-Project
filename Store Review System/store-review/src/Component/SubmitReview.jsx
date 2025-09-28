import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { submitReview } from '../Services/storeService'; // Your service file to interact with backend
import { useNavigate } from 'react-router-dom';
import '../assets/SubmitReview.css'

const ReviewForm = () => {
  const navigate = useNavigate();
  
  // State for form data
  const [formData, setFormData] = useState({
    store_title: '',
    review_text: '',
    rating: '',
  });

  // State for validation errors
  const [errors, setErrors] = useState({
    store_title: '',
    review_text: '',
    rating: '',
  });

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    if (!formData.store_title) newErrors.storeName = 'store name is required';
    
    if (!formData.review_text) newErrors.reviewText = 'Review text is required';
    if (!formData.rating || isNaN(formData.rating) || formData.rating < 1 || formData.rating > 5)
      newErrors.rating = 'Rating must be between 1 and 5';
    
    setErrors(newErrors); // Set errors state
    return Object.keys(newErrors).length === 0; // Return true if no errors
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate the form
    if (!validateForm()) return; // If validation fails, do not submit

    try {
      const response = await submitReview(formData);  // Send the data to backend
      if (response.status === 201) {
        toast.success('Review submitted successfully!');
        navigate('/');  // Redirect to the reviews page
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
      console.error(error);
    }
  };

  return (
    <div className="review-form">
      <h2>Submit a Store Review</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="storeName">Store Name</label>
          <input
            type="text"
            id="storeName"
            name="store_title"
            value={formData.storeName}
            onChange={handleChange}
            className={errors.storeName ? 'error' : ''}
          />
          {errors.storeName && <span className="error-message">{errors.storeName}</span>}
        </div>

        

        <div className="form-group">
          <label htmlFor="reviewText">Review Text</label>
          <textarea
          type="textarea"
            id="review_text"
            name="review_text"
            value={formData.reviewText}
            onChange={handleChange}
            className={errors.reviewText ? 'error' : ''}
          />
          {errors.reviewText && <span className="error-message">{errors.reviewText}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating (1-5)</label>
          <input
            type="number"
            id="rating"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className={errors.rating ? 'error' : ''}
          />
          {errors.rating && <span className="error-message">{errors.rating}</span>}
        </div>

        <div className="form-group btn-sm">
          <button type="submit">Submit Review</button>
        </div>
      </form>
    </div>
  );
};

export default ReviewForm;
