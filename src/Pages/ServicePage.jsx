import React from "react";
import { FaDesktop, FaMobileAlt, FaCloud } from "react-icons/fa";

function ServicePage() {
  const services = [
    {
      title: "Web Design",
      icon: FaDesktop,
      description:
        "Creating visually stunning and user-friendly website designs.",
    },
    {
      title: "Mobile App Development",
      icon: FaMobileAlt,
      description:
        "Developing responsive and cross-platform mobile applications.",
    },
    {
      title: "Cloud Solutions",
      icon: FaCloud,
      description:
        "Deploying scalable and secure web applications on the cloud.",
    },
  ];

  return (
    <div className="space-y-12">
      <h1 className="text-4xl font-bold text-center">My Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <service.icon className="text-5xl text-accent" />
              <h2 className="card-title mt-4">{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="divider"></div>
      <h2 className="text-3xl font-bold text-center mb-8">Client Feedback</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <blockquote className="italic text-gray-600">
            "Their work was exceptional. They delivered a high-quality product
            on time and were a pleasure to work with."
          </blockquote>
          <p className="mt-4 font-semibold text-right">
            - Jane Doe, CEO of ABC Inc.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <blockquote className="italic text-gray-600">
            "Highly professional and skilled. The website they built has
            significantly improved our online presence."
          </blockquote>
          <p className="mt-4 font-semibold text-right">
            - John Smith, Founder of XYZ LLC.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ServicePage;
