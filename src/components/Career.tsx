import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> training
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>HSC - Science (PCM)</h4>
                <h5>Maharashtra State Board</h5>
              </div>
              <h3>2022–23</h3>
            </div>
            <p>
              Completed Higher Secondary Certificate in Science (Physics,
              Chemistry, Mathematics), building strong analytical and
              problem-solving fundamentals.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Applications (BCA)</h4>
                <h5>
                  Tilak Maharashtra Vidyapeeth, Pune · Global Education Trust,
                  Khar Road, Mumbai
                </h5>
              </div>
              <h3>2023–26</h3>
            </div>
            <p>
              Graduated with CGPA 8.11 / 10, developing a strong foundation in
              Java programming, OOP concepts, web technologies, and database
              management.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Java Full Stack Developer Trainee</h4>
                <h5>KodNest · Bengaluru</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Undergoing training in Java Full Stack Development with Generative
              AI—building practical skills in Java, OOP, DBMS, web development,
              and technical interview problem-solving.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
