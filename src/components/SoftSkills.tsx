import { ReactNode } from "react";
import {
  FaBolt,
  FaComments,
  FaLightbulb,
  FaPeopleGroup,
} from "react-icons/fa6";
import "./styles/ProfileSections.css";

type SoftSkillItem = {
  name: string;
  icon: ReactNode;
};

const softSkills: SoftSkillItem[] = [
  { name: "Problem-solving", icon: <FaLightbulb aria-hidden="true" /> },
  { name: "Quick learner", icon: <FaBolt aria-hidden="true" /> },
  { name: "Communication", icon: <FaComments aria-hidden="true" /> },
  { name: "Teamwork", icon: <FaPeopleGroup aria-hidden="true" /> },
];

const SoftSkills = () => {
  return (
    <section className="profile-band-section" id="soft-skills">
      <div className="profile-band-container section-container">
        <div className="profile-band-header">
          <span className="profile-band-eyebrow">Interpersonal Strengths</span>
          <h2>
            Soft <span>Skills</span>
          </h2>
        </div>

        <div className="profile-band-grid">
          {softSkills.map((skill, index) => (
            <article className="profile-band-card" key={skill.name}>
              <div className="profile-band-card-top">
                <div className="profile-band-icon">{skill.icon}</div>
                <span className="profile-band-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{skill.name}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftSkills;
