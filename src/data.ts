export type PatientStatus = 'active' | 'inactive' | 'pending';

export interface PatientRecord {
  id: string;
  fullName: string;
  dateOfBirth: string;
  status: PatientStatus;
  sponsor: string;
  lastUpdated: string;
}

export const patients: PatientRecord[] = [
  {
    id: 'P-1001',
    fullName: 'Anna Martinez',
    dateOfBirth: '1987-04-12',
    status: 'active',
    sponsor: 'Naval Medical Center',
    lastUpdated: '2025-02-14T10:15:00Z'
  },
  {
    id: 'P-1002',
    fullName: 'James Holloway',
    dateOfBirth: '1979-11-03',
    status: 'inactive',
    sponsor: 'Walter Reed Clinic',
    lastUpdated: '2025-01-22T08:30:00Z'
  },
  {
    id: 'P-1003',
    fullName: 'Priya Shah',
    dateOfBirth: '1992-06-21',
    status: 'active',
    sponsor: 'Defense Health Region East',
    lastUpdated: '2025-02-28T14:45:00Z'
  },
  {
    id: 'P-1004',
    fullName: 'Marcus Bennett',
    dateOfBirth: '1984-09-09',
    status: 'pending',
    sponsor: 'Naval Medical Center',
    lastUpdated: '2025-03-01T12:00:00Z'
  },
  {
    id: 'P-1005',
    fullName: 'Elena Petrova',
    dateOfBirth: '1990-01-17',
    status: 'active',
    sponsor: 'Brooke Army Medical Center',
    lastUpdated: '2025-02-10T16:20:00Z'
  },
  {
    id: 'P-1006',
    fullName: 'Noah Kim',
    dateOfBirth: '2001-08-30',
    status: 'pending',
    sponsor: 'Defense Health Region West',
    lastUpdated: '2025-02-27T09:05:00Z'
  },
  {
    id: 'P-1007',
    fullName: 'Sofia Ramirez',
    dateOfBirth: '1988-12-05',
    status: 'inactive',
    sponsor: 'Walter Reed Clinic',
    lastUpdated: '2025-01-18T11:40:00Z'
  },
  {
    id: 'P-1008',
    fullName: 'Daniel Cho',
    dateOfBirth: '1995-03-14',
    status: 'active',
    sponsor: 'Brooke Army Medical Center',
    lastUpdated: '2025-03-03T07:55:00Z'
  }
];
