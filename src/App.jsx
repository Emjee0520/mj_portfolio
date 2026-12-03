import Projects from "./Projects.jsx";
import ContactForm from "./ContactForm.jsx";

// Each function below is a React "component": a function that returns HTML-like code (JSX).

function Header() {
  return (
    <header className="site-header">
      <h2 className="brand">Mark Jun P. Etac</h2>
      {/* These links jump to the section with the matching id */}
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

function About() {
  return (
    <section id="about">
      <img className="avatar" src="/images/portrait.jpg" alt="profile picture" width="140" height="140" />
      <h1>Hello, I am <b>Mark Jun P. Etac</b></h1>
      <p>
        BS Information Technology, 3rd Year<br />
        Visayas State University Isabel Campus - Isabel, Leyte, Philippines
      </p>
      <p><i>I am 3rd year BSIT student who enjoys building simple, clear websites. Welcome to my online portfolio.</i></p>
      <pre>const goal = "Be consistent, be committed, and be yourself";</pre>

      <hr />

      <h2>My Courses</h2>
      <table>
        <thead>
          {/* colSpan="2" makes this cell as wide as two columns */}
          <tr><th colSpan="2">Courses by year</th></tr>
          <tr><th>Year</th><th>Focus</th></tr>
        </thead>
        <tbody>
          <tr><td>1st Year</td><td>Programming basics - C#, Java, Python, R. With basic Networking.</td></tr>
          <tr><td>2nd Year</td><td>Data structures and databases with SQL.</td></tr>
          <tr><td>3rd Year</td><td>Web development -HTML, CSS, JavaScript- with React.</td></tr>
        </tbody>
      </table>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      {/* A list inside a list is called a nested list */}
      <ul>
        <li>
          Web
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
          </ul>
        </li>
        <li>
          Other
          <ul>
            <li>Teamwork</li>
            <li>Time management</li>
            <li>Problem solving</li>
            <li>Communication</li>
          </ul>
        </li>
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>
        Made by Mark Jun P. Etac with React and Claude Asssitance. Learn more at{" "}
        <a href="https://react.dev/learn" target="_blank" rel="noreferrer">react.dev</a>.
      </p>
    </footer>
  );
}

// The main component: it puts all the other components together
function App() {
  return (
    <div>
      <Header />
      <main>
        <About />
        <Projects />
        <Skills />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
