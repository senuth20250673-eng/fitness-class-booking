import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getAllClasses } from '../services/classService';
import type { FitnessClass } from '../types/fitnessClass';

function ClassListPage() {
  const [classes, setClasses] = useState<FitnessClass[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getAllClasses()
      .then((data) => setClasses(data))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Something went wrong.');
      })
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <p>Loading classes...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (classes.length === 0) return <p>No classes found.</p>;

  return (
    <section>
      <h1>Fitness Classes ({classes.length})</h1>
      <ul>
        {classes.map((fitnessClass) => (
          <li key={fitnessClass.id}>
            <Link to={`/classes/${fitnessClass.id}`}>{fitnessClass.name}</Link>
            {' – '}
            {fitnessClass.instructor}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ClassListPage;