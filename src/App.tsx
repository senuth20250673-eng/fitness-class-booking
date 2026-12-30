import { HashRouter, Route, Routes } from 'react-router';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ClassListPage from './pages/ClassListPage';
import ClassDetailsPage from './pages/ClassDetailsPage';
import LoginPage from './pages/LoginPage';
import AddClassPage from './pages/AddClassPage';
import EditClassPage from './pages/EditClassPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="classes" element={<ClassListPage />} />
          <Route path="classes/new" element={<AddClassPage />} />
          <Route path="classes/:id" element={<ClassDetailsPage />} />
          <Route path="classes/:id/edit" element={<EditClassPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;


