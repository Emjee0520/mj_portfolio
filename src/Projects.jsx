import { useState } from "react";
import ProjectCard from "./ProjectCard.jsx";

// Sample data: an array (list) of objects
const projects = [
  { id: 1, title: "Simple Calculator", category: "Web", image: "/images/calculator.jpg", alt: "Grey cover image with the word Web", description: "A simple calculator app built with C# to perform simple arithmetic operations." },
  { id: 2, title: "INTEL Social Media Background", category: "Design", image: "/images/affinity.jpg", alt: "Grey cover image with the word Design", description: "A design for a media background made using Affinity and Canva creating a visual and appealing look." },
  { id: 3, title: "Clinic Reservation System", category: "School", image: "/images/reservation.jpg", alt: "Grey cover image with the word School", description: "A system built for clinic reservation for the campus for easy reservation management." },
  { id: 4, title: "Own Portfolio", category: "Web", image: "/images/portfolio.png", alt: "Grey cover image with the word Web", description: "A personal portfolio website built with React." },
];

const categories = ["All", "Web", "Design", "School"];

function Projects() {
  // STATE: "category" remembers which button was clicked.
  // When setCategory is called, React re-draws this component.
  const [category, setCategory] = useState("All");

  // Pick which projects to show. filter() keeps only the ones that match.
  let shown = projects;
  if (category !== "All") {
    shown = projects.filter((project) => project.category === category);
  }

  return (
    <section id="projects">
      <h2>Projects</h2>

      {/* One button for each category */}
      <div className="buttons">
        {categories.map((name) => (
          <button
            key={name}
            className={name === category ? "btn active" : "btn"}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <p>Showing {shown.length} project(s)</p>

      {/* Make one ProjectCard for each project, passing the data as props */}
      <div className="grid">
        {shown.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            category={project.category}
            image={project.image}
            alt={project.alt}
            description={project.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
