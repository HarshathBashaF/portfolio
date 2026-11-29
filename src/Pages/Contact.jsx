import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";

const SERVICE_ID = "service_5g4wt8o";
const TEMPLATE_ID = "template_ytl3rrs";
const PUBLIC_KEY = "D0AKc64e1GB7h5IsP";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
        PUBLIC_KEY
      )
      .then(() => {
        alert("Message Sent Successfully!");

        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to Send Message");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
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
            Contact
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            Let's <span className="text-[#C8B6A6]">Connect</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Feel free to contact me for freelance work, internships,
            collaborations or just to say hello.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-semibold">
              Get In Touch
            </h3>

            <p className="mt-6 leading-8 text-gray-400">
              I'm always excited to work on interesting projects and connect
              with amazing people.
            </p>

            <div className="mt-8 space-y-6">

              <div className="flex items-center gap-4">

                <div className="rounded-full bg-[#C8B6A6]/10 p-4 text-[#C8B6A6]">
                  <FaEnvelope />
                </div>

                <div>
                  <h4 className="font-semibold">
                    Send Your  Email Left Side ----
                  </h4>

                  <p className="text-gray-400">
                    yourmail@gmail.com
                  </p>
                </div>

              </div>

            </div>

            {/* Social */}

            <div className="mt-10 flex gap-5">

              <a
                href="https://github.com/HarshathBashaF"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 p-4 transition duration-300 hover:border-[#C8B6A6] hover:text-[#C8B6A6]"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 p-4 transition duration-300 hover:border-[#C8B6A6] hover:text-[#C8B6A6]"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:yourmail@gmail.com"
                className="rounded-full border border-white/10 p-4 transition duration-300 hover:border-[#C8B6A6] hover:text-[#C8B6A6]"
              >
                <FaEnvelope />
              </a>

            </div>

          </motion.div>

          {/* Right */}

          <motion.form
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg"
          >

            <div className="grid gap-6">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="rounded-xl border border-white/10 bg-transparent p-4 outline-none transition focus:border-[#C8B6A6]"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="rounded-xl border border-white/10 bg-transparent p-4 outline-none transition focus:border-[#C8B6A6]"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="rounded-xl border border-white/10 bg-transparent p-4 outline-none transition focus:border-[#C8B6A6]"
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
                className="resize-none rounded-xl border border-white/10 bg-transparent p-4 outline-none transition focus:border-[#C8B6A6]"
              />

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#C8B6A6] to-[#E6D5C3] py-4 font-semibold text-black transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}

                <FaPaperPlane />
              </button>

            </div>

          </motion.form>

        </div>

      </div>
    </section>
  );
};

export default Contact;