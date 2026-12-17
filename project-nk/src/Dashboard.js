
import React, { useState } from "react";
import "./App.css";

function Dashboard() {
  const [search, setSearch] = useState("");

  const courses = [
    {
      name: "Web Development",
      teacher: "John Smith",
      price: "₹999",
      icon: "💻",
      color: "#e0eaff",
      level: "Beginner"
    },
    {
      name: "Python Programming",
      teacher: "David Kumar",
      price: "₹799",
      icon: "🐍",
      color: "#fff0d9",
      level: "Beginner"
    },
    {
      name: "UI/UX Design",
      teacher: "Sarah Wilson",
      price: "₹899",
      icon: "🎨",
      color: "#f4e3ff",
      level: "Intermediate"
    },
    {
      name: "Java Programming",
      teacher: "Alex Martin",
      price: "₹999",
      icon: "☕",
      color: "#dff8ed",
      level: "Beginner"
    },
    {
      name: "Data Science",
      teacher: "Priya Sharma",
      price: "₹1299",
      icon: "📊",
      color: "#ffe4e6",
      level: "Intermediate"
    },
    {
      name: "Digital Marketing",
      teacher: "Kevin Roy",
      price: "₹699",
      icon: "📱",
      color: "#e0f7fa",
      level: "Beginner"
    }
  ];

  const [message, setMessage] = useState("");

  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  function enroll(courseName) {
    setMessage("Successfully selected: " + courseName);
  }

  return (
    <div>
      <nav className="navbar">
        <h2>Learn<span>Hub.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
        </div>

        <button className="login-btn"
          onClick={() => alert("Welcome to LearnHub!")}>
          Login
        </button>
      </nav>

      <section className="hero" id="home">
        <div className="hero-text">
          <p className="tag">LEARN. GROW. SUCCEED.</p>

          <h1>Upgrade Your Skills<br />
            For A Better <span>Future.</span>
          </h1>

          <p>
            Learn new skills with expert instructors.
            Start your learning journey today!
          </p>

          <a href="#courses" className="start-btn">
            Explore Courses →
          </a>

          <div className="stats">
            <div>
              <h3>50+</h3>
              <p>Courses</p>
            </div>
            <div>
              <h3>10K+</h3>
              <p>Students</p>
            </div>
            <div>
              <h3>20+</h3>
              <p>Instructors</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
            alt="Student learning online"
          />
          <div className="floating-card">
            🎓 Start Learning Today!
          </div>
        </div>
      </section>

      <section className="courses-section" id="courses">
        <p className="tag">OUR POPULAR COURSES</p>
        <h2>Explore Our Courses</h2>
        <p className="section-desc">
          Choose your course and build your future.
        </p>

        <input
          className="search-box"
          type="text"
          placeholder="🔍 Search your course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="course-grid">
          {filteredCourses.map((course, index) => (
            <div className="course-card" key={index}>
              <div
                className="course-icon"
                style={{ backgroundColor: course.color }}
              >
                {course.icon}
              </div>

              <span className="level">{course.level}</span>

              <h3>{course.name}</h3>
              <p className="teacher">👨‍🏫 {course.teacher}</p>

              <div className="course-bottom">
                <h3>{course.price}</h3>
                <button
                  onClick={() => enroll(course.name)}
                  className="enroll-btn"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <p className="no-course">No courses found!</p>
        )}

        {message && <p className="success">{message}</p>}
      </section>

      <section className="about" id="about">
        <h2>Why Choose LearnHub?</h2>
        <div className="features">
          <div>📚<h3>Quality Courses</h3>
            <p>Learn with simple lessons.</p>
          </div>
          <div>👨‍🏫<h3>Expert Teachers</h3>
            <p>Learn from experienced instructors.</p>
          </div>
          <div>🏆<h3>Learn Anywhere</h3>
            <p>Study at your own pace.</p>
          </div>
        </div>
      </section>

      <footer>
        <h2>LearnHub.</h2>
        <p>Learn today. Lead tomorrow.</p>
        <p>© 2026 LearnHub. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Dashboard;
