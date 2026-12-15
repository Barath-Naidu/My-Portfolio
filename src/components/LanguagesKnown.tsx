import { MdTranslate } from "react-icons/md";
import "./styles/ProfileSections.css";

const languagesKnown: string[] = ["English", "Hindi", "Marathi", "Tamil"];

const LanguagesKnown = () => {
  return (
    <section
      className="profile-band-section profile-band-section-compact"
      id="languages"
    >
      <div className="profile-band-container section-container">
        <div className="profile-band-header">
          <span className="profile-band-eyebrow">Communication</span>
          <h2>
            Languages <span>Known</span>
          </h2>
        </div>

        <div className="profile-band-grid">
          {languagesKnown.map((language, index) => (
            <article className="profile-band-card" key={language}>
              <div className="profile-band-card-top">
                <div className="profile-band-icon">
                  <MdTranslate aria-hidden="true" />
                </div>
                <span className="profile-band-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{language}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LanguagesKnown;
