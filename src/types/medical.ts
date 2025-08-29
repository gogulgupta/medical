// Core medical data types for RapidTriage

export type TriageLevel = 1 | 2 | 3 | 4 | 5;

export interface Patient {
  id: string;
  hospitalId: string;
  mrn: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  sex: 'male' | 'female' | 'other';
  phone: string;
  email?: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  languagePreference: string;
  consentSigned: boolean;
}

export interface Vitals {
  id: string;
  encounterId: string;
  timestamp: string;
  heartRate?: number;
  respiratoryRate?: number;
  systolicBP?: number;
  diastolicBP?: number;
  spo2?: number;
  temperatureC?: number;
  gcsTotal?: number;
  painScore?: number; // 0-10 scale
}

export interface Encounter {
  id: string;
  hospitalId: string;
  patientId: string;
  arrivalMode: 'walk-in' | 'ambulance' | 'referral';
  arrivalTime: string;
  chiefComplaint: string;
  symptomList: string[];
  allergies: string[];
  medications: string[];
  pregnancyStatus?: boolean;
  specialFlags: string[];
  status: 'intake' | 'triage' | 'waiting' | 'called' | 'in-room' | 'treated' | 'discharged';
}

export interface TriageAssessment {
  id: string;
  encounterId: string;
  nurseId: string;
  triageScore: number; // 0-100
  triageLevel: TriageLevel;
  aiReasoning: string;
  redFlags: string[];
  manualOverride: boolean;
  overrideReason?: string;
  nextReEvalAt: string;
  completedAt: string;
}

export interface QueueItem {
  id: string;
  hospitalId: string;
  departmentId: string;
  encounterId: string;
  priorityLevel: TriageLevel;
  priorityScore: number;
  status: 'waiting' | 'called' | 'in-room' | 'treated' | 'left';
  positionIndex: number;
  etaMinutes: number;
  lastRecalculatedAt: string;
  patient: Patient;
  encounter: Encounter;
  assessment?: TriageAssessment;
  vitals?: Vitals;
}

export interface Department {
  id: string;
  hospitalId: string;
  name: string;
  isActive: boolean;
  serviceHours: {
    open: string;
    close: string;
  };
}

export interface Hospital {
  id: string;
  name: string;
  country: string;
  timezone: string;
  address: string;
  contactPhone: string;
}

export interface User {
  id: string;
  hospitalId: string;
  name: string;
  email: string;
  role: 'patient' | 'nurse' | 'triage-nurse' | 'doctor' | 'admin' | 'super-admin';
  departmentId?: string;
  status: 'active' | 'inactive';
}

// Triage scoring configuration
export interface TriageConfig {
  vitals: {
    spo2: number;
    respRate: number;
    hr: number;
    sbp: number;
    temperature: number;
    gcs: number;
  };
  flags: {
    chestPain: number;
    strokeSigns: number;
    activeBleed: number;
    severePain: number;
  };
  arrivalMode: {
    ambulance: number;
    walkin: number;
  };
  agingPerMin: number;
  levelThresholds: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

// Red flag symptoms that require immediate attention
export const RED_FLAG_SYMPTOMS = [
  'chest-pain',
  'difficulty-breathing',
  'unconscious',
  'severe-bleeding',
  'stroke-symptoms',
  'severe-allergic-reaction',
  'severe-trauma',
  'cardiac-arrest',
  'choking',
  'seizure-active'
] as const;

export type RedFlagSymptom = typeof RED_FLAG_SYMPTOMS[number];