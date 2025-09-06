import React from "react";
import { FaUserGraduate, FaLightbulb, FaUserTie } from "react-icons/fa";

function AboutPage() {
  return (
    <div className="space-y-12">
      <div className="hero bg-base-200 rounded-box">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-4xl font-bold">About Me</h1>
            <p className="py-6">
              I'm a passionate web developer with [Your Number] years of
              experience. My mission is to build clean, efficient, and
              user-friendly web solutions that make a real impact.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body items-center">
            <FaUserGraduate className="text-5xl text-secondary" />
            <h3 className="card-title">Personal Biography</h3>
            <p>
              I graduated from [Your University] with a degree in [Your Degree].
              My journey into development started when...
            </p>
          </div>
        </div>
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body items-center">
            <FaLightbulb className="text-5xl text-secondary" />
            <h3 className="card-title">Skills</h3>
            <p>
              Frontend: HTML, CSS, JavaScript, React. Backend: Node.js, Express.
              Databases: MongoDB, PostgreSQL.
            </p>
          </div>
        </div>
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body items-center">
            <FaUserTie className="text-5xl text-secondary" />
            <h3 className="card-title">Existing Clients</h3>
            <p>
              I've had the pleasure of working with great companies like [Client
              A], [Client B], and many more.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
