import React from 'react';
import { FaLaptopCode, FaChartLine, FaUsers } from 'react-icons/fa';

function HomePage() {
  return (
    <div className="space-y-12">
      <section className="hero bg-base-200 rounded-box">
        <div className="hero-content text-center">
          <div className="max-w-md">
            <h1 className="text-5xl font-bold">Hi, I'm [Your Name]</h1>
            <p className="py-6">A developer focused on building modern and user-friendly web applications.</p>
            <button className="btn btn-primary">Download Resume</button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-8">My Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <FaLaptopCode className="text-5xl text-primary" />
              <h3 className="card-title">Web Development</h3>
              <p>Building high-performance websites from the ground up.</p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <FaChartLine className="text-5xl text-primary" />
              <h3 className="card-title">SEO Optimization</h3>
              <p>Improving search engine visibility for higher traffic.</p>
            </div>
          </div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <FaUsers className="text-5xl text-primary" />
              <h3 className="card-title">Client Support</h3>
              <p>Providing reliable support and maintenance post-launch.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;