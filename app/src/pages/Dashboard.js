import React from 'react';
import { useTasks } from '../context/TaskContext';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { CheckCircle2, Clock, ListTodo, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon, color }) => (
  <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
    <div style={{ background: color + '15', color: color, padding: 12, borderRadius: 12 }}>
      {icon}
    </div>
    <div>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', fontWeight: 500 }}>{title}</p>
      <h3 style={{ fontSize: 24, fontWeight: 700 }}>{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const { tasks } = useTasks();

  const completed = tasks.filter(t => t.status === 'completed').length;
  const inProgress = tasks.filter(t => t.status === 'in-progress').length;
  const todo = tasks.filter(t => t.status === 'todo').length;

  const chartData = [
    { name: 'Completed', value: completed, color: '#10b981' },
    { name: 'In Progress', value: inProgress, color: '#f59e0b' },
    { name: 'Pending', value: todo, color: '#64748b' },
  ];

  const companyData = Object.entries(
    tasks.reduce((acc, t) => {
      acc[t.company] = (acc[t.company] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, count]) => ({ name, count }));

  return (
    <div>
      <header style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>Welcome Back, Prepared!</h1>
        <p style={{ color: 'var(--text-muted)' }}>Track your placement progress and ace your interviews.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24, marginBottom: 40 }}>
        <StatCard title="Total Tasks" value={tasks.length} icon={<ListTodo />} color="#4f46e5" />
        <StatCard title="Completed" value={completed} icon={<CheckCircle2 />} color="#10b981" />
        <StatCard title="In Progress" value={inProgress} icon={<Clock />} color="#f59e0b" />
        <StatCard title="Overall Score" value={tasks.length ? Math.round((completed / tasks.length) * 100) + '%' : '0%'} icon={<TrendingUp />} color="#8b5cf6" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 24 }}>
        <div className="card">
          <h3 style={{ marginBottom: 24 }}>Preparation Status</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 24 }}>Tasks by Company</h3>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={companyData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
