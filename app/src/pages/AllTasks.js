import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { Trash2, Search, Filter, Plus, CheckCircle, Circle } from 'lucide-react';
import TaskForm from '../components/TaskForm';

const AllTasks = () => {
  const { tasks, deleteTask, toggleStatus } = useTasks();
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.topic.toLowerCase().includes(search.toLowerCase()) || 
                          t.company.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || t.status === filter.toLowerCase().replace(' ', '-');
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800 }}>Preparation Roadmap</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage all your learning goals in one place.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={20} />
          New Task
        </button>
      </div>

      <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <Search style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} size={20} />
          <input 
            className="input" 
            style={{ paddingLeft: 44 }} 
            placeholder="Search by topic or company..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div style={{ position: 'relative' }}>
          <Filter style={{ position: 'absolute', left: 12, top: 12, color: 'var(--text-muted)' }} size={20} />
          <select 
            className="input" 
            style={{ paddingLeft: 44, minWidth: 160 }}
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Todo</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#f8fafc', borderBottom: '1px solid var(--border)' }}>
            <tr>
              <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: 12, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Status</th>
              <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: 12, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Topic</th>
              <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: 12, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Company</th>
              <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: 12, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Priority</th>
              <th style={{ textAlign: 'right', padding: '16px 24px', fontSize: 12, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.length > 0 ? filteredTasks.map(task => (
              <tr key={task.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}>
                <td style={{ padding: '16px 24px' }}>
                  <button 
                    onClick={() => toggleStatus(task.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: task.status === 'completed' ? 'var(--success)' : 'var(--text-muted)' }}
                  >
                    {task.status === 'completed' ? <CheckCircle size={24} /> : <Circle size={24} />}
                  </button>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <p style={{ fontWeight: 600, textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}>{task.topic}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(task.dateAdded).toLocaleDateString()}</p>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span className="badge" style={{ background: '#e0e7ff', color: '#4338ca' }}>{task.company}</span>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span className={`badge badge-${task.priority === 'High' ? 'danger' : task.priority === 'Medium' ? 'warning' : 'success'}`}>
                    {task.priority}
                  </span>
                </td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <button 
                    onClick={() => deleteTask(task.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', padding: 8 }}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" style={{ padding: 48, textAlign: 'center', color: 'var(--text-muted)' }}>
                  No tasks found. Start by adding one!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && <TaskForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default AllTasks;
