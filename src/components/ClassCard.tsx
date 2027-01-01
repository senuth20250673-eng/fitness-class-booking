import { Link } from 'react-router';
import type { FitnessClass } from '../types/fitnessClass';
import { formatDate } from '../utils/formatDate';

interface ClassCardProps {
    fitnessClass: FitnessClass;
}

function ClassCard({ fitnessClass }: ClassCardProps) {
    const { id, name, instructor, category, date, durationMinutes } = fitnessClass;

    return (
        <article className="class-card">
            <p className="class-category">{category}</p>
            <h2 className="class-card-title">{name}</h2>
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
                    <dd>{durationMinutes} min</dd>
                </div>
            </dl>
            <Link to={`/classes/${id}`} aria-label={`View details for ${name}`}>
                View details
            </Link>
        </article>
    );
}

export default ClassCard;