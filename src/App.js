import './App.css';

function App() {
  return (
    <div>
      <nav>
        <h2>Siya Goyal</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <section className="hero" id="home">
        <h1>Hi, I'm Siya Goyal</h1>
        <p>Frontend Developer passionate about creating modern and responsive websites.</p>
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
        <p>Full stack MERN project with authentication and exam system</p>
        <a href="https://github.com/siya-goyal123/OnlineExamSystem" target="_blank" rel="noreferrer">
        <button>View Code</button>
        </a>
        </div>      
      </div>

      <div id="contact">
        <h2>Contact</h2>
      <p>Gmail: <a href="mailto:goyalsiya091@gmail.com">goyalsiya091@gmail.com</a></p>

      </div>
      
    </div>
  );
}

export default App;