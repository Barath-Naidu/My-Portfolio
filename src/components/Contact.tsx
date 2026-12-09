import { FormEvent, useState } from "react";
import { MdArrowOutward, MdCopyright } from "react-icons/md";
import { TbDownload } from "react-icons/tb";
import "./styles/Contact.css";

const Contact = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fullName = `${firstName} ${lastName}`.trim() || "Portfolio Visitor";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${fullName}`);
    const body = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:barathnaidu222@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <footer className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div className="contact-connect-grid">
          <div className="contact-photo-wrap">
            <div className="contact-photo-card">
              <img
                src="/images/profile.png"
                alt="Barath Naidu"
                className="contact-photo"
                loading="lazy"
              />
            </div>
          </div>

          <div className="contact-form-wrap">
            <h3>
              Get in <span>Touch</span>
            </h3>
            <p className="contact-intro">
              BCA graduate and Java Full Stack Developer trainee open to
              entry-level software developer roles and full-stack collaborations.
              Reach out via the form or connect directly below.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-field-group">
                <label htmlFor="contact-first-name">
                  Name <span>*</span>
                </label>
                <div className="contact-name-row">
                  <div className="contact-input-col">
                    <input
                      id="contact-first-name"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First Name"
                      data-cursor="disable"
                    />
                    <span className="contact-sublabel">First Name</span>
                  </div>
                  <div className="contact-input-col">
                    <input
                      id="contact-last-name"
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last Name"
                      data-cursor="disable"
                    />
                    <span className="contact-sublabel">Last Name</span>
                  </div>
                </div>
              </div>

              <div className="contact-field-group">
                <label htmlFor="contact-email">
                  Email <span>*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  data-cursor="disable"
                />
              </div>

              <div className="contact-field-group">
                <label htmlFor="contact-message">
                  Message <span>*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  data-cursor="disable"
                />
              </div>

              <div className="contact-submit-row">
                <button
                  type="submit"
                  className="contact-submit-btn"
                  data-cursor="disable"
                >
                  Submit
                </button>
                <a
                  href="/Barath_Naidu_Resume.pdf"
                  download="Barath_Naidu_Resume.pdf"
                  className="contact-resume-link"
                  data-cursor="disable"
                >
                  <TbDownload aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                {submitted && (
                  <span className="contact-status">
                    Opening your email app to send to barathnaidu222@gmail.com
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:barathnaidu222@gmail.com" data-cursor="disable">
                barathnaidu222@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+919833389850" data-cursor="disable">
                +91 98333 89850
              </a>
            </p>
            <h4>Location</h4>
            <p>Bengaluru, Karnataka, India</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/Barath-Naidu"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/barath-naidu"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward aria-hidden="true" />
            </a>
            <a
              href="https://www.youtube.com/@Barath_Naidu"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              YouTube <MdArrowOutward aria-hidden="true" />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Barath Naidu</span>
            </h2>
            <h5>
              <MdCopyright aria-hidden="true" /> 2026
            </h5>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
