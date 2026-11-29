import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaJava,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiVite,
  SiNetlify,
} from "react-icons/si";

const skills = [
  {
    name: "HTML5",
    icon: <FaHtml5 />,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt />,
  },
  {
    name: "JavaScript",
    icon: <SiJavascript />,
  },
  {
    name: "React.js",
    icon: <FaReact />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
  },
  {
    name: "Node.js",
    icon: <FaNodeJs />,
  },
  {
    name: "Express.js",
    icon: <SiExpress />,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb />,
  },
  {
    name: "MySQL",
    icon: <SiMysql />,
  },
  {
    name: "Java",
    icon: <FaJava />,
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
  },
  {
    name: "Postman",
    icon: <SiPostman />,
  },
  {
    name: "Vite",
    icon: <SiVite />,
  },
  {
    name: "Netlify",
    icon: <SiNetlify />,
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[#0F0F0F] py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="uppercase tracking-[6px] text-[#C8B6A6]">
            My Skills
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Technologies I <span className="text-[#C8B6A6]">Work With</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            I enjoy building modern web applications using these technologies.
          </p>
        </motion.div>

        {/* Skills Grid */}

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">

          {skills.map((skill, index) => (

            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-lg transition duration-300 hover:-translate-y-2 hover:border-[#C8B6A6]"
            >

              <div className="flex justify-center text-5xl text-[#C8B6A6] transition duration-300 group-hover:scale-110">
                {skill.icon}
              </div>

              <h3 className="mt-5 text-lg font-semibold">
                {skill.name}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;