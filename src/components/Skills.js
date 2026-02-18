import React from 'react';

const skills = [
  { name: 'JavaScript', level: 'Intermediate' },
  { name: 'React.js', level: 'Intermediate' },
  { name: 'HTML & CSS', level: 'Advanced' },
  { name: 'Bootstrap', level: 'Intermediate' },
  { name: 'Python', level: 'Beginner' },
  { name: 'Git & GitHub', level: 'Intermediate' },
];

function Skills() {
  return (
    <div className="page-section">
      <div className="container">
        <h2 className="fw-bold mb-4 text-center">My Skills</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <ul className="list-group shadow-sm">
              {skills.map((skill, index) => (
                <li
                  key={index}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span className="fw-medium">{skill.name}</span>
                  <span
                    className={`badge rounded-pill ${
                      skill.level === 'Advanced'
                        ? 'bg-success'
                        : skill.level === 'Intermediate'
                        ? 'bg-primary'
                        : 'bg-secondary'
                    }`}
                  >
                    {skill.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;