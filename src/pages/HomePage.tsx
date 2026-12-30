import { Link } from 'react-router';

function HomePage() {
  return (
    <section>
      <h1>Welcome to Fitness Class Booking</h1>
      <p>Browse yoga, HIIT, spin, Pilates, strength and Zumba classes.</p>
      <Link to="/classes">View all classes</Link>
    </section>
  );
}

export default HomePage;
