export default function App() {
  return (
    <>
      <header>
        <nav>
          <a href="#hero">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="hero">
          <h1>Jericho McCullough</h1>
          <p>Software Engineer</p>
          <a href="#projects" className="button">View my work</a>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <p>
            These are some of the projects I've worked on, ranging from web
            applications to game development.
          </p>
          <article className="project-card">
            <h3>Movie Night</h3>
            <p>
              Movie Night is a full-stack web application where users can discover movies,
              create and manage personal watchlists, and plan movie nights. The
              app integrates with the TMDB API to provide movie information,
              posters, and search functionality.
            </p>
            <p>
              React, JavaScript, Node.js, Express, PostgreSQL
            </p>
          </article>
        </section>

        <section id="about">
          <h2>About Me</h2>
          <p>
            I'm a software engineering graduate from Western Governors
            University, currently based in the Seattle area. I enjoy figuring
            out how things work, solving problems, and turning ideas into
            projects that people can actually use.
          </p>
          <p>
            My main focus is full-stack web development, particularly
            JavaScript, React, Node.js, and SQL. I'm always looking to improve
            my skills, learn new technologies, and become a better developer
            through hands-on projects.
          </p>
          <p>
            Lately, I've also been getting into game development with Godot,
            which has been a fun way to explore the more creative side of
            programming. Outside of coding, I'm a big movie fan and enjoy
            talking about films, playing games, and working on creative
            projects.
          </p>
          <p>
            I'm currently looking for an opportunity to start my career in
            software development, work alongside experienced developers, and
            continue growing my skills.
          </p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>You can reach me via email at <a href="mailto:jerichomc255@gmail.com">jerichomc255@gmail.com</a></p>
          <p><a href="https://www.linkedin.com/in/jericho-mccullough-1a6a85209/" target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
          <p><a href="https://github.com/jerichomc" target="_blank" rel="noopener noreferrer">GitHub</a></p>
        </section>
      </main>
    </>
  );
}
