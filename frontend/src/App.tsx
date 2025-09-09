import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import NewReview from './components/NewReview';
import JobList from './components/JobList';
import JobDetail from './components/JobDetail';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '20px' }}>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '20px' }}>New Review</Link>
          <Link to="/jobs">My Jobs</Link>
        </nav>

        <Routes>
          <Route path="/" element={<NewReview />} />
          <Route path="/jobs" element={<JobList />} />
          <Route path="/job/:id" element={<JobDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
