import React from 'react';

function Home() {
  return (
    <div className="page-section d-flex align-items-center justify-content-center">
      <div className="text-center px-3">
        <h1 className="display-4 fw-bold mb-3">Welcome to My Profile!</h1>
        <p className="lead text-muted mb-4">Hi, I'm <strong>Gian S. Candelario</strong> 👋</p>
        <div className="card shadow-sm mx-auto" style={{ maxWidth: '600px' }}>
          <div className="card-body p-4">
            <h5 className="card-title fw-semibold">Career Goal</h5>
            <p className="card-text text-muted">
              My goal is to become a skilled web developer who builds meaningful,
              user-friendly web applications. I am passionate about continuous learning
              and creating software solutions that make a real impact.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;