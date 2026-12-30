import { Link, useParams } from 'react-router';

function ClassDetailsPage() {
  const { id } = useParams();

  return (
    <section>
      <h1>Class Details</h1>
      <p>Details for class {id} will appear here.</p>
      <Link to="/classes">Back to classes</Link>
    </section>
  );
}

export default ClassDetailsPage;