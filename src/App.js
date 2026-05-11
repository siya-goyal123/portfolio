import './App.css';

function App() {
  return (
    <div>
      <nav>
        <h2>Siya Goyal</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <section className="hero" id="home">
        <h1>Hi, I'm Siya Goyal</h1>
        <p>MERN Stack Developer building modern responsive web applications using React.js, Node.js, Express.js, and MongoSB.</p>
        <button onClick={() => document.getElementById('projects').scrollIntoView({
          behaviour: 'smooth'
        })
      }
      >View Projects
      </button>
      </section>
      <h2 id="projects">Projects</h2>

      <div className="projects-container">
        <div className="project-card">
        <h3>Salon Website</h3>
        <p>Modern salon website with booking and WhatsApp feature</p>
        <a href="https://github.com/siya-goyal123/salon-website" target="_blank" rel="noreferrer">
        <button>View Code</button>
        </a>
        </div>
      </div>

      <div className="projects-container">
        <div className="project-card">
        <h3>Client Website</h3>
        <p>Business website with responsive design</p>
        <a href="https://github.com/siya-goyal123/client-project" target="_blank" rel="noreferrer">
        <button>View Code</button>
        </a>
        </div>
      </div>

      <div className="projects-container">
        <div className="project-card">
        <h3>Restaurant Management System</h3>
        <p>Web app to manage orders, menu and billing</p>
        <a href="https://github.com/siya-goyal123/restaurant-project" target="_blank" rel="noreferrer">
        <button>View Code</button>
        </a>
        </div>
      </div>

      <div className="projects-container">
        <div className="project-card">
        <h3>Online Examination System</h3>
        <p>Full-stack MERN examination platform with authentication, REST APIs, JWT login and exam management system.</p>
        <a href="https://github.com/siya-goyal123/OnlineExamSystem" target="_blank" rel="noreferrer">
        <button>View Code</button>
        </a>
        </div>      
      </div>

      <section id="skills">
        <h2>Skills</h2>
        <div className="skills-container">
          <div className="skill">HTML</div>
          <div className="skill">CSS</div>
          <div
        className="skill">JavaScript</div>
          <div className="skill">React.js</div>
          <div className="skill">Node.js</div>
          <div className="skill">Express.js</div>
          <div className="skill">MongoDB</div>
          <div className="skill">REST APIs</div>
          <div className="skill">JWT</div>
          <div className="skill">GitHub</div> 
        </div>
      </section>

      <div id="contact">
        <h2>Contact</h2>
      <p>Gmail: <a href="mailto:siyagoyal582@gmail.com">siyagoyal582@gmail.com</a></p>
      <p>GitHub: <a href="https://github.com/siya-goyal123" target="_blank" rel="noreferrer">github.com/siya-goyal123</a></p>
      <p>LinkdIn: <a href="https://www.linkedin.com/in/siya-goyal-7399943a9" target="_blank" rel="noreferrer">linkdin.com/in/siya-goyal-7399943a9</a></p>

      </div>
      
    </div>
  );
}

export default App;