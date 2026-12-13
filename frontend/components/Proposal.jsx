
function Proposal({ idea, student }) {

  if (!idea) return null;

  return (
    <section className="card proposal" id="proposal">

      <h2>Project proposal</h2>

      <p className="status">
        Selected project
      </p>

      <div className="section">
        <h3>Project title</h3>
        <p>{idea.title}</p>
      </div>

      <div className="section">
        <h3>Abstract</h3>
        <p>{idea.description}</p>
      </div>

      <div className="section">
        <h3>Student details</h3>
        <p>Name: {student.name}</p>
        <p>Skills: {student.skills}</p>
        <p>Interests: {student.interests}</p>
        <p>Duration: {student.duration}</p>
      </div>

      <div className="section">
        <h3>Suggested features</h3>
        <p>
          {idea.features?.join(", ") || "Not specified"}
        </p>
      </div>

      <div className="section">
        <h3>Additional requirements</h3>
        <p>{student.constraints || "None specified"}</p>
      </div>

      <div className="section">
        <h3>Next steps</h3>
        <p>
          Research, technology selection,
          feasibility assessment, implementation
          and testing.
        </p>
      </div>

      <button onClick={() => window.print()}>
        Print proposal
      </button>

    </section>
  );
}

export default Proposal;
