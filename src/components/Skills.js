import React from 'react';

const skillsList = ['React', 'JavaScript', 'HTML5', 'CSS3', 'Git', 'Node.js','Java'];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills">
        {skillsList.map(skill => (
          <span key={skill} className="skill">{skill}</span>
        ))}
      </div>
    </section>
  );
}
