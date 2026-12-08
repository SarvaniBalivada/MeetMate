import { useState, useEffect } from 'react';
import api from './services/api';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [view, setView] = useState('dashboard');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [meetings, setMeetings] = useState([]);
  const [selected, setSelected] = useState(null);

  const loadMeetings = async () => {
    try {
      const { data } = await api.get('/api/meetings');
      setMeetings(data);
    } catch (e) {
      setError('Failed to load history');
    }
  };

  useEffect(() => { loadMeetings(); }, []);

  const handleExtract = async () => {
    setError('');
    if (notes.trim().length < 10) { setError('Notes must be at least 10 characters'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/api/meetings/extract', { notes });
      setResult(data);
      setNotes('');
      await loadMeetings();
    } catch (e) {
      setError(e.response?.data?.error || 'Extraction failed');
    } finally {
      setLoading(false);
    }
  };

  const openMeeting = async (id) => {
    try {
      const { data } = await api.get(`/api/meetings/${id}`);
      setSelected(data);
      setView('detail');
    } catch (e) { setError('Failed to load meeting'); }
  };

  const deleteMeeting = async (id) => {
    try {
      await api.delete(`/api/meetings/${id}`);
      await loadMeetings();
      if (selected?._id === id) { setSelected(null); setView('history'); }
    } catch (e) { setError('Failed to delete'); }
  };

  return (
    <div className="container py-4">
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary rounded mb-4 px-3">
        <span className="navbar-brand fw-bold">MeetMate</span>
        <div className="navbar-nav">
          <button className="btn btn-link nav-link text-white" onClick={() => setView('dashboard')}>Dashboard</button>
          <button className="btn btn-link nav-link text-white" onClick={() => setView('history')}>History</button>
        </div>
      </nav>

      {error && <div className="alert alert-danger">{error}</div>}

      {view === 'dashboard' && (
        <>
          <div className="card mb-4">
            <div className="card-body">
              <h5 className="card-title">Meeting Notes</h5>
              <textarea className="form-control mb-3" rows={8} value={notes}
                onChange={e => setNotes(e.target.value)} placeholder="Paste meeting notes here..." />
              <button className="btn btn-primary" onClick={handleExtract} disabled={loading}>
                {loading ? 'Processing...' : 'Extract Action Items'}
              </button>
              {loading && <div className="spinner-border spinner-border-sm ms-2" />}
            </div>
          </div>
          {result && (
            <div className="card">
              <div className="card-body">
                <h5>Summary</h5>
                <p>{result.summary}</p>
                <h5>Action Items</h5>
                <div className="row g-3">
                  {result.actionItems.map((a, i) => (
                    <div className="col-md-6" key={i}>
                      <div className="card h-100">
                        <div className="card-body">
                          <h6>{a.task}</h6>
                          <p className="mb-1"><strong>Assignee:</strong> {a.assignee}</p>
                          <p className="mb-0"><strong>Deadline:</strong> {a.deadline}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {result.actionItems.length === 0 && <p className="text-muted">No action items.</p>}
                </div>
                <h5 className="mt-3">Decisions</h5>
                <ul>{result.decisions.map((d, i) => <li key={i}>{d}</li>)}</ul>
                {result.decisions.length === 0 && <p className="text-muted">No decisions.</p>}
                <h5>Next Meeting</h5>
                <p>Date: {result.nextMeeting.date} | Time: {result.nextMeeting.time}</p>
                <p>Agenda: {result.nextMeeting.agenda}</p>
              </div>
            </div>
          )}
        </>
      )}

      {view === 'history' && (
        <div className="card">
          <div className="card-body">
            <h5>Meeting History</h5>
            {meetings.length === 0 && <p className="text-muted">No meetings yet.</p>}
            <ul className="list-group">
              {meetings.map(m => (
                <li key={m._id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>{new Date(m.createdAt).toLocaleString()} — {m.summary?.slice(0, 60)}</span>
                  <div>
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => openMeeting(m._id)}>Open</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => deleteMeeting(m._id)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {view === 'detail' && selected && (
        <div className="card">
          <div className="card-body">
            <button className="btn btn-sm btn-secondary mb-3" onClick={() => setView('history')}>Back</button>
            <h5>Summary</h5>
            <p>{selected.summary}</p>
            <h5>Action Items</h5>
            <div className="row g-3">
              {selected.actionItems.map((a, i) => (
                <div className="col-md-6" key={i}>
                  <div className="card h-100">
                    <div className="card-body">
                      <h6>{a.task}</h6>
                      <p className="mb-1"><strong>Assignee:</strong> {a.assignee}</p>
                      <p className="mb-0"><strong>Deadline:</strong> {a.deadline}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <h5 className="mt-3">Decisions</h5>
            <ul>{selected.decisions.map((d, i) => <li key={i}>{d}</li>)}</ul>
            <h5>Next Meeting</h5>
            <p>Date: {selected.nextMeeting.date} | Time: {selected.nextMeeting.time}</p>
            <p>Agenda: {selected.nextMeeting.agenda}</p>
            <h6 className="mt-3">Original Notes</h6>
            <pre className="bg-light p-3 rounded">{selected.notes}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
