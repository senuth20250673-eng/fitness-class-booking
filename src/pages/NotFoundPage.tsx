import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section>
      <h1>Page Not Found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link to="/">Go back home</Link>
    </section>
  );
}

export default NotFoundPage;