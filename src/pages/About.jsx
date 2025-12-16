import Header from "@/components/layout/Header";
import React from "react";
import pollutants from "../assets/pollutants.png";
import happy from "../assets/happy.jpg";
const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-600  ">
      <Header />

      <main className="max-w-6xl mx-auto space-y-24 py-10">
        {/* Section 1 - Text Left / Image Right */}
        <section className="flex flex-col-reverse md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold mb-4 text-white">Clean Air for Everyone</h2>
            <p className="text-white/80 text-lg leading-relaxed">
              Our mission is to provide real-time air quality updates and insights
              to empower communities with health awareness and actionable data.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://sustainablefuturenews.com/wp-content/uploads/2023/06/shutterstock_1634334151.jpg"
              alt="Air quality"
              className="w-full rounded-xl shadow-xl max-h-[300px] object-cover"
            />
          </div>
        </section>

        {/* Section 2 - Image Left / Text Right */}
        <section className="flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <img
              src={pollutants}
              alt="Pollution"
              className="w-full rounded-xl shadow-xl max-h-[300px] object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold mb-4 text-white">Track Multiple Pollutants</h2>
            <p className="text-white/80 text-lg leading-relaxed">
              Get accurate data on PM2.5, PM10, SO₂, NO₂, O₃, and more using our intuitive and visual forecasting dashboard.
            </p>
          </div>
        </section>

        {/* Section 3 - Text Left / Image Right */}
        <section className="flex flex-col-reverse md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold mb-4 text-white">Health First</h2>
            <p className="text-white/80 text-lg leading-relaxed">
              Our dashboard helps users take timely action to protect themselves from hazardous air conditions and maintain well-being.
            </p>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://t3.ftcdn.net/jpg/06/72/55/64/360_F_672556497_YZW1aibs9MYIRFEZwn5faNvPtaplioBR.jpg"
              alt="Health impact"
              className="w-full rounded-xl shadow-xl max-h-[300px] object-cover"
            />
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;
