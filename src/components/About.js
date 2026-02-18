import React from 'react';

function About() {
  return (
    <div className="page-section">
      <div className="container">
        <h2 className="fw-bold mb-4 text-center">About Me</h2>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-sm mb-4">
              <div className="card-body p-4">
                <h5 className="fw-semibold">Background</h5>
                <p className="text-muted">
                  I'm Gian S. Candelario, a Information Technology student with a strong interest
                  in web development and software engineering. I enjoy solving problems
                  through code and continuously improving my skills.
                </p>
              </div>
            </div>
            <div className="card shadow-sm mb-4">
              <div className="card-body p-4">
                <h5 className="fw-semibold">Education</h5>
                <p className="text-muted">
                  Currently pursuing a Bachelor of Science in Information Technology.
                  I have taken courses in data structures, algorithms, web development,
                  and software development principles.
                </p>
              </div>
            </div>
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h5 className="fw-semibold">Hobbies & Interests</h5>
                <p className="text-muted">
                  When I'm not coding, I enjoy playing video games, watching tech tutorials,
                  exploring new frameworks, and spending time with friends and family.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;