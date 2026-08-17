import React from "react";
import stackImage from "../assets/about/image.png";
import wordpressImage from "../assets/about/wordpress.png";
import githubImage from "../assets/about/github.png";
import seoImage from "../assets/about/seo.png";

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">

        {/* Left Side */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">

          <div
            data-aos="drop-bounce"
            className="relative flex justify-center w-full"
          >
            {/* Lanyard */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black -translate-x-1/2 shadow-inner z-0"></div>

            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 -translate-x-1/2 z-10 shadow-lg"></div>

            {/* Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-2xl relative z-20 transform -rotate-3 hover:rotate-0 transition duration-500">

              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full"></div>
              </div>

              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800">
                <img
                  src={stackImage}
                  alt="Sadia Khan"
                  className="w-full h-full object-cover"
                />
              </div>

            </div>
          </div>
        </div>

        {/* Right Side */}
        <div
          data-aos="fade-left"
          data-aos-delay="200"
          className="flex-1 text-white mt-8 md:mt-0 relative z-20"
        >
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            Hello!
          </h2>

          <p className="text-lg leading-9 text-red-50 max-w-3xl">
            Hi, I&apos;m{" "}
            <span className="text-black text-xl font-black uppercase">
              Sadia Khan
            </span>
            , a passionate{" "}
            <span className="font-bold text-black">
              Frontend &amp; Backend Developer
            </span>
            ,{" "}
            <span className="font-bold text-black">
              WordPress Expert
            </span>{" "}
            and{" "}
            <span className="font-bold text-black">
              SEO Specialist
            </span>
            .

            <br />
            <br />

            I specialize in creating modern, responsive and SEO-optimized
            websites that help businesses grow online. From custom web
            development to WordPress solutions and search engine optimization,
            I build fast, scalable and user-friendly digital experiences that
            drive real business results.

            <br />
            <br />

            My goal is to combine creativity, clean code and smart SEO
            strategies to deliver high-performing websites that not only look
            amazing but also rank on search engines and convert visitors into
            customers.
          </p>

          {/* Skills */}
          <div className="flex items-center gap-10 mt-12">

            <img
              data-aos="zoom-in"
              src={wordpressImage}
              alt="WordPress"
              className="w-20 h-20 md:w-24 md:h-24 hover:scale-110 transition duration-300"
            />

            <img
              data-aos="zoom-in"
              data-aos-delay="200"
              src={githubImage}
              alt="GitHub"
              className="w-20 h-20 md:w-24 md:h-24 hover:scale-110 transition duration-300"
            />

            <img
              data-aos="zoom-in"
              data-aos-delay="400"
              src={seoImage}
              alt="SEO"
              className="w-20 h-20 md:w-24 md:h-24 hover:scale-110 transition duration-300"
            />

          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 translate-y-1">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-20 fill-white"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative Stars */}
      <div className="absolute top-10 right-10 text-black opacity-30 animate-pulse">
        <svg
          className="w-16 h-16"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>

      <div
        className="absolute bottom-32 left-10 text-black opacity-30 animate-pulse"
        style={{ animationDelay: "1s" }}
      >
        <svg
          className="w-20 h-20"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>
    </section>
  );
};

export default About;   
