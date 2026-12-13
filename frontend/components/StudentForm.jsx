
function StudentForm({
  student,
  handleChange,
  handleSubmit,
  loading
}) {
  return (
    <section className="card" id="form">

      <h2>Tell us about yourself</h2>

      <p className="muted">
        Enter your details to discover suitable projects.
      </p>

      <form onSubmit={handleSubmit}>

        <label>Your name</label>
        <input
          name="name"
          value={student.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />

        <label>Your technical skills</label>
        <input
          name="skills"
          value={student.skills}
          onChange={handleChange}
          placeholder="Python, Java, SQL..."
          required
        />

        <label>Your interests</label>
        <input
          name="interests"
          value={student.interests}
          onChange={handleChange}
          placeholder="AI, Healthcare, Security..."
          required
        />

        <label>Experience level</label>
        <select
          name="level"
          value={student.level}
          onChange={handleChange}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <label>Available duration</label>
        <select
          name="duration"
          value={student.duration}
          onChange={handleChange}
        >
          <option>2 days</option>
          <option>1 week</option>
          <option>2 weeks</option>
          <option>1 month</option>
        </select>

        <label>Additional requirements</label>
        <textarea
          name="constraints"
          value={student.constraints}
          onChange={handleChange}
          rows="3"
          placeholder="Any special requirements?"
        />

        <button
          className="submit"
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Generating..."
            : "Generate Project Ideas →"}
        </button>

      </form>
    </section>
  );
}

export default StudentForm;
