
import { useState } from "react";
import "./About.css";
import developersLogo from "../assets/developers-logo.jpeg";
import SwathiImg from "../assets/Swathi.jpeg";
import SanaImg from "../assets/Sanaa.jpeg";
import PoojaImg from "../assets/Pooja.jpeg";

const About = () => {
  const [flippedCard, setFlippedCard] = useState(null);

  const team = [
    {
      name: "Swathi Reddy",
      image: SwathiImg,
      college: "Vignan Institute of Technology and Science",
      branch: "CSE",
      year: "3rd Year",
      skills: "Java, React, Web Development",
      goal: "Full Stack Developer",
    },
    {
      name: "Sana Afreen",
      image: SanaImg,
      college: "Vignan Institute of Technology and Science",
      branch: "CSE",
      year: "3rd Year",
      skills: "Java, React, Web Development",
      goal: "Full Stack Developer",
    },
    {
      name: "V. Pooja",
      image: PoojaImg,
      college: "Vignan Institute of Technology and Science",
      branch: "CSE",
      year: "3rd Year",
      skills: "Java, React, Web Development",
      goal: "Full Stack Developer",
    },
  ];

  return (
    <div className="about-container show">
      <div className="about-bg"></div>
      <div className="about-overlay"></div>

      <div className="about-content">
        <h1 className="team-heading">Meet Our Team</h1>

        <div className="team-grid">
          {team.map((member, i) => (
            <div
              key={i}
              className={`flip-card ${
                flippedCard === i ? "flipped" : ""
              }`}
              onClick={() =>
                setFlippedCard(flippedCard === i ? null : i)
              }
            >
              <div className="flip-card-inner">

                {/* Front Side */}
                <div className="flip-card-front">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-image"
                  />

                  <h2>{member.name}</h2>
                  <p>Click to View Details</p>
                </div>

                {/* Back Side */}
                <div className="flip-card-back">
                  <h2>{member.name}</h2>

                  <p>
                    <strong>College:</strong> {member.college}
                  </p>

                  <p>
                    <strong>Branch:</strong> {member.branch}
                  </p>

                  <p>
                    <strong>Year:</strong> {member.year}
                  </p>

                  <p>
                    <strong>Skills:</strong> {member.skills}
                  </p>

                  <p>
                    <strong>Goal:</strong> {member.goal}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="footer">
          <div className="developers-logo-container">
            <img
              src={developersLogo}
              alt="Developers Logo"
              className="developers-logo"
            />
          </div>

          <p className="footer-text">
            © {new Date().getFullYear()} EduVault. All Rights Reserved.
          </p>
        </footer>

      </div>
    </div>
  );
};

export default About;
