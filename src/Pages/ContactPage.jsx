import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

function ContactPage() {
  return (
    <div className="space-y-12">
      <h1 className="text-4xl font-bold text-center mb-8">Contact Me</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Direct Contact Information Section */}
        <div className="space-y-6">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl">Get in Touch Directly</h2>
              <div className="flex items-center space-x-4 mt-4">
                <FaPhone className="text-2xl text-primary" />
                <span className="text-lg">[Your Phone Number]</span>
              </div>
              <div className="flex items-center space-x-4">
                <FaEnvelope className="text-2xl text-primary" />
                <span className="text-lg">[Your Email Address]</span>
              </div>
              <div className="flex items-center space-x-4">
                <FaMapMarkerAlt className="text-2xl text-primary" />
                <span className="text-lg">[Your City, Country]</span>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title text-2xl">Send a Message</h2>
              <form className="space-y-4 mt-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="input input-bordered w-full"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="input input-bordered w-full"
                  required
                />
                <textarea
                  placeholder="Your Message"
                  className="textarea textarea-bordered h-24 w-full"
                  required
                ></textarea>
                <button type="submit" className="btn btn-primary w-full">
                  <FaPaperPlane />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Google MAP API Section */}
        <div className="card bg-base-100 shadow-xl overflow-hidden">
          <div className="card-body p-0">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.902264871988!2d90.39524021503375!3d23.75092898458999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8823f6b4d3f%3A0x6b77f9e8a9d1d575!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2sbd!4v1631023456789!5m2!1sen!2sbd"
              width="100%"
              height="600"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Google Map of Dhaka"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
