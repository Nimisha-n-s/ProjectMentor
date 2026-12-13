
import { useState } from "react";

import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import IdeaResults from "./components/IdeaResults";
import Proposal from "./components/Proposal";

import { generateIdeas } from "./services/api";

import "./App.css";

function App() {

  const [student, setStudent] = useState({
    name: "",
    skills: "",
    interests: "",
    level: "Beginner",
    duration: "2 days",
    constraints: ""
  });

  const [ideas, setIdeas] = useState([]);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setStudent(prev => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setIdeas([]);
    setSelectedIdea(null);

    try {
      const result = await generateIdeas(student);
      setIdeas(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header />

      <main id="home">

        <div className="hero">
          <small>YOUR AI PROJECT ASSISTANT</small>

          <h1>Build your next big idea.</h1>

          <p>
            Discover project ideas, explore research
            and create a practical project proposal
            with AI assistance.
          </p>
        </div>

        <div className="layout">

          <StudentForm
            student={student}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            loading={loading}
          />

          <IdeaResults
            ideas={ideas}
            loading={loading}
            error={error}
            onSelect={setSelectedIdea}
          />

        </div>

        <Proposal
          idea={selectedIdea}
          student={student}
        />

      </main>

      <footer>
        ProjectMentor AI · Intelligent Project Planning Assistant
      </footer>
    </>
  );
}

export default App;
