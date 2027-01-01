import { useEffect } from 'react';
import { useClassStore } from '../store/classStore';
import type { FitnessClass } from '../types/fitnessClass';

interface UseClassesResult {
  classes: FitnessClass[];
  isLoading: boolean;
  error: string | null;
  reload: () => void;
}

export function useClasses(): UseClassesResult {
  const classes = useClassStore((state) => state.classes);
  const isLoading = useClassStore((state) => state.isLoading);
  const error = useClassStore((state) => state.error);
  const hasLoaded = useClassStore((state) => state.hasLoaded);
  const loadClasses = useClassStore((state) => state.loadClasses);

  // Load from the JSON file only the first time any page needs the data.
  useEffect(() => {
    if (!hasLoaded) {
      void loadClasses();
    }
  }, [hasLoaded, loadClasses]);

  return {
    classes,
    // Treat "not loaded yet and no error" as loading, so pages never
    // flash the empty state before the first request starts.
    isLoading: isLoading || (!hasLoaded && !error),
    error,
    reload: () => void loadClasses(),
  };
}

interface UseClassResult {
  fitnessClass: FitnessClass | null;
  isLoading: boolean;
  error: string | null;
  reload: () => void;
}

export function useClass(id: number): UseClassResult {
  const { classes, isLoading, error, reload } = useClasses();
  const fitnessClass = classes.find((item) => item.id === id) ?? null;

  return { fitnessClass, isLoading, error, reload };
}