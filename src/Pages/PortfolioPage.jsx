import React from "react";
import {
  FaGraduationCap,
  FaCode,
  FaBriefcase,
  FaCertificate,
} from "react-icons/fa";

function PortfolioPage() {
  return (
    <div className="space-y-12">
      <h1 className="text-4xl font-bold text-center">My Portfolio</h1>
      <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
        <li>
          <div className="timeline-middle">
            <FaGraduationCap className="text-xl text-primary" />
          </div>
          <div className="timeline-end mb-10 md:text-left">
            <div className="timeline-box bg-base-100 shadow-xl p-4 rounded-lg">
              <div className="text-lg font-bold">Education</div>
              <p className="text-sm text-gray-500">2016-2020</p>
              <p>Bachelor of Science in Computer Science</p>
              <p className="text-sm">University of [Your University]</p>
            </div>
          </div>
          <hr />
        </li>
        <li>
          <hr />
          <div className="timeline-middle">
            <FaCertificate className="text-xl text-primary" />
          </div>
          <div className="timeline-start mb-10 md:text-right">
            <div className="timeline-box bg-base-100 shadow-xl p-4 rounded-lg">
              <div className="text-lg font-bold">Special Skills</div>
              <p>
                Proficient in React, Tailwind CSS, and Node.js. Strong
                problem-solving abilities.
              </p>
            </div>
          </div>
          <hr />
        </li>
        <li>
          <hr />
          <div className="timeline-middle">
            <FaBriefcase className="text-xl text-primary" />
          </div>
          <div className="timeline-end mb-10 md:text-left">
            <div className="timeline-box bg-base-100 shadow-xl p-4 rounded-lg">
              <div className="text-lg font-bold">Working Experience</div>
              <p className="text-sm text-gray-500">2021-Present</p>
              <p>Senior Developer at [Company Name]</p>
              <p className="text-sm">
                Built and maintained a range of web applications.
              </p>
            </div>
          </div>
        </li>
      </ul>
    </div>
  );
}

export default PortfolioPage;
