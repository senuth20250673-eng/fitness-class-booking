import type { FitnessClass } from '../types/fitnessClass';

// The JSON path lives in ONE place only.
// BASE_URL comes from the base setting in vite.config.ts('/fitness-class-booking/').
const CLASSES_URL = `${import.meta.env.BASE_URL}data/classes.json`;

// Simulated network delay so loading states are visible.
const SIMULATED_DELAY_MS = 500;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getAllClasses(): Promise<FitnessClass[]> {
  await delay(SIMULATED_DELAY_MS);

  const response = await fetch(CLASSES_URL);

  if (!response.ok) {
    throw new Error(`Could not load classes (status ${response.status}).`);
  }

  try {
    const data: FitnessClass[] = await response.json();
    return data;
  } catch {
    throw new Error('Could not load classes: the data file is missing or invalid.');
  }
}

export async function getClassById(id: number): Promise<FitnessClass> {
  const classes = await getAllClasses();
  const found = classes.find((fitnessClass) => fitnessClass.id === id);

  if (!found) {
    throw new Error(`Class with id ${id} was not found.`);
  }

  return found;
}