import express from 'express';
import { patients, type PatientStatus } from './data';

const app = express();
const port = 3001;

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/patients', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  const status = typeof req.query.status === 'string' ? req.query.status : '';
  const limitParam = typeof req.query.limit === 'string' ? req.query.limit : '20';

  const validStatuses: PatientStatus[] = ['active', 'inactive', 'pending'];

  if (status && !validStatuses.includes(status as PatientStatus)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }

  const limit = Number(limitParam);
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
    return res.status(400).json({ error: 'limit must be an integer between 1 and 50.' });
  }

  const normalizedQuery = q.trim().toLowerCase();

  let results = patients.filter((patient) => {
    const matchesQuery =
      normalizedQuery.length === 0 ||
      patient.fullName.toLowerCase().includes(normalizedQuery) ||
      patient.sponsor.toLowerCase().includes(normalizedQuery);

    const matchesStatus = !status || patient.status === status;

    return matchesQuery && matchesStatus;
  });

  const total = results.length;
  results = results.slice(0, limit);

  return res.json({
    data: results,
    meta: {
      total,
      returned: results.length,
      filters: {
        q,
        status: status || null,
        limit
      }
    }
  });
});

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});
