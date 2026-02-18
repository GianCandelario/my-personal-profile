import React from 'react';

function SubmissionSuccess({ data, onBack }) {
  return (
    <div className="page-section d-flex align-items-center justify-content-center">
      <div className="text-center px-3">
        <div className="card shadow mx-auto" style={{ maxWidth: '500px' }}>
          <div className="card-body p-5">
            <div className="mb-3" style={{ fontSize: '3rem' }}>✅</div>
            <h4 className="fw-bold mb-2">Message Sent!</h4>
            <p className="text-muted mb-4">
              Thank you, <strong>{data.name}</strong>! Your message has been sent.
            </p>
            <ul className="list-group list-group-flush text-start mb-4">
              <li className="list-group-item">
                <strong>Name:</strong> {data.name}
              </li>
              <li className="list-group-item">
                <strong>Email:</strong> {data.email}
              </li>
              <li className="list-group-item">
                <strong>Message:</strong> {data.message}
              </li>
            </ul>
            <button className="btn btn-dark w-100" onClick={onBack}>
              ← Send Another Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubmissionSuccess;