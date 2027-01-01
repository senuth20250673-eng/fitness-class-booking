import { Link } from 'react-router';
import ClassCard from '../components/ClassCard';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useClasses } from '../hooks/useClasses';

function ClassListPage() {
  const { classes, isLoading, error, reload } = useClasses();

  if (isLoading) return <LoadingSpinner message="Loading classes..." />;

  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  if (classes.length === 0) {
    return (
      <EmptyState
        title="No classes yet"
        message="There are no fitness classes to show."
        action={<Link to="/classes/new">Add the first class</Link>}
      />
    );
  }

  return (
    <section>
      <h1>Fitness Classes ({classes.length})</h1>
      <div className="class-grid">
        {classes.map((fitnessClass) => (
          <ClassCard key={fitnessClass.id} fitnessClass={fitnessClass} />
        ))}
      </div>
    </section>
  );
}

export default ClassListPage;