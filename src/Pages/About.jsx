import { motion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaLightbulb,
  FaRocket,
} from "react-icons/fa";

const About = () => {
  const highlights = [
    {
      icon: <FaCode />,
      title: "Clean Code",
      desc: "Writing maintainable and scalable code.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Responsive UI",
      desc: "Creating beautiful interfaces for every device.",
    },
    {
      icon: <FaLightbulb />,
      title: "Problem Solving",
      desc: "Enjoy solving real-world programming challenges.",
    },
    {
      icon: <FaRocket />,
      title: "Fast Learner",
      desc: "Always exploring modern technologies.",
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-[#0F0F0F] py-28 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-[#C8B6A6] uppercase tracking-[6px]">
            About Me
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Know Who <span className="text-[#C8B6A6]">I Am</span>
          </h2>
        </motion.div>

        <div className="mt-20 grid gap-16 md:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-semibold">
              Passionate Full Stack Developer
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              I'm <span className="text-[#C8B6A6] font-semibold">Harshath Basha F</span>,
              a passionate developer who enjoys building modern web
              applications using React, Tailwind CSS, Node.js and Java.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              I love transforming ideas into real-world products with clean
              UI, scalable architecture and smooth user experience.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              Currently learning backend technologies and working towards
              becoming a professional MERN Stack Developer.
            </p>

            {/* Skills */}

            <div className="mt-10 flex flex-wrap gap-4">

              {[
                "React",
                "JavaScript",
                "Tailwind CSS",
                "Node.js",
                "Express",
                "MongoDB",
                "Java",
                "Git",
              ].map((skill) => (

                <span
                  key={skill}
                  className="rounded-full border border-[#C8B6A6]/40 bg-[#C8B6A6]/10 px-5 py-2 text-sm"
                >
                  {skill}
                </span>

              ))}

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2"
          >

            {highlights.map((item, index) => (

              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-lg transition duration-300 hover:-translate-y-2 hover:border-[#C8B6A6]"
              >
                <div className="mb-5 text-3xl text-[#C8B6A6]">
                  {item.icon}
                </div>

                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-400 leading-7">
                  {item.desc}
                </p>

              </div>

            ))}

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;



// service_p0w56rp

// template_ytl3rrs


// kPURj36LpezbhOJbD