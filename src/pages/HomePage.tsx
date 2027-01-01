import { Link } from 'react-router';
import ClassCard from '../components/ClassCard';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useClasses } from '../hooks/useClasses';

const UPCOMING_COUNT = 3;

function HomePage() {
  const { classes, isLoading, error, reload } = useClasses();
  const upcomingClasses = classes.slice(0, UPCOMING_COUNT);

  return (
    <>
      <section>
        <h1>Welcome to Fitness Class Booking</h1>
        <p>Browse yoga, HIIT, spin, Pilates, strength and Zumba classes.</p>
        <Link to="/classes">View all classes</Link>
      </section>

      <section aria-labelledby="upcoming-heading">
        <h2 id="upcoming-heading">Upcoming classes</h2>

        {isLoading && <LoadingSpinner message="Loading upcoming classes..." />}

        {error && <ErrorMessage message={error} onRetry={reload} />}

        {!isLoading && !error && upcomingClasses.length === 0 && (
          <EmptyState
            title="No upcoming classes"
            message="Check back soon for new classes."
          />
        )}

        {!isLoading && !error && upcomingClasses.length > 0 && (
          <div className="class-grid">
            {upcomingClasses.map((fitnessClass) => (
              <ClassCard key={fitnessClass.id} fitnessClass={fitnessClass} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default HomePage;
