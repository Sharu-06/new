import React, { useState } from 'react';
import { createTicket } from '../utils/api';

const CreateTicket = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: '',
    category: '',
    reportedBy: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [apiError, setApiError] = useState('');

  const validateField = (name, value) => {
    switch (name) {
      case 'title':
        if (!value) return 'Title is required';
        if (value.length < 5) return 'Title must be at least 5 characters';
        return '';
      case 'description':
        if (!value) return 'Description is required';
        return '';
      case 'priority':
        if (!value) return 'Priority is required';
        if (!['LOW', 'MEDIUM', 'HIGH'].includes(value)) return 'Priority must be one of: LOW, MEDIUM, HIGH';
        return '';
      case 'category':
        if (!value) return 'Category is required';
        return '';
      case 'reportedBy':
        if (!value) return 'Reported By is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Reported By must be a valid email';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setApiError('');
    setSuccessMessage('');

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

if (Object.keys(newErrors).length > 0) {
setErrors(newErrors);
setIsSubmitting(false);
return;
}

try {
const response = await createTicket(formData);
setSuccessMessage(`Ticket #${response.id} created successfully!`);
setFormData({
title: '',
description: '',
priority: '',
category: '',
reportedBy: ''
});
setErrors({});
} catch (error) {
if (error.errors) {
setErrors(error.errors);
} else {
setApiError(error.message || 'Server error!');
}
} finally {
setIsSubmitting(false);
}
};

const isSubmitDisabled = isSubmitting || Object.values(errors).some(error => error);

return (
<div data-testid="createticket-root">
<h2>Create Ticket</h2>
<form onSubmit={handleSubmit} data-testid="createticket-form">
<div>
<label>Title</label>
<input
type="text"
name="title"
value={formData.title}
onChange={handleChange}
onBlur={handleBlur}
data-testid="title-input"
placeholder="Title"
/>
{errors.title && <span data-testid="error-title" className="error">{errors.title}</span>}
</div>

<div>
<label>Description</label>
<textarea
name="description"
value={formData.description}
onChange={handleChange}
onBlur={handleBlur}
data-testid="description-input"
placeholder="Description"
/>
{errors.description && <span data-testid="error-description" className="error">{errors.description}</span>}
</div>

<div>
<label>Priority</label>
<select
name="priority"
value={formData.priority}
onChange={handleChange}
onBlur={handleBlur}
data-testid="priority-select"
>
<option value="">Select priority</option>
<option value="LOW">LOW</option>
<option value="MEDIUM">MEDIUM</option>
<option value="HIGH">HIGH</option>
</select>
{errors.priority && <span data-testid="error-priority" className="error">{errors.priority}</span>}
</div>

<div>
<label>Category</label>
<select
name="category"
value={formData.category}
onChange={handleChange}
onBlur={handleBlur}
data-testid="category-select"
>
<option value="">Select category</option>
<option value="SOFTWARE">SOFTWARE</option>
<option value="HARDWARE">HARDWARE</option>
<option value="NETWORK">NETWORK</option>
</select>
{errors.category && <span data-testid="error-category" className="error">{errors.category}</span>}
</div>

<div>
<label>Reported By</label>
<input
type="email"
name="reportedBy"
value={formData.reportedBy}
onChange={handleChange}
onBlur={handleBlur}
data-testid="reportedby-input"
placeholder="Reported By"
/>
{errors.reportedBy && <span data-testid="error-reportedby" className="error">{errors.reportedBy}</span>}
</div>

<button
type="submit"
disabled={isSubmitDisabled}
data-testid="add-button"
>
{isSubmitting ? 'Adding...' : 'Add Ticket'}
</button>

{apiError && <div data-testid="api-error" className="error">{apiError}</div>}
{successMessage && <div data-testid="success-message" className="success">{successMessage}</div>}
</form>
</div>
);
};

export default CreateTicket;