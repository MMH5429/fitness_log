// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import { Dumbbell, Flame, Activity, Plus, Database } from 'lucide-react';
import { addWorkout, getWorkouts, getPRs, getSummary } from './api';
import './App.css';

function App() {
  const [workouts, setWorkouts] = useState([]);
  const [prs, setPrs] = useState([]);
  const [summary, setSummary] = useState([]);
  const [filter, setFilter] = useState('');

  const initialFormState = {
    exerciseName: '', workoutType: 'Strength', workoutDate: new Date().toISOString().split('T')[0],
    sets: 0, reps: 0, weight: 0, time: 0, distance: 0, incline: 0, intensity: 0, points: 0
  };

  const [formData, setFormData] = useState(initialFormState);

  const fetchData = async () => {
    const [workoutsRes, prsRes, summaryRes] = await Promise.all([
      getWorkouts(filter), getPRs(), getSummary()
    ]);
    setWorkouts(workoutsRes.data);
    setPrs(prsRes.data);
    setSummary(summaryRes.data);
  };

  useEffect(() => {
    fetchData();
  }, [filter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addWorkout(formData);
    fetchData();
    setFormData({ ...initialFormState, workoutType: formData.workoutType, workoutDate: formData.workoutDate });
  };

  // Calculate stats for "This Week"
  const totalWorkouts = summary.reduce((acc, curr) => acc + curr.totalWorkouts, 0);
  const totalSets = summary.reduce((acc, curr) => acc + curr.totalSets, 0);
  const uniqueTypes = summary.length;

  const renderDetails = (workout) => {
    switch (workout.workoutType) {
      case 'Strength': return `${workout.sets} Sets × ${workout.reps} Reps @ ${workout.weight}kg`;
      case 'Cardio': return `${workout.time}m • ${workout.distance}km • Inc: ${workout.incline}`;
      case 'Yoga': return `${workout.time}m • Intensity: ${workout.intensity}/10`;
      case 'Sports': return `${workout.time}m • ${workout.points} pts`;
      default: return '-';
    }
  };

  const filterOptions = [
    { label: 'ALL', value: '' },
    { label: 'CARDIO', value: 'Cardio' },
    { label: 'STRENGTH', value: 'Strength' },
    { label: 'YOGA', value: 'Yoga' },
    { label: 'SPORTS', value: 'Sports' }
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="header">
        <div className="logo-icon">
          <Dumbbell size={24} color="#000" />
        </div>
        <div className="header-text">
          <h1>FitnessLog</h1>
          <p>Track • Progress • Conquer</p>
        </div>
      </header>

      <div className="main-grid">
        {/* LEFT COLUMN */}
        <div className="left-panel">
          
          {/* Form Card */}
          <div className="card">
            <h3 className="card-title">Log Workout</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Exercise Name</label>
                <input type="text" placeholder="e.g. Bench Press" required 
                  value={formData.exerciseName} onChange={e => setFormData({...formData, exerciseName: e.target.value})} />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Type</label>
                  <select value={formData.workoutType} onChange={e => setFormData({...formData, workoutType: e.target.value})}>
                    <option value="Strength">Strength</option>
                    <option value="Cardio">Cardio</option>
                    <option value="Yoga">Yoga</option>
                    <option value="Sports">Sports</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" value={formData.workoutDate} onChange={e => setFormData({...formData, workoutDate: e.target.value})} />
                </div>
              </div>

              {/* DYNAMIC FIELDS */}
              {formData.workoutType === 'Strength' && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Sets</label>
                      <input type="number" min="0" value={formData.sets || ''} onChange={e => setFormData({...formData, sets: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Reps</label>
                      <input type="number" min="0" value={formData.reps || ''} onChange={e => setFormData({...formData, reps: e.target.value})} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Weight (kg)</label>
                    <input type="number" min="0" value={formData.weight || ''} onChange={e => setFormData({...formData, weight: e.target.value})} />
                  </div>
                </>
              )}

              {formData.workoutType === 'Cardio' && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Time (min)</label>
                      <input type="number" min="0" value={formData.time || ''} onChange={e => setFormData({...formData, time: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Distance (km)</label>
                      <input type="number" min="0" value={formData.distance || ''} onChange={e => setFormData({...formData, distance: e.target.value})} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Incline</label>
                    <input type="number" min="0" value={formData.incline || ''} onChange={e => setFormData({...formData, incline: e.target.value})} />
                  </div>
                </>
              )}

              {formData.workoutType === 'Yoga' && (
                <div className="form-row">
                  <div className="form-group">
                    <label>Time (min)</label>
                    <input type="number" min="0" value={formData.time || ''} onChange={e => setFormData({...formData, time: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Intensity (1-10)</label>
                    <input type="number" min="0" max="10" value={formData.intensity || ''} onChange={e => setFormData({...formData, intensity: e.target.value})} />
                  </div>
                </div>
              )}

              {formData.workoutType === 'Sports' && (
                <div className="form-row">
                  <div className="form-group">
                    <label>Time (min)</label>
                    <input type="number" min="0" value={formData.time || ''} onChange={e => setFormData({...formData, time: e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Points/Score</label>
                    <input type="number" min="0" value={formData.points || ''} onChange={e => setFormData({...formData, points: e.target.value})} />
                  </div>
                </div>
              )}

              <button type="submit" className="submit-btn">
                <Plus size={18} /> ADD WORKOUT
              </button>
            </form>
          </div>

          {/* This Week Stats Card */}
          <div className="card">
            <h3 className="card-title">This Week</h3>
            <div className="stats-grid">
              <div className="stat-box">
                <Flame className="stat-icon" size={20} />
                <div className="stat-value">{totalWorkouts}</div>
                <div className="stat-label">Workouts</div>
              </div>
              <div className="stat-box">
                <Database className="stat-icon" size={20} />
                <div className="stat-value">{totalSets}</div>
                <div className="stat-label">Total Sets</div>
              </div>
              <div className="stat-box">
                <Activity className="stat-icon" size={20} />
                <div className="stat-value">{uniqueTypes}</div>
                <div className="stat-label">Types</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="right-panel">
          
          <div className="filter-header">
            <h2>Workout Log</h2>
            <div className="filter-pills">
              {filterOptions.map(opt => (
                <button 
                  key={opt.label}
                  className={`filter-btn ${filter === opt.value ? 'active' : ''}`}
                  onClick={() => setFilter(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="table-container">
            {workouts.length === 0 ? (
              <div className="empty-state">
                <Dumbbell size={48} className="empty-icon" />
                <h3>NO WORKOUTS YET</h3>
                <p>Log your first workout to get started</p>
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Exercise</th>
                    <th>Type</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {workouts.map(w => (
                    <tr key={w._id}>
                      <td style={{ color: 'var(--text-muted)' }}>
                        {new Date(w.workoutDate).toLocaleDateString('en-GB')}
                      </td>
                      <td style={{ fontWeight: '500' }}>{w.exerciseName}</td>
                      <td><span className="type-badge">{w.workoutType}</span></td>
                      <td style={{ color: 'var(--text-muted)' }}>{renderDetails(w)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* PRs Section below table (only shows if there are PRs) */}
          {prs.length > 0 && (
            <div className="card" style={{ marginTop: '30px' }}>
              <h3 className="card-title">Personal Records</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
                {prs.map(pr => (
                  <div key={pr._id} style={{ backgroundColor: 'var(--bg-input)', padding: '15px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px' }}>{pr._id}</div>
                    <div style={{ fontSize: '18px', fontWeight: '600', color: 'var(--accent)' }}>{pr.maxWeight} kg</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;