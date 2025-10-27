import React from "react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">About Our Company</h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-200">
          We are passionate about delivering premium products and exceptional
          customer service. Our journey is driven by innovation, trust, and
          quality.
        </p>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-semibold mb-6 text-indigo-700">
          Our Mission
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
          Our mission is to provide top-quality products that enhance your
          everyday life. We believe in sustainable business practices, customer
          satisfaction, and continuous improvement. From tech gadgets to
          lifestyle essentials, we curate products that inspire and empower.
        </p>
      </section>

      {/* Values Section */}
      <section className="bg-white py-16 px-6 md:px-20">
        <h2 className="text-3xl font-semibold text-center mb-10 text-indigo-700">
          Our Core Values
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="bg-gray-100 rounded-lg shadow-md hover:shadow-lg p-8 transition">
            <div className="text-indigo-600 text-4xl mb-4">💡</div>
            <h3 className="text-xl font-semibold mb-2">Innovation</h3>
            <p className="text-gray-600 text-sm">
              We constantly explore new ideas and technologies to bring you
              cutting-edge solutions.
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg shadow-md hover:shadow-lg p-8 transition">
            <div className="text-indigo-600 text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-semibold mb-2">Integrity</h3>
            <p className="text-gray-600 text-sm">
              We believe in transparency, honesty, and building trust with every
              customer.
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg shadow-md hover:shadow-lg p-8 transition">
            <div className="text-indigo-600 text-4xl mb-4">🌱</div>
            <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
            <p className="text-gray-600 text-sm">
              We aim to reduce our environmental impact and support ethical
              sourcing practices.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-semibold text-indigo-700 mb-10">
          Meet Our Team
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {[
            { name: "Ariana Smith", role: "Founder & CEO" },
            { name: "Michael Lee", role: "Marketing Director" },
            { name: "Sophia Johnson", role: "Product Manager" },
          ].map((member, i) => (
            <div
              key={i}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-6"
            >
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-700 text-3xl font-bold">
                {member.name.charAt(0)}
              </div>
              <h3 className="text-lg font-semibold">{member.name}</h3>
              <p className="text-gray-500 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-indigo-600 text-white py-16 text-center">
        <h2 className="text-3xl font-semibold mb-4">Join Our Journey</h2>
        <p className="max-w-xl mx-auto mb-6 text-gray-200">
          Be part of our growing community and explore innovative products
          designed for you.
        </p>
        <button className="bg-white text-indigo-700 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-gray-100 transition">
          Get in Touch
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© {new Date().getFullYear()} Your Company Name. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AboutPage;
