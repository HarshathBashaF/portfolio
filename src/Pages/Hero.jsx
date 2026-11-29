
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
} from "framer-motion";

import { TypeAnimation } from "react-type-animation";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
  FaArrowRight,
  FaDownload,
  FaCode,
  FaReact,
} from "react-icons/fa";

import {
  SiMongodb,
  SiTailwindcss,
  SiNodedotjs,
} from "react-icons/si";

import heroImage from "../assets/myimage.jpeg";

const Hero = () => {
  const sectionRef = useRef(null);

  // Cursor movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 80,
    damping: 25,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 80,
    damping: 25,
  });

  // Scroll animation
  const { scrollYProgress } = useScroll();

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(
    sectionProgress,
    [0, 1],
    [0, 180]
  );

  const imageY = useTransform(
    sectionProgress,
    [0, 1],
    [0, 100]
  );

  // 3D image interaction
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, {
    stiffness: 150,
    damping: 20,
  });

  const smoothRotateY = useSpring(rotateY, {
    stiffness: 150,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    rotateY.set((x - 0.5) * 12);
    rotateX.set((0.5 - y) * 12);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const technologies = [
    { name: "React.js", icon: <FaReact />, color: "text-cyan-400" },
    {
      name: "Tailwind",
      icon: <SiTailwindcss />,
      color: "text-sky-400",
    },
    {
      name: "Node.js",
      icon: <SiNodedotjs />,
      color: "text-green-400",
    },
    {
      name: "MongoDB",
      icon: <SiMongodb />,
      color: "text-green-500",
    },
  ];

  const socials = [
    {
      icon: <FaGithub />,
      link: "https://github.com/HarshathBashaF",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin />,
      link: "https://linkedin.com/in/YOUR_USERNAME",
      label: "LinkedIn",
    },
    {
      icon: <FaEnvelope />,
      link: "mailto:yourmail@gmail.com",
      label: "Email",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen overflow-hidden bg-[#070707] text-white"
    >

      {/* TOP SCROLL PROGRESS */}

      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed left-0 top-0 z-[100] h-[3px] w-full origin-left bg-gradient-to-r from-[#A88F79] via-[#E6D5C3] to-white"
      />

      {/* ANIMATED BACKGROUND */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Grid */}

        <div
          className="absolute inset-0 opacity-[0.055]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)
            `,
            backgroundSize: "55px 55px",
            maskImage:
              "radial-gradient(ellipse at center, black 20%, transparent 85%)",
          }}
        />

        {/* Cursor glow */}

        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
          }}
          className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-[#C8B6A6]/10 blur-[100px]"
        />

        {/* Floating orbs */}

        <motion.div
          style={{ y: backgroundY }}
          className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#C8B6A6]/10 blur-[140px]"
        />

        <motion.div
          style={{ y: backgroundY }}
          className="absolute -right-40 top-60 h-[500px] w-[500px] rounded-full bg-[#A88F79]/10 blur-[150px]"
        />

        {/* Animated light */}

        <div className="absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#C8B6A6]/50 to-transparent" />

        {/* Decorative circles */}

        <div className="absolute left-[10%] top-[20%] h-2 w-2 animate-pulse rounded-full bg-[#E6D5C3]" />

        <div className="absolute right-[15%] top-[35%] h-1.5 w-1.5 animate-ping rounded-full bg-[#C8B6A6]" />

        <div className="absolute bottom-[20%] left-[45%] h-2 w-2 animate-pulse rounded-full bg-[#C8B6A6]" />

      </div>

      {/* MAIN CONTENT */}

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-16 px-6 pb-24 pt-32 lg:grid-cols-2">

        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="order-2 lg:order-1"
        >

          {/* Badge */}

          {/* <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#C8B6A6]/20 bg-white/[0.04] px-5 py-3 backdrop-blur-xl">

            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>

            <span className="text-sm tracking-wide text-gray-300">
              Available for opportunities
            </span>

            <FaArrowRight className="text-xs text-[#C8B6A6]" />

          </div> */}

          {/* Heading */}

          <p className="mb-4 text-sm font-semibold tracking-[0.35em] text-[#C8B6A6]">
            HELLO,Iam
          </p>

          <h1 className="text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl xl:text-[88px]">

            Harshath

            <span className="mt-2 block bg-gradient-to-r from-[#C8B6A6] via-[#E6D5C3] to-white bg-clip-text text-transparent">
              Basha F.
            </span>

          </h1>

          {/* Typing */}

          <div className="mt-8 min-h-12 text-xl font-semibold sm:text-3xl">

            <span className="text-gray-500">I'm a </span>

            <span className="text-[#E6D5C3]">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  1800,
                  "MERN Stack Developer",
                  1800,
                  "React Developer",
                  1800,
                  "Java Developer",
                  1800,
                ]}
                speed={45}
                repeat={Infinity}
              />
            </span>

            <span className="ml-1 animate-pulse text-[#C8B6A6]">|</span>

          </div>

          {/* Description */}

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
            I transform ideas into interactive digital experiences.
            Passionate about developing modern web applications,
            creating beautiful interfaces and solving real-world
            problems with technology.
          </p>

          {/* TECHNOLOGY TAGS */}

          <div className="mt-8 flex flex-wrap gap-3">

            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.15 }}
                whileHover={{
                  y: -7,
                  scale: 1.06,
                }}
                className="flex cursor-default items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-gray-300 shadow-lg backdrop-blur-lg transition hover:border-[#C8B6A6]/50 hover:bg-[#C8B6A6]/10"
              >
                <span className={`text-lg ${tech.color}`}>
                  {tech.icon}
                </span>
                {tech.name}
              </motion.div>
            ))}

          </div>

          {/* ACTION BUTTONS */}

          <div className="mt-10 flex flex-wrap gap-4">

            <motion.a
              href="/Harshath_Basha_Resume.pdf"
              download
              whileHover={{ scale: 1.06, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#C8B6A6] to-[#E6D5C3] px-7 py-4 font-bold text-black shadow-[0_0_35px_rgba(200,182,166,0.15)] transition hover:shadow-[0_0_45px_rgba(200,182,166,0.35)]"
            >
              <FaDownload />
              Download Resume
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ scale: 1.06, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-3 rounded-xl border border-white/20 bg-white/[0.04] px-7 py-4 font-semibold backdrop-blur-lg transition hover:border-[#C8B6A6] hover:bg-[#C8B6A6]/10"
            >
              Explore Work
              <FaArrowRight className="transition-transform group-hover:translate-x-2" />
            </motion.a>

          </div>

          {/* SOCIAL LINKS */}

          <div className="mt-12 flex items-center gap-5">

            <span className="text-xs tracking-[0.2em] text-gray-600">
              FOLLOW ME
            </span>

            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.link}
                aria-label={social.label}
                target={social.label === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                whileHover={{
                  y: -6,
                  scale: 1.15,
                }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-lg text-gray-300 backdrop-blur-lg transition hover:border-[#C8B6A6] hover:text-[#E6D5C3]"
              >
                {social.icon}
              </motion.a>
            ))}

          </div>

        </motion.div>

        {/* RIGHT SIDE IMAGE */}

        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1 }}
          className="order-1 mx-auto w-full max-w-[430px] lg:order-2"
        >

          <div className="relative">

            {/* Glow */}

            <div className="absolute inset-0 scale-90 rounded-full bg-[#C8B6A6]/20 blur-[100px]" />

            {/* Rotating ring */}

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -inset-5 rounded-[42%] border border-dashed border-[#C8B6A6]/30"
            />

            {/* Image card */}

            <motion.div
              style={{
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformPerspective: 150,
              }}
              className="relative rounded-[35px] border border-white/10 bg-gradient-to-br from-[#C8B6A6]/20 via-white/[0.04] to-transparent p-3 shadow-2xl backdrop-blur-xl"
            >

              <div className="relative overflow-hidden rounded-[27px] bg-[#141414]">

                <img
                  src={heroImage}
                  alt="Harshath Basha"
                  className="h-[440px] w-full object-cover object-center sm:h-[540px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                {/* Image label */}

                <div className="absolute bottom-7 left-7">

                  <p className="text-xs tracking-[0.3em] text-[#E6D5C3]">
                    DEVELOPER 
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    Building Ideas.
                  </h2>

                  <p className="mt-1 text-sm text-gray-400">
                    One line of code at a time.
                  </p>

                </div>

              </div>

            </motion.div>

            {/* Floating React */}

            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -left-10 top-20 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#151515]/90 p-4 shadow-2xl backdrop-blur-xl"
            >
              <FaReact className="text-3xl text-cyan-400" />

              <div>
                <p className="text-sm font-bold">React.js</p>
                <p className="text-xs text-gray-500">Frontend</p>
              </div>
            </motion.div>

            {/* Floating Backend Badge */}

<motion.div
  animate={{ y: [0, 12, 0] }}
  transition={{ duration: 3.5, repeat: Infinity }}
  className="absolute -right-10 top-1/2 rounded-2xl border border-white/10 bg-[#151515]/95 p-4 shadow-2xl backdrop-blur-xl"
>
  <div className="mb-3 flex items-center gap-2">
    <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E6D5C3]">
      Backend
    </p>
  </div>

  <div className="flex items-center gap-3">
    <SiNodedotjs className="text-2xl text-green-500" />
    <div>
      <p className="text-sm font-bold">Node.js</p>
      <p className="text-xs text-gray-500">Server Side</p>
    </div>
  </div>

  <div className="my-3 h-px bg-white/10" />

  <div className="flex items-center gap-3">
    <SiMongodb className="text-2xl text-green-500" />
    <div>
      <p className="text-sm font-bold">MongoDB</p>
      <p className="text-xs text-gray-500">Database</p>
    </div>
  </div>
</motion.div>


            

            {/* Floating MongoDB */}

            {/* Floating code */}

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-7 left-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#151515]/90 p-4 shadow-2xl backdrop-blur-xl"
            >
              <FaCode className="text-2xl text-[#E6D5C3]" />

              <div>
                <p className="text-sm font-bold">Clean Code</p>
                <p className="text-xs text-gray-500">Creative Mind</p>
              </div>
            </motion.div>

          </div>

        </motion.div>

      </div>

      {/* SCROLL TO EXPLORE */}

      <motion.a
        href="#about"
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.25em] text-gray-500 transition hover:text-[#E6D5C3]"
      >
        SCROLL TO EXPLORE

        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-[#C8B6A6]/50 p-1">
          <span className="h-2 w-1 rounded-full bg-[#E6D5C3]" />
        </span>

        <FaArrowDown className="text-[#C8B6A6]" />
      </motion.a>

    </section>
  );
};

export default Hero;
