import { Link, useParams } from 'react-router';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { useClass } from '../hooks/useClasses';
import { formatDate } from '../utils/formatDate';

function ClassDetailsPage() {
  const { id } = useParams();
  const classId = Number(id);
  const { fitnessClass, isLoading, error, reload } = useClass(classId);

  if (isLoading) return <LoadingSpinner message="Loading class details..." />;

  if (error || !fitnessClass) {
    return (
      <section>
        <h1>Class Details</h1>
        <ErrorMessage message={error ?? 'Class not found.'} onRetry={reload} />
        <Link to="/classes">Back to classes</Link>
      </section>
    );
  }

  const { name, instructor, category, date, durationMinutes, capacity, description } =
    fitnessClass;

  return (
    <article className="class-details">
      <Link to="/classes">← Back to classes</Link>
      <p className="class-category">{category}</p>
      <h1>{name}</h1>
      <p>{description}</p>
      <dl className="class-info">
        <div>
          <dt>Instructor</dt>
          <dd>{instructor}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{formatDate(date)}</dd>
        </div>
        <div>
          <dt>Duration</dt>
          <dd>{durationMinutes} minutes</dd>
        </div>
        <div>
          <dt>Capacity</dt>
          <dd>{capacity} people</dd>
        </div>
      </dl>
    </article>
  );
}

export default ClassDetailsPage;