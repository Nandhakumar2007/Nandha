import { useState } from "react";
import "./App.css";

function Vote() {
  const [candidates, setCandidates] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      party: "Unity Party",
      emoji: "👨🏻‍💼",
      votes: 0,
    },
    {
      id: 2,
      name: "Priya Sharma",
      party: "People's Party",
      emoji: "👩🏻‍💼",
      votes: 0,
    },
    {
      id: 3,
      name: "Rahul Raj",
      party: "Future Party",
      emoji: "🧑🏻‍💼",
      votes: 0,
    },
  ]);

  const [voted, setVoted] = useState(false);
  const [message, setMessage] = useState("");

  function handleVote(id) {
    if (voted) {
      setMessage("You have already voted!");
      return;
    }

    setCandidates((oldCandidates) =>
      oldCandidates.map((candidate) =>
        candidate.id === id
          ? { ...candidate, votes: candidate.votes + 1 }
          : candidate
      )
    );

    setVoted(true);
    setMessage("Your vote has been submitted successfully!");
  }

  const totalVotes = candidates.reduce(
    (total, candidate) => total + candidate.votes,
    0
  );

  return (
    <div className="app" id="home">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2>🗳️ VoteSphere</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#candidates">Candidates</a>
          <a href="#results">Results</a>
        </div>
      </nav>

      {/* HOME SECTION */}
      <header className="hero">
        <div className="hero-content">
          <span className="badge">YOUR VOICE MATTERS</span>

          <h1>
            Every Vote
            <br />
            <span>Shapes the Future.</span>
          </h1>

          <p>
            Choose your favourite candidate and cast your vote.
            Every vote counts in making a better future.
          </p>

          <a href="#candidates" className="hero-btn">
            Explore Candidates →
          </a>

          <div className="stats">
            <div>
              <h3>{candidates.length}</h3>
              <p>Candidates</p>
            </div>

            <div>
              <h3>{totalVotes}</h3>
              <p>Total Votes</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="ballot-card">
            <div className="ballot-icon">🗳️</div>
            <h2>VoteSphere</h2>
            <p>Choose. Vote. Make a Difference.</p>
            <div className="check">✓</div>
          </div>
        </div>
      </header>

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="message" role="status">
          {message}
        </div>
      )}

      {/* CANDIDATES SECTION */}
      <section id="candidates" className="section">
        <div className="section-heading">
          <p className="eyebrow">MAKE YOUR CHOICE</p>
          <h2>Meet Our Candidates</h2>
          <p>Select one candidate and cast your vote.</p>
        </div>

        <div className="candidate-grid">
          {candidates.map((candidate) => (
            <div className="candidate-card" key={candidate.id}>
              <div className="avatar">{candidate.emoji}</div>

              <h3>{candidate.name}</h3>
              <p className="party">{candidate.party}</p>

              <div className="vote-count">
                <span>Total Votes</span>
                <strong>{candidate.votes}</strong>
              </div>

              <button
                className="vote-btn"
                onClick={() => handleVote(candidate.id)}
                disabled={voted}
              >
                {voted ? "Vote Submitted ✓" : "Vote Now →"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* RESULTS SECTION */}
      <section id="results" className="section results-section">
        <div className="section-heading">
          <p className="eyebrow">VOTING SUMMARY</p>
          <h2>Election Results</h2>
          <p>View the current voting results.</p>
        </div>

        <div className="results-box">
          <h3>Total Votes: {totalVotes}</h3>

          {candidates.map((candidate) => {
            const percentage =
              totalVotes === 0
                ? 0
                : Math.round((candidate.votes / totalVotes) * 100);

            return (
              <div className="result-item" key={candidate.id}>
                <div className="result-label">
                  <span>{candidate.name}</span>
                  <strong>
                    {candidate.votes} votes ({percentage}%)
                  </strong>
                </div>

                <div className="progress-bg">
                  <div
                    className="progress-fill"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>🗳️ VoteSphere</h3>
        <p>A student-built online voting application.</p>
        <p>© 2026 VoteSphere | College Project</p>
      </footer>
    </div>
  );
}

export default Vote;