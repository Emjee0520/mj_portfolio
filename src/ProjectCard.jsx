import { useState } from "react";

// PROPS: title, category, image, alt, and description come from the parent (Projects).
// Props are read-only: this component only uses them, it never changes them.
function ProjectCard(props) {
  // STATE: showDetails is true or false. Clicking the button flips it.
  const [showDetails, setShowDetails] = useState(false);

  return (
    <article className="card">
      <img src={props.image} alt={props.alt} />
      <h3>{props.title}</h3>
      <p>{props.category}</p>

      {/* Only show the description when showDetails is true */}
      {showDetails && <p>{props.description}</p>}

      <button className="btn" onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide details" : "Show details"}
      </button>
    </article>
  );
}

export default ProjectCard;
