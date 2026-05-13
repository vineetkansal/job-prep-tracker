import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { X, PlusCircle } from 'lucide-react';

const TaskForm = ({ onClose }) => {
  const { addTask } = useTasks();
  const [formData, setFormData] = useState({
    company: '',
    topic: '',
    priority: 'Medium',
    note: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.topic) return;
    addTask(formData);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
    }}>
      <div className="card" style={{ width: '100%', maxWidth: 500 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <h2>Add New Preparation Task</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X /></button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Company Name</label>
          <input 
            className="input" 
            placeholder="e.g. Google, TCS, Infosys" 
            value={formData.company} 
            onChange={e => setFormData({...formData, company: e.target.value})}
            required
          />

          <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Preparation Topic</label>
          <input 
            className="input" 
            placeholder="e.g. Linked Lists, SQL Queries, HR Prep" 
            value={formData.topic} 
            onChange={e => setFormData({...formData, topic: e.target.value})}
            required
          />

          <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Priority</label>
          <select 
            className="input" 
            value={formData.priority}
            onChange={e => setFormData({...formData, priority: e.target.value})}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <label style={{ display: 'block', marginBottom: 8, fontSize: 14, fontWeight: 600 }}>Notes (Optional)</label>
          <textarea 
            className="input" 
            style={{ height: 100 }}
            placeholder="Key concepts to focus on..."
            value={formData.note}
            onChange={e => setFormData({...formData, note: e.target.value})}
          />

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            <PlusCircle size={20} />
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
