import "./styles/Career.css";

const Career = () => {
  return (
    <section className="career-section section-container" id="education">
      <div className="career-container">
        <h2>
          Education <span>&amp;</span>
          <br /> training
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary Certificate (HSC) - Science (PCM)</h4>
                <h5>Maharashtra State Board</h5>
              </div>
              <h3>2022–23</h3>
            </div>
            <p>
              Completed Higher Secondary education in Science (Physics,
              Chemistry, Mathematics), building strong analytical and
              problem-solving fundamentals.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Applications (BCA)</h4>
                <h5>Tilak Maharashtra Vidyapeeth · CGPA: 8.11/10</h5>
              </div>
              <h3>2023–26</h3>
            </div>
            <p>
              Graduated with an 8.11/10 CGPA, establishing a solid foundation in
              Core Java, OOP, web technologies, SQL, and database-driven
              application development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Java Full Stack Developer Training</h4>
                <h5>KodNest, Bengaluru · August 2026 – Present</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Intensive, practical training focused on full-stack web
              development, robust Java and Spring Boot backend architectures,
              database integration, and core computer science fundamentals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;
