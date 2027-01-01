import { useEffect, useState } from 'react';
import { getAllClasses, getClassById } from '../services/classService';
import type { FitnessClass } from '../types/fitnessClass';

function toErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : 'Something went wrong.';
}

interface UseClassesResult {
  classes: FitnessClass[];
  isLoading: boolean;
  error: string | null;
  reload: () => void;
}

export function useClasses(): UseClassesResult {
  const [classes, setClasses] = useState<FitnessClass[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState<number>(0);

  useEffect(() => {
    let ignore = false;

    getAllClasses()
      .then((data) => {
        if (!ignore) setClasses(data);
      })
      .catch((err: unknown) => {
        if (!ignore) setError(toErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadCount]);

  function reload() {
    setIsLoading(true);
    setError(null);
    setReloadCount((count) => count + 1);
  }

  return { classes, isLoading, error, reload };
}

interface UseClassResult {
  fitnessClass: FitnessClass | null;
  isLoading: boolean;
  error: string | null;
  reload: () => void;
}

export function useClass(id: number): UseClassResult {
  const [fitnessClass, setFitnessClass] = useState<FitnessClass | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState<number>(0);

  useEffect(() => {
    let ignore = false;

    getClassById(id)
      .then((data) => {
        if (!ignore) setFitnessClass(data);
      })
      .catch((err: unknown) => {
        if (!ignore) setError(toErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id, reloadCount]);

  function reload() {
    setIsLoading(true);
    setError(null);
    setReloadCount((count) => count + 1);
  }

  return { fitnessClass, isLoading, error, reload };
}
