import React from "react";

function Projects() {
  const projects = [
    {
      title: "Image Gallery",
      tech: "React",
      desc: [
        "Built an interactive gallery component to display images dynamically with smooth transitions and adaptive layouts for all screen sizes..",
        "Utilized React hooks (useState, useEffect) and reusable components for cleaner, maintainable, and scalable UI design..",
        "Used CSS/Tailwind (or your styling method) for hover effects, grid layout, and lightbox/modal preview for better visual interaction.."
      ],
      link: "https://github.com/vinaygollagopu/image-gallery"
    },
    {
      title: "Advanced E-Journal Insight Platform Using Elasticsearch",
      tech: "Elasticsearch, React.js, NLP Libraries",
      desc: [
        "Developed a scalable e-journal search and analytics platform using Elasticsearch for real-time indexing and semantic search.",
        "Built an interactive dashboard to visualize publication trends and insights."
      ],
      link: "https://github.com/snpraveen/e-journal-insight-platform"
    }
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((p, index) => (
          <div key={index} className="card">
            <h3>{p.title}</h3>
            <p><strong>Tech Stack:</strong> {p.tech}</p>
            <ul>
              {p.desc.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
           
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
