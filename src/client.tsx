import React, { useEffect, useMemo, useState } from 'react';
import ReactDOM from 'react-dom/client';
import type { PatientRecord, PatientStatus } from './data';

interface ApiResponse {
  data: PatientRecord[];
  meta: {
    total: number;
    returned: number;
    filters: {
      q: string;
      status: PatientStatus | null;
      limit: number;
    };
  };
}

function App() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchParams = useMemo(() => {
    const params = new URLSearchParams();
    params.set('limit', '20');
    if (query.trim()) params.set('q', query.trim());
    if (status) params.set('status', status);
    return params.toString();
  }, [query, status]);

  useEffect(() => {
    let cancelled = false;

    async function loadPatients() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`/api/patients?${searchParams}`);
        if (!response.ok) {
          const body = await response.json().catch(() => ({ error: 'Request failed.' }));
          throw new Error(body.error || 'Request failed.');
        }

        const result = (await response.json()) as ApiResponse;
        if (!cancelled) {
          setPatients(result.data);
          setSummary(`Showing ${result.meta.returned} of ${result.meta.total} matching records`);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unexpected error');
          setPatients([]);
          setSummary('');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadPatients();

    return () => {
      cancelled = true;
    };
  }, [searchParams]);

  return (
    <main style={{ fontFamily: 'Arial, sans-serif', margin: '2rem auto', maxWidth: 960, padding: '0 1rem' }}>
      <header>
        <h1>Secure Patient Directory</h1>
        <p>Search internal patient summaries by name, sponsor, and status.</p>
      </header>

      <section aria-labelledby="filters-heading" style={{ marginBottom: '1.5rem' }}>
        <h2 id="filters-heading" style={{ fontSize: '1.1rem' }}>Search Filters</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <label htmlFor="search-input">Search</label>
            <br />
            <input
              id="search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by patient or sponsor"
              style={{ minWidth: 280, padding: '0.5rem' }}
            />
          </div>

          <div>
            <label htmlFor="status-select">Status</label>
            <br />
            <select
              id="status-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={{ minWidth: 180, padding: '0.5rem' }}
            >
              <option value="">All statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>
      </section>

      <section aria-live="polite" aria-busy={loading}>
        {loading && <p>Loading patient records...</p>}
        {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}
        {!loading && !error && summary && <p><strong>{summary}</strong></p>}

        {!loading && !error && (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '0.5rem' }}>ID</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '0.5rem' }}>Patient</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '0.5rem' }}>DOB</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '0.5rem' }}>Status</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '0.5rem' }}>Sponsor</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '0.5rem' }}>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>{patient.id}</td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>{patient.fullName}</td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>{patient.dateOfBirth}</td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem', textTransform: 'capitalize' }}>{patient.status}</td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>{patient.sponsor}</td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '0.5rem' }}>{new Date(patient.lastUpdated).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
