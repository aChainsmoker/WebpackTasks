import { Routes, Route, Link, BrowserRouter } from 'react-router';
import { lazy, Suspense } from 'react';
import './App.css';

const Home = lazy(() => import('./pages/Home'));
const Privacy = lazy(() => import('./pages/Privacy'));

export default function App() {
  return (
    <BrowserRouter>
      <div className="app__container">
        <header className='app_header'>
          <Link to={'/home'}>Home</Link>
          <Link to={'/privacy'}>Privacy</Link>
        </header>
        <main>
          <Suspense>
            <Routes>
              <Route path="/home" element={<Home />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}