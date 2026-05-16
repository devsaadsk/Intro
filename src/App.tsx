import { useState } from "react";
import { motion } from "framer-motion";

import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";

import {
  FaReact,
  FaNodeJs,
  FaPhp,
} from "react-icons/fa";

import {
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
} from "react-icons/si";
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    {
      name: "React",
      icon: <FaReact className="text-sky-400" size={28} />,
    },

    {
      name: "TypeScript",
      icon: <SiTypescript className="text-blue-500" size={28} />,
    },

    {
      name: "Node.js",
      icon: <FaNodeJs className="text-green-500" size={28} />,
    },

    {
      name: "Express",
      icon: <SiExpress className="text-white" size={28} />,
    },

    {
      name: "MongoDB",
      icon: <SiMongodb className="text-green-400" size={28} />,
    },

    {
      name: "MySQL",
      icon: <SiMysql className="text-blue-400" size={28} />,
    },

    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss className="text-cyan-400" size={28} />,
    },

    {
      name: "PHP",
      icon: <FaPhp className="text-indigo-400" size={28} />,
    },
  ];

  const projects = [
    {
      title: "Modern Portfolio",
      desc: "Premium animated portfolio with responsive sections and clean UI.",
    },
    {
      title: "Payroll System",
      desc: "Employee payroll management software with admin dashboard.",
    },
    {
      title: "Admin Dashboard",
      desc: "Responsive dashboard with CRUD and authentication system.",
    },
  ];

  return (
    <div className="bg-[#050816] text-white overflow-hidden">
      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 left-0 w-full z-50 px-4 md:px-6 pt-5">
        <div className="max-w-7xl mx-auto">
          <div className="h-[72px] px-5 md:px-7 rounded-2xl border border-white/10 bg-[#0b1120]/70 backdrop-blur-2xl flex items-center justify-between shadow-[0_0_40px_rgba(0,0,0,0.4)]">

            {/* LOGO */}
            <a
              href="#home"
              className="text-2xl font-black tracking-wide flex items-center gap-1"
            >
              <span className="text-white">Saad </span>
              <span className="text-orange-500">Shaikh</span>
            </a>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center gap-2">
              {["home", "about", "skills", "projects", "contact"].map(
                (item, index) => (
                  <a
                    key={index}
                    href={`#${item}`}
                    className="relative px-5 py-2.5 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </a>
                )
              )}
            </nav>

            {/* RIGHT BUTTON */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 transition text-sm font-semibold text-black"
              >
                Let's Talk
              </a>
            </div>

            {/* MOBILE BUTTON */}
            <button
              className="md:hidden w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* MOBILE MENU */}
          {menuOpen && (
            <div className="md:hidden mt-4 p-4 rounded-2xl border border-white/10 bg-[#0b1120]/95 backdrop-blur-2xl">
              <div className="flex flex-col gap-2">
                {["home", "about", "skills", "projects", "contact"].map(
                  (item, index) => (
                    <a
                      key={index}
                      href={`#${item}`}
                      onClick={() => setMenuOpen(false)}
                      className="px-4 py-3 rounded-xl text-gray-300 hover:bg-orange-500 hover:text-black transition-all duration-300"
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                    </a>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section
        id="home"
        className="min-h-screen flex items-center pt-32 px-6 relative"
      >
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-orange-500/10 blur-[140px] rounded-full"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {/* <p className="uppercase tracking-[5px] text-orange-400 text-xs mb-5">
              Full Stack Developer
            </p> */}

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-6">
              Building
              <span className="block bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">
                Modern Digital
              </span>
              Experiences.
            </h1>

            <p className="text-gray-400 text-base leading-7 max-w-xl mb-8">
              Transforming ideas into modern digital products with beautiful UI, responsive experiences and powerful full stack solutions.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="#projects"
                className="px-7 py-3 rounded-full bg-orange-500 hover:bg-orange-400 transition text-black font-semibold"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="px-7 py-3 rounded-full border border-white/10 hover:border-orange-400 hover:text-orange-400 transition"
              >
                Hire Me
              </a>
            </div>

            {/* SOCIAL */}
            <div className="flex gap-4">
              <a
                href="https://github.com/devsaadsk"
                target="_blank"
                className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:bg-orange-500 hover:text-black transition"
              >
                <Github size={20} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:bg-orange-500 hover:text-black transition"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="mailto:example@gmail.com"
                className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center hover:bg-orange-500 hover:text-black transition"
              >
                <Mail size={20} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500/20 blur-[120px] rounded-full"></div>

              <div className="relative w-[412px] h-[410px] rounded-[35px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-2xl p-9">
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="w-20 h-20 rounded-3xl bg-orange-500 flex items-center justify-center text-3xl font-black text-black mb-7">
                      SS
                    </div>
                    <h2 className="text-[26px] md:text-[30px] font-black leading-tight mb-4">
                      Full Stack <span className="text-orange-400">Developer</span>
                    </h2>

                    <p className="text-gray-400 leading-5 text-sm">
                      Passionate about creating modern, responsive and user-friendly web applications with clean UI and scalable backend systems.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-black/30 border border-white/10">
                      <h3 className="text-2xl font-black text-orange-400">
                        15+
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">Projects</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-black/30 border border-white/10">
                      <h3 className="text-2xl font-black text-orange-400">
                        2+
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">Years</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-28 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-orange-400 uppercase tracking-[5px] text-xs mb-5">
              About
            </p>

            <h2 className="text-3xl md:text-5xl font-black leading-tight">
              Premium Design &
              <br />
              Scalable Development
            </h2>
          </div>

          <div>
            <p className="text-gray-400 text-base leading-8 mb-10">
              I focus on clean UI/UX, responsive layouts, smooth animations and
              scalable backend architecture to build modern web applications.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-3xl border border-white/10 bg-[#111827]">
                <h3 className="text-3xl font-black text-orange-400 mb-3">
                  100%
                </h3>

                <p className="text-gray-400 text-sm">Responsive Design</p>
              </div>

              <div className="p-6 rounded-3xl border border-white/10 bg-[#111827]">
                <h3 className="text-3xl font-black text-orange-400 mb-3">
                  Fast
                </h3>

                <p className="text-gray-400 text-sm">
                  Performance Optimized
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="py-28 px-6 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="text-orange-400 uppercase tracking-[5px] text-xs mb-5">
              Skills
            </p>

            <h2 className="text-3xl md:text-5xl font-black">
              Technologies I Use
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {skills.map((skill, index) => (
              <motion.div
                whileHover={{ y: -8 }}
                key={index}
                className="group p-5 rounded-3xl bg-gradient-to-b from-[#111827] to-[#0f172a] border border-white/5 hover:border-orange-400 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                  {skill.icon}
                </div>

                <h3 className="text-lg font-semibold mb-4 group-hover:text-orange-400 transition">
                  {skill.name}
                </h3>

                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-orange-400 rounded-full"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-orange-400 uppercase tracking-[5px] text-xs mb-5">
              Projects
            </p>

            <h2 className="text-3xl md:text-5xl font-black">
              Featured Work
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                whileHover={{ y: -10 }}
                key={index}
                className="rounded-[30px] overflow-hidden border border-white/5 bg-[#111827] hover:border-orange-400 transition"
              >
                <div className="h-64 bg-gradient-to-br from-orange-500/20 to-black flex items-center justify-center text-6xl font-black text-white/10">
                  0{index + 1}
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-black mb-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 leading-7 text-sm mb-7">
                    {project.desc}
                  </p>

                  <button className="w-full h-12 rounded-2xl bg-orange-500 hover:bg-orange-400 transition text-black font-semibold flex items-center justify-center gap-2">
                    View Project
                    <ExternalLink size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="py-28 px-6 bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-orange-400 uppercase tracking-[5px] text-xs mb-5">
              Contact
            </p>

            <h2 className="text-3xl md:text-5xl font-black leading-tight mb-5">
              Let's Work Together
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto leading-7">
              Available for freelance projects, full stack development and modern
              website creation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* EMAIL */}
            <div className="group p-7 rounded-[30px] bg-[#111827] border border-white/5 hover:border-orange-400 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-500/20 flex items-center justify-center mb-6">
                <Mail className="text-orange-400" size={24} />
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-orange-400 transition">
                Email
              </h3>

              <p className="text-gray-400 text-sm break-all">
                saadsageer.sk@gmail.com
              </p>
            </div>

            {/* GITHUB */}
            <a
              href="https://github.com/devsaadsk"
              target="_blank"
              className="group p-7 rounded-[30px] bg-[#111827] border border-white/5 hover:border-orange-400 transition-all duration-300 block"
            >
              <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-500/20 flex items-center justify-center mb-6">
                <Github className="text-orange-400" size={24} />
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-orange-400 transition">
                GitHub
              </h3>

              <p className="text-gray-400 text-sm">
                github.com/devsaadsk
              </p>
            </a>

            {/* LINKEDIN */}
            <a
              href="https://linkedin.com"
              target="_blank"
              className="group p-7 rounded-[30px] bg-[#111827] border border-white/5 hover:border-orange-400 transition-all duration-300 block"
            >
              <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-500/20 flex items-center justify-center mb-6">
                <Linkedin className="text-orange-400" size={24} />
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-orange-400 transition">
                LinkedIn
              </h3>

              <p className="text-gray-400 text-sm">
                Connect professionally
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-8 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>© 2026 Saad Shaikh • Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
}