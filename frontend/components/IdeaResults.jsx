
function IdeaResults({
  ideas,
  loading,
  error,
  onSelect
}) {
  return (
    <section className="card" id="results">

      <h2>Project recommendations</h2>

      <p className="muted">
        Your personalized ideas will appear here.
      </p>

      {loading && (
        <p className="message">
          Connecting to ProjectMentor...
        </p>
      )}

      {error && (
        <p className="error">{error}</p>
      )}

      {!loading && !error && ideas.length === 0 && (
        <div className="empty">
          <div>✦</div>
          <p>Waiting for your requirements...</p>
        </div>
      )}

      {ideas.map((idea, index) => (
        <div className="idea" key={index}>

          <span className="tag">
            Recommended idea {index + 1}
          </span>

          <h3>{idea.title}</h3>

          <p>{idea.description}</p>

          {Array.isArray(idea.features) && (
            <p>
              <strong>Features:</strong>{" "}
              {idea.features.join(", ")}
            </p>
          )}

          <button
            type="button"
            onClick={() => onSelect(idea)}
          >
            Select Project
          </button>

        </div>
      ))}

    </section>
  );
}

export default IdeaResults;
