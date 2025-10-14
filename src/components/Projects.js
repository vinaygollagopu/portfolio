import React from "react";

function Projects() {
  const projects = [
    {
      title: "Restaurant Management Website",
      tech: "HTML5, CSS3, Bootstrap, JavaScript, jQuery",
      desc: [
        "Developed a responsive restaurant website with online ordering, food gallery, and customer testimonial features.",
        "Implemented a mobile-friendly design using Bootstrap and interactive UI components like sliders and carousels.",
        "Integrated menu display, order-now pages, and newsletter subscription for enhanced user engagement."
      ],
      link: "https://github.com/snpraveen/restaurant-management"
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
