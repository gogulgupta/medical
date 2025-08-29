// Triage scoring algorithm for RapidTriage
import { TriageLevel, Vitals, TriageConfig, RedFlagSymptom } from "@/types/medical";

// Default triage configuration
export const defaultTriageConfig: TriageConfig = {
  vitals: {
    spo2: 0.25,
    respRate: 0.2,
    hr: 0.15,
    sbp: 0.15,
    temperature: 0.05,
    gcs: 0.2
  },
  flags: {
    chestPain: 0.15,
    strokeSigns: 0.25,
    activeBleed: 0.3,
    severePain: 0.1
  },
  arrivalMode: {
    ambulance: 0.1,
    walkin: 0
  },
  agingPerMin: 0.05,
  levelThresholds: {
    1: 85, // Critical
    2: 70, // Urgent
    3: 50, // Semi-urgent
    4: 30, // Standard
    5: 0   // Non-urgent
  }
};

interface TriageInput {
  vitals?: Vitals;
  symptoms: string[];
  arrivalMode: 'walk-in' | 'ambulance' | 'referral';
  painScore: number;
  age: number;
  pregnancyStatus?: boolean;
  waitingMinutes: number;
  chiefComplaint?: string;
}

interface TriageResult {
  score: number;
  level: TriageLevel;
  reasoning: string;
  redFlags: string[];
  requiresImmediate: boolean;
}

// Critical red flag symptoms that require immediate attention
const CRITICAL_RED_FLAGS = [
  'chest-pain',
  'difficulty-breathing', 
  'unconscious',
  'severe-bleeding',
  'stroke-symptoms',
  'cardiac-arrest',
  'choking',
  'seizure-active'
];

// Calculate vital signs score (0-100)
function calculateVitalsScore(vitals: Vitals | undefined, config: TriageConfig): { score: number, reasons: string[] } {
  if (!vitals) return { score: 0, reasons: [] };

  let score = 0;
  const reasons: string[] = [];

  // SpO2 scoring (critical if < 90%)
  if (vitals.spo2 !== undefined) {
    if (vitals.spo2 < 90) {
      score += 30 * config.vitals.spo2;
      reasons.push(`Critical oxygen saturation: ${vitals.spo2}%`);
    } else if (vitals.spo2 < 95) {
      score += 20 * config.vitals.spo2;
      reasons.push(`Low oxygen saturation: ${vitals.spo2}%`);
    } else if (vitals.spo2 < 98) {
      score += 10 * config.vitals.spo2;
    }
  }

  // Respiratory rate (normal: 12-20)
  if (vitals.respiratoryRate !== undefined) {
    if (vitals.respiratoryRate > 30 || vitals.respiratoryRate < 8) {
      score += 25 * config.vitals.respRate;
      reasons.push(`Critical respiratory rate: ${vitals.respiratoryRate}/min`);
    } else if (vitals.respiratoryRate > 24 || vitals.respiratoryRate < 10) {
      score += 15 * config.vitals.respRate;
      reasons.push(`Abnormal respiratory rate: ${vitals.respiratoryRate}/min`);
    }
  }

  // Heart rate (normal: 60-100)
  if (vitals.heartRate !== undefined) {
    if (vitals.heartRate > 130 || vitals.heartRate < 50) {
      score += 20 * config.vitals.hr;
      reasons.push(`Critical heart rate: ${vitals.heartRate} BPM`);
    } else if (vitals.heartRate > 110 || vitals.heartRate < 55) {
      score += 12 * config.vitals.hr;
      reasons.push(`Abnormal heart rate: ${vitals.heartRate} BPM`);
    }
  }

  // Blood pressure
  if (vitals.systolicBP !== undefined) {
    if (vitals.systolicBP < 90 || vitals.systolicBP > 200) {
      score += 25 * config.vitals.sbp;
      reasons.push(`Critical blood pressure: ${vitals.systolicBP}/${vitals.diastolicBP || 'unknown'}`);
    } else if (vitals.systolicBP < 100 || vitals.systolicBP > 180) {
      score += 15 * config.vitals.sbp;
      reasons.push(`Abnormal blood pressure: ${vitals.systolicBP}/${vitals.diastolicBP || 'unknown'}`);
    }
  }

  // Temperature (normal: 36.1-37.2°C)
  if (vitals.temperatureC !== undefined) {
    if (vitals.temperatureC > 40 || vitals.temperatureC < 35) {
      score += 20 * config.vitals.temperature;
      reasons.push(`Critical temperature: ${vitals.temperatureC}°C`);
    } else if (vitals.temperatureC > 38.5 || vitals.temperatureC < 35.5) {
      score += 10 * config.vitals.temperature;
      reasons.push(`Fever: ${vitals.temperatureC}°C`);
    }
  }

  // Glasgow Coma Scale (normal: 15)
  if (vitals.gcsTotal !== undefined && vitals.gcsTotal < 15) {
    if (vitals.gcsTotal <= 8) {
      score += 35 * config.vitals.gcs;
      reasons.push(`Critical altered consciousness: GCS ${vitals.gcsTotal}`);
    } else if (vitals.gcsTotal <= 12) {
      score += 25 * config.vitals.gcs;
      reasons.push(`Altered consciousness: GCS ${vitals.gcsTotal}`);
    } else {
      score += 10 * config.vitals.gcs;
    }
  }

  return { score: Math.min(score, 100), reasons };
}

// Calculate symptom-based score
function calculateSymptomScore(symptoms: string[], painScore: number, config: TriageConfig): { score: number, reasons: string[], redFlags: string[] } {
  let score = 0;
  const reasons: string[] = [];
  const redFlags: string[] = [];

  // Check for red flag symptoms
  symptoms.forEach(symptom => {
    if (CRITICAL_RED_FLAGS.includes(symptom)) {
      redFlags.push(symptom);
      switch (symptom) {
        case 'chest-pain':
          score += 25;
          reasons.push('Chest pain detected');
          break;
        case 'difficulty-breathing':
          score += 30;
          reasons.push('Difficulty breathing');
          break;
        case 'unconscious':
          score += 40;
          reasons.push('Loss of consciousness');
          break;
        case 'severe-bleeding':
          score += 35;
          reasons.push('Severe bleeding');
          break;
        case 'stroke-symptoms':
          score += 30;
          reasons.push('Possible stroke symptoms');
          break;
        case 'cardiac-arrest':
          score += 50;
          reasons.push('Cardiac arrest');
          break;
        case 'choking':
          score += 45;
          reasons.push('Choking');
          break;
        case 'seizure-active':
          score += 35;
          reasons.push('Active seizure');
          break;
      }
    }
  });

  // Pain score contribution
  if (painScore >= 8) {
    score += 20;
    reasons.push(`Severe pain: ${painScore}/10`);
  } else if (painScore >= 6) {
    score += 12;
    reasons.push(`Moderate-severe pain: ${painScore}/10`);
  } else if (painScore >= 4) {
    score += 6;
  }

  // Other significant symptoms
  if (symptoms.includes('severe-headache')) {
    score += 10;
    reasons.push('Severe headache');
  }
  if (symptoms.includes('fever') && symptoms.includes('severe-headache')) {
    score += 5; // Additional points for combination
    reasons.push('Fever with headache');
  }

  return { score: Math.min(score, 100), reasons, redFlags };
}

// Main triage scoring function
export function calculateTriageScore(input: TriageInput, config: TriageConfig = defaultTriageConfig): TriageResult {
  let totalScore = 0;
  let allReasons: string[] = [];
  let redFlags: string[] = [];

  // Calculate vitals score
  const vitalsResult = calculateVitalsScore(input.vitals, config);
  totalScore += vitalsResult.score;
  allReasons.push(...vitalsResult.reasons);

  // Calculate symptom score
  const symptomResult = calculateSymptomScore(input.symptoms, input.painScore, config);
  totalScore += symptomResult.score;
  allReasons.push(...symptomResult.reasons);
  redFlags = symptomResult.redFlags;

  // Arrival mode bonus
  if (input.arrivalMode === 'ambulance') {
    totalScore += 10 * config.arrivalMode.ambulance;
    allReasons.push('Arrived by ambulance');
  }

  // Age-based adjustments
  if (input.age >= 65) {
    totalScore += 5;
    allReasons.push('Advanced age (>65 years)');
  } else if (input.age < 1) {
    totalScore += 8;
    allReasons.push('Infant (<1 year)');
  } else if (input.age < 3) {
    totalScore += 5;
    allReasons.push('Young child (<3 years)');
  }

  // Pregnancy bonus
  if (input.pregnancyStatus) {
    totalScore += 5;
    allReasons.push('Pregnancy status');
  }

  // Aging factor (anti-starvation)
  const agingBonus = input.waitingMinutes * config.agingPerMin;
  totalScore += agingBonus;
  if (agingBonus > 2) {
    allReasons.push(`Extended wait time: ${input.waitingMinutes} minutes`);
  }

  // Cap the score at 100
  totalScore = Math.min(totalScore, 100);

  // Determine triage level
  let level: TriageLevel = 5;
  if (totalScore >= config.levelThresholds[1]) {
    level = 1;
  } else if (totalScore >= config.levelThresholds[2]) {
    level = 2;
  } else if (totalScore >= config.levelThresholds[3]) {
    level = 3;
  } else if (totalScore >= config.levelThresholds[4]) {
    level = 4;
  }

  // Critical override - any red flags should be at least level 2
  if (redFlags.length > 0 && level > 2) {
    level = 2;
    allReasons.push('Red flag symptoms detected - elevated priority');
  }

  // Multiple red flags = level 1
  if (redFlags.length >= 2 || 
      redFlags.includes('cardiac-arrest') || 
      redFlags.includes('choking') ||
      redFlags.includes('unconscious')) {
    level = 1;
    allReasons.push('Critical symptoms - immediate attention required');
  }

  const reasoning = allReasons.length > 0 
    ? allReasons.join('. ') + '.'
    : 'Standard assessment based on presented information.';

  return {
    score: Math.round(totalScore),
    level,
    reasoning,
    redFlags,
    requiresImmediate: level <= 2
  };
}

// Utility function to get triage level description
export function getTriageLevelDescription(level: TriageLevel): string {
  const descriptions = {
    1: 'Critical - Immediate life-threatening condition requiring instant intervention',
    2: 'Urgent - Serious condition requiring prompt medical attention within 15 minutes',
    3: 'Semi-Urgent - Moderately serious condition requiring attention within 30-60 minutes',
    4: 'Standard - Less serious condition that can wait 1-2 hours for treatment',
    5: 'Non-Urgent - Minor condition that can wait several hours for treatment'
  };
  return descriptions[level];
}

// Calculate estimated wait time based on queue position and triage level
export function calculateEstimatedWaitTime(
  queuePosition: number, 
  triageLevel: TriageLevel,
  departmentStats?: {
    averageServiceTime: Record<TriageLevel, number>;
    currentlyBeingSeen: Record<TriageLevel, number>;
  }
): number {
  // Default service times in minutes by triage level
  const defaultServiceTimes = {
    1: 10, // Critical cases are fast-tracked
    2: 25, // Urgent cases
    3: 35, // Semi-urgent
    4: 30, // Standard
    5: 20  // Non-urgent (often simple cases)
  };

  const serviceTimes = departmentStats?.averageServiceTime || defaultServiceTimes;
  const currentlyBeingSeen = departmentStats?.currentlyBeingSeen || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  // Estimate based on queue position and service time for this triage level
  const baseWaitTime = queuePosition * serviceTimes[triageLevel];
  
  // Account for higher priority patients who might be seen first
  const higherPriorityDelay = Object.entries(currentlyBeingSeen)
    .filter(([levelStr]) => parseInt(levelStr) < triageLevel)
    .reduce((sum, [levelStr, count]) => sum + count * serviceTimes[parseInt(levelStr) as TriageLevel], 0);

  return Math.max(5, baseWaitTime + higherPriorityDelay);
}
