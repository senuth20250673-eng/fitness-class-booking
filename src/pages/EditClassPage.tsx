import { useParams } from 'react-router';

function EditClassPage() {
  const { id } = useParams();

  return (
    <section>
      <h1>Edit Class</h1>
      <p>The edit form for class {id} will be added in step 8.</p>
    </section>
  );
}

export default EditClassPage;
