import "./styles/Work.css";
import WorkImage from "./WorkImage";

const projects = [
  {
    name: "Banking Management System",
    category: "Desktop Application",
    tools: "Java, Java Swing, JDBC, MySQL",
    description:
      "Desktop banking app with Java Swing GUI supporting account management, deposits, withdrawals, and balance enquiry backed by MySQL via JDBC.",
    image: "/images/banking.jpg",
    link: "https://github.com/Barath-Naidu",
  },
  {
    name: "Snake Game",
    category: "Web Game",
    tools: "HTML5, CSS3, JavaScript",
    description:
      "Interactive browser Snake Game implementing snake movement logic, keyboard controls, event handling, and DOM manipulation.",
    image: "/images/snake.jpg",
    link: "https://github.com/Barath-Naidu",
  },
  {
    name: "Tic Tac Toe Game",
    category: "Web Game",
    tools: "HTML5, CSS3, JavaScript",
    description:
      "Interactive two-player Tic Tac Toe game with turn management, winning combination and draw detection, and a responsive UI.",
    image: "/images/tictactoe.jpg",
    link: "https://github.com/Barath-Naidu",
  },
];

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                <p style={{ marginTop: "8px", fontSize: "14px" }}>
                  {project.description}
                </p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.name}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
