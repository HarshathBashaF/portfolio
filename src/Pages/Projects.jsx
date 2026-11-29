
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import project1 from "../assets/jmi.png";
import project2 from "../assets/cineflix.png";
import project3 from "../assets/vite.svg";

const projects = [
  {
    id: 1,
    title: "Job Market Intelligence Dashboard",
    subtitle: "Real-Time Skill Demand Analytics",
    description:
      "A job market analytics dashboard that helps students and freshers explore job opportunities and understand in-demand skills using live job data.",
    image: project1,
    tech: ["React", "Tailwind CSS", "Axios", "Recharts", "Job APIs"],
    github: "https://github.com/HarshathBashaF",
    live: "https://jmiskills.netlify.app/",
  },
  {
    id: 2,
    title: "Cineflix Review",
    subtitle: "Movie Discovery & Review Platform",
    description:
      "A movie discovery web application that allows users to explore popular movies and view movie information using the TMDB API.",
    image: project2,
    tech: ["React", "Zustand", "Tailwind CSS", "TMDB API"],
    github: "https://github.com/HarshathBashaF",
    live: "https://cineflixreview.netlify.app/",
  },
  {
    id: 3,
    title: "Personal Portfolio",
    subtitle: "Modern Developer Portfolio",
    description:
      "A responsive personal portfolio showcasing my skills, projects, and development journey with smooth animations and a modern interface.",
    image: project3,
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/HarshathBashaF",
    live: "https://harshathbasha.netlify.app/",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#0F0F0F] py-24 text-white"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-[-100px] top-40 h-72 w-72 rounded-full bg-[#C8B6A6]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-20 right-[-100px] h-72 w-72 rounded-full bg-[#E6D5C3]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-sm uppercase tracking-[6px] text-[#C8B6A6]">
            My Work
          </p>

          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Featured{" "}
            <span className="text-[#C8B6A6]">Projects</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
            Here are some of the projects I've developed using modern
            technologies, focusing on responsive design and practical
            problem-solving.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition-colors duration-300 hover:border-[#C8B6A6]/60"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/70 to-transparent opacity-70" />

                <span className="absolute bottom-4 left-5 rounded-full border border-white/20 bg-black/50 px-4 py-1 text-xs text-[#E6D5C3] backdrop-blur-md">
                  Featured Project
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6">
                <p className="text-xs uppercase tracking-[2px] text-[#C8B6A6]">
                  {project.subtitle}
                </p>

                <h3 className="mt-3 text-2xl font-semibold transition-colors group-hover:text-[#E6D5C3]">
                  {project.title}
                </h3>

                <p className="mt-4 min-h-[100px] leading-7 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#C8B6A6]/30 bg-[#C8B6A6]/10 px-3 py-2 text-xs text-[#E6D5C3]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-8 flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#C8B6A6]/60 py-3 text-sm transition duration-300 hover:bg-[#C8B6A6] hover:text-black"
                  >
                    <FaGithub size={17} />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C8B6A6] to-[#E6D5C3] py-3 text-sm font-semibold text-black transition duration-300 hover:scale-105"
                  >
                    Live Demo
                    <FaExternalLinkAlt size={13} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* GitHub Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href="https://github.com/HarshathBashaF"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl border border-[#C8B6A6]/50 px-7 py-3 text-[#E6D5C3] transition duration-300 hover:bg-[#C8B6A6] hover:text-black"
          >
            <FaGithub size={20} />
            Explore My GitHub
            <FaExternalLinkAlt size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
