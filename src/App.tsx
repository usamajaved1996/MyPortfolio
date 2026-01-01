import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, Smartphone, Code, Rocket, Menu, X, MapPin, Award, Phone } from "lucide-react";
import { useState, useEffect } from "react";

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Enhanced smooth scrolling for anchor links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement;
      
      if (anchor && anchor.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetId = anchor.getAttribute('href')?.substring(1);
        const targetElement = document.getElementById(targetId || '');
        
        if (targetElement) {
          const offset = 80; // Navbar height
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  const projects = [
    {
      title: "Siha Health",
      desc: "Digital healthcare platform providing consultation, lab booking, medicine ordering, and insurance claim management with a clean, user‑friendly interface.",
      tech: "React Native • Firebase • REST APIs • Healthcare UX",
      play: "https://play.google.com/store/apps/details?id=com.sihaHealth&hl=en",
      appstore: "https://apps.apple.com/us/app/siha-health/id6478405804",
      images: ["/siha-1.webp", "/siha-2.webp","/siha-3.webp"],
    },
    {
      title: "Chekdin",
      desc: "Location‑based coupon and rewards app allowing users to discover nearby deals, redeem offers, and manage merchant check‑ins seamlessly.",
      tech: "React Native • Maps • Firebase • Real‑time Data",
      play: "https://play.google.com/store/apps/details?id=com.checkdinapp&hl=en",
      appstore: "https://apps.apple.com/us/app/chekdin/id6459511798",
      images: ["/checkdin-1.webp", "/checkdin-2.webp", "/checkdin-3.webp"],
    },
    {
      title: "Hydrojeen IoT",
      desc: "IoT‑enabled water delivery and monitoring application with real‑time tracking, order management, and fleet visibility.",
      tech: "React Native • IoT • Firebase • REST APIs",
      play: "https://play.google.com/store/apps/details?id=com.hydrojeen.iot",
      appstore: "https://apps.apple.com/us/app/%D9%87%D9%8A%D8%AF%D8%B1%D9%88%D8%AC%D9%8A%D9%86/id1546619911",
      images: ["/hydro-1.webp", "/hydro-2.webp","/hydro-3.webp"],
    },
    {
      title: "Hydrojeen Trucks",
      desc: "Fleet and logistics management app for drivers, enabling efficient delivery tracking, task handling, and operational reporting.",
      tech: "React Native • Fleet Management • APIs",
      play: "https://play.google.com/store/apps/details?id=com.iot.hydrojeen.trucks&hl=en",
      appstore: "https://apps.apple.com/us/app/%D8%AE%D8%AF%D9%85%D8%A7%D8%AA-%D9%87%D9%8A%D8%AF%D8%B1%D9%88%D8%AC%D9%8A%D9%86/id1633427479",
      images: ["/truck-1.webp", "/truck-2.webp","/truck-3.webp"],
    },
    {
      title: "Fangrip Fantasy Disc Golf",
      desc: "Fantasy sports mobile application focused on disc golf, featuring real‑time scoring, player stats, and league management.",
      tech: "React Native • Sports Tech • APIs",
      play: "https://play.google.com/store/apps/details?id=com.fangrip_fantasydiscgolf",
      appstore: null,
      images: ["/fangrip-1.webp","/fangrip-2.webp","/fangrip-3.webp"],
    },
  ];

  const technologies = [
    "JavaScript", "TypeScript", "React Native", "Redux Toolkit", "Redux", 
    "Firebase", "Supabase", "Node.js", "MongoDB", "REST APIs", "Android", 
    "iOS", "Jest", "HTML/CSS", "Git", "Functional Programming", "Unit Testing", 
    "Integration Testing", "E2E Testing", "Mobile UI/UX Design"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/50 shadow-lg shadow-indigo-500/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.a 
            href="#home" 
            className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Osama Javed
          </motion.a>
          <div className="hidden md:flex gap-2">
            {[
              { href: "#home", label: "Home" },
              { href: "#about", label: "About" },
              { href: "#experience", label: "Experience" },
              { href: "#skills", label: "Skills" },
              { href: "#projects", label: "Projects" },
              { href: "#contact", label: "Contact" }
            ].map((item) => (
              <NavLink key={item.href} href={item.href}>
                {item.label}
              </NavLink>
            ))}
          </div>
          <motion.button 
            className="md:hidden text-slate-300 p-2 rounded-lg hover:bg-slate-800 transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-slate-800 bg-slate-950/98 backdrop-blur-xl"
          >
            <div className="flex flex-col px-6 py-4 gap-2">
              {[
                { href: "#home", label: "Home" },
                { href: "#about", label: "About" },
                { href: "#experience", label: "Experience" },
                { href: "#skills", label: "Skills" },
                { href: "#projects", label: "Projects" },
                { href: "#contact", label: "Contact" }
              ].map((item) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="px-4 py-3 rounded-lg hover:bg-indigo-500/10 hover:text-indigo-400 transition text-slate-300"
                  onClick={() => setMobileMenuOpen(false)}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="min-h-screen flex items-center justify-center max-w-7xl mx-auto px-6 pt-20 pb-28">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-1 animate-pulse"></div>
              <ProfileImage />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
              React Native Developer
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            Crafting High‑Quality{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              React Native
            </span>{" "}
            Apps
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-4"
          >
            I'm <span className="font-semibold text-indigo-400">Syed Muhammad Osama Javed</span>
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-slate-400 max-w-2xl mx-auto mb-10"
          >
            A React Native Developer with <span className="text-indigo-400 font-semibold">4+ years</span> of experience building scalable, production‑ready Android & iOS applications for startups and global clients.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a 
              href="#projects" 
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg shadow-indigo-500/50 font-semibold"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-xl border-2 border-slate-700 hover:border-indigo-500 hover:bg-slate-800/50 transition-all font-semibold"
            >
              Get In Touch
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-slate-400"
          >
            <div className="flex items-center gap-2">
              <Award className="text-indigo-400" size={18} />
              <span>4+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="text-indigo-400" size={18} />
              <span>10+ Apps Published</span>
            </div>
            <div className="flex items-center gap-2">
              <Code className="text-indigo-400" size={18} />
              <span>Production Ready</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-slate-900/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="grid md:grid-cols-3 gap-12"
          >
            <div className="md:col-span-1">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                About Me
              </h2>
              <p className="text-slate-400 text-lg">
                Building mobile experiences that matter
              </p>
            </div>
            <div className="md:col-span-2 text-slate-300 leading-relaxed space-y-4">
              <p className="text-lg">
                I'm a JavaScript enthusiast who loves tinkering with React projects and building amazing apps. With over 4 years of experience as a React Native Developer, I've had the chance to work with startups, corporate teams, and U.S.-based clients, creating everything from small prototypes to large-scale apps with thousands of downloads.
              </p>
              <p className="text-lg">
                Along the way, I've learned to craft sleek, scalable solutions that deliver real value. I specialize in building clean, scalable, and high‑performance mobile applications using React Native, taking apps from idea to successful deployment on the Google Play Store and Apple App Store.
              </p>
              <p className="text-lg">
                My expertise includes developing hybrid mobile apps with clean JavaScript code, integrating RESTful APIs, optimizing app performance, managing deployments on both major app stores, and leading development teams through daily stand-ups and code reviews. I'm passionate about writing maintainable code, delivering smooth user experiences, and creating mobile solutions that solve real business problems.
              </p>
              <p className="text-lg">
                When I'm not coding, I'm contributing to the open-source community, sharing what I've learned, and staying ahead of the latest tech trends. For me, it's all about turning ambitious ideas into apps that users love.
              </p>
              
              <motion.div 
                className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {[
                  { value: "10+", label: "Apps Published" },
                  { value: "4+", label: "Years Experience" },
                  { value: "5+", label: "Companies Worked" },
                  { value: "100%", label: "Production Ready" }
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-indigo-500/50 transition-all"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="text-3xl font-bold text-indigo-400 mb-1">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="mt-8 p-6 rounded-xl bg-slate-950/50 border border-slate-800"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="text-xl font-semibold mb-4 text-indigo-400">Key Achievements</h3>
                <ul className="space-y-2 text-slate-300">
                  {[
                    "Led development of large-scale apps with thousands of downloads",
                    "Successfully managed deployments on Google Play Store and Apple App Store",
                    "Improved app performance through code reviews and refactoring, resulting in faster load times",
                    "Worked with international teams and U.S.-based clients",
                    "Implemented localization and multi-language support for broader user base"
                  ].map((achievement, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, margin: "-50px" }}
                      transition={{ duration: 0.5, delay: 0.6 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="text-indigo-400 mt-1">•</span>
                      <span>{achievement}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="bg-slate-900/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Work Experience
            </motion.h2>
            <motion.p 
              className="text-center text-slate-400 text-lg mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Building apps with leading companies and startups
            </motion.p>
            <div className="space-y-8">
              <ExperienceItem
                company="Getweys"
                role="React Native Developer"
                period="03/2025 - 10/2025"
                type="Full-time"
                highlights={[
                  "Developed and maintained cross-platform mobile applications using React Native",
                  "Integrated RESTful APIs and optimized app performance for smoother user experience",
                  "Collaborated with backend and design teams to deliver feature-rich, user-friendly apps",
                  "Implemented clean and reusable JavaScript components following best practices"
                ]}
              />
              <ExperienceItem
                company="Hydrojeen"
                location="Riyadh, Saudi Arabia"
                role="Senior Mobile Application Developer"
                period="10/2024 - 01/2025"
                type="Full-time (Remote)"
                highlights={[
                  "Developed hybrid mobile apps with clean, scalable JavaScript code",
                  "Translated customer requirements into functional and optimized solutions",
                  "Managed app deployments on Google Play Store and Apple App Store",
                  "Led daily stand-ups to track progress, resolve issues, and ensure team alignment",
                  "Improved app performance through code reviews and refactoring"
                ]}
              />
              <ExperienceItem
                company="Tradesol"
                role="Senior Mobile Application Developer"
                period="01/2024 - 09/2024"
                type="Full-time"
                highlights={[
                  "Led development of hybrid mobile apps with clean, scalable JavaScript code",
                  "Translated customer requirements into robust and efficient code",
                  "Successfully managed deployments on both major app stores",
                  "Conducted daily stand-up meetings to track progress and resolve blockers",
                  "Enhanced application performance through code reviews and refactoring"
                ]}
              />
              <ExperienceItem
                company="Sator-It Pvt Ltd"
                role="Mobile Application Developer"
                period="04/2022 - 12/2023"
                type="Full-time"
                highlights={[
                  "Spearheaded development of hybrid mobile applications",
                  "Collaborated closely with UI/UX designers to implement user-centric interfaces",
                  "Conducted unit testing and integrated automated test scripts",
                  "Managed successful deployments on Google Play Store and Apple App Store",
                  "Worked on localization and multi-language support"
                ]}
              />
              <ExperienceItem
                company="Quad Beans Pvt Ltd"
                role="Mobile Application Developer"
                period="07/2020 - 03/2022"
                type="Full-time"
                highlights={[
                  "Assisted in development of new features focusing on performance optimization",
                  "Participated in code reviews and implemented feedback",
                  "Collaborated with design and backend teams for seamless API integration",
                  "Gained hands-on experience with React Native libraries and Firebase",
                  "Enhanced development workflows by adopting agile methodologies"
                ]}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="bg-slate-900/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Education
            </motion.h2>
            <div className="max-w-3xl mx-auto mt-12 space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-indigo-500/50 transition-all"
                whileHover={{ scale: 1.02, x: 10 }}
              >
                <h3 className="text-xl font-bold text-indigo-400 mb-2">Masters in Computer Engineering</h3>
                <p className="text-slate-300">Cyprus International University • North Cyprus</p>
                <p className="text-slate-400 text-sm mt-1">In Process</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-indigo-500/50 transition-all"
                whileHover={{ scale: 1.02, x: 10 }}
              >
                <h3 className="text-xl font-bold text-indigo-400 mb-2">Bachelors in Software Engineering</h3>
                <p className="text-slate-300">Virtual University • Karachi</p>
                <p className="text-slate-400 text-sm mt-1">Completed 04/2023</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              What I Do Best
            </motion.h2>
            <motion.p 
              className="text-center text-slate-400 text-lg mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Specialized skills for building exceptional mobile apps
            </motion.p>
            <div className="grid md:grid-cols-3 gap-8 mb-20">
            <Feature 
              icon={<Smartphone size={32} />} 
              title="Mobile Development" 
              desc="Cross‑platform Android & iOS apps with React Native, optimized for performance and scalability." 
            />
            <Feature 
              icon={<Code size={32} />} 
              title="Clean Architecture" 
              desc="Reusable components, Redux Toolkit, TypeScript, and best practices for maintainable code." 
            />
            <Feature 
              icon={<Rocket size={32} />} 
              title="App Launch & Growth" 
              desc="Play Store & App Store deployments, performance tuning, and ongoing improvements." 
            />
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h3 
              className="text-2xl font-semibold text-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Technologies & Tools
            </motion.h3>
            <div className="flex flex-wrap justify-center gap-3">
              {technologies.map((tech, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: false, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="px-6 py-3 rounded-full bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-indigo-500/10 transition-all cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="bg-slate-900/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Featured Projects
            </motion.h2>
            <motion.p 
              className="text-center text-slate-400 text-lg mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Real apps, real users, real impact
            </motion.p>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 50, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -12, scale: 1.02 }}
                  className="group p-8 rounded-2xl bg-slate-950/50 border border-slate-800 hover:border-indigo-500/50 transition-all shadow-xl hover:shadow-2xl hover:shadow-indigo-500/10"
                >
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-indigo-400 transition">
                    {p.title}
                  </h3>
                  {p.images && p.images.length > 0 && (
                    <div className={`mt-4 grid gap-3 ${p.images.length === 1 ? 'grid-cols-1' : p.images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                      {p.images.map((img, idx) => (
                        <motion.img
                          key={idx}
                          src={img}
                          alt={`${p.title} screenshot ${idx + 1}`}
                          className="rounded-xl border border-slate-800 group-hover:border-indigo-500/50 transition w-full h-auto object-cover"
                          whileHover={{ scale: 1.02 }}
                        />
                      ))}
                    </div>
                  )}
                  <p className="mt-4 text-slate-300 leading-relaxed">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.split(' • ').map((t, idx) => (
                      <span key={idx} className="px-3 py-1 text-xs rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-4">
                    <a 
                      href={p.play} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition text-sm font-medium"
                    >
                      Play Store <ExternalLink size={14} />
                    </a>
                    {p.appstore && (
                      <a 
                        href={p.appstore} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 hover:border-indigo-500 hover:bg-slate-800 transition text-sm font-medium"
                      >
                        App Store <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Let's Work Together
            </motion.h2>
            <motion.p 
              className="text-lg text-slate-300 max-w-2xl mx-auto mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              I'm currently open to freelance, remote part‑time, and full‑time opportunities. If you're looking for a reliable React Native developer, let's connect.
            </motion.p>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <motion.a
              href="mailto:usama.shah2077@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-6 py-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-indigo-500/10 transition"
            >
              <Mail className="text-indigo-400" size={20} />
              <span>usama.shah2077@gmail.com</span>
            </motion.a>
            <motion.a
              href="tel:+905488381516"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-6 py-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-indigo-500/10 transition"
            >
              <Phone className="text-indigo-400" size={20} />
              <span>+90 (548) 838 15 16</span>
            </motion.a>
            <motion.a
              href="https://github.com/usamajaved1996"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-6 py-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-indigo-500/10 transition"
            >
              <Github className="text-indigo-400" size={20} />
              <span>GitHub</span>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/usama-javed96"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 px-6 py-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:bg-indigo-500/10 transition"
            >
              <Linkedin className="text-indigo-400" size={20} />
              <span>LinkedIn</span>
            </motion.a>
          </div>
          <div className="mb-8 flex items-center justify-center gap-2 text-slate-400">
            <MapPin size={18} className="text-indigo-400" />
            <span>Lefkosa, North Cyprus</span>
          </div>
          <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
            <p className="text-slate-300">
              <span className="font-semibold text-indigo-400">Available for:</span> Freelance Projects • Remote Work • Full-time Positions
            </p>
          </div>
        </motion.div>
      </section>

      <footer className="text-center py-8 text-slate-500 border-t border-slate-800">
        <p>© {new Date().getFullYear()} Syed Muhammad Osama Javed. All rights reserved.</p>
      </footer>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.querySelector(href);
      if (element) {
        const rect = element.getBoundingClientRect();
        const isInView = rect.top <= 100 && rect.bottom >= 100;
        setIsActive(isInView);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, [href]);

  return (
    <motion.a
      href={href}
      className={`relative px-4 py-2 rounded-lg font-medium transition-all ${
        isActive
          ? 'text-indigo-400 bg-indigo-500/10'
          : 'text-slate-300 hover:text-indigo-400 hover:bg-slate-800/50'
      }`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
      {isActive && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30"
          initial={false}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </motion.a>
  );
}

function ProfileImage() {
  const [imgSrc, setImgSrc] = useState("/profile.jpeg");
  const [showImage, setShowImage] = useState(true);
  
  const imageFormats = ["/profile.jpeg", "/profile.jpg", "/profile.png", "/profile.webp", "/osama.jpeg", "/osama.jpg", "/osama.png"];
  
  const handleError = () => {
    const currentIndex = imageFormats.indexOf(imgSrc);
    if (currentIndex < imageFormats.length - 1) {
      setImgSrc(imageFormats[currentIndex + 1]);
    } else {
      setShowImage(false);
    }
  };

  if (!showImage) return null;

  return (
    <img 
      src={imgSrc} 
      alt="Syed Muhammad Osama Javed"
      className="relative rounded-full w-32 h-32 md:w-40 md:h-40 object-cover border-4 border-slate-950"
      onError={handleError}
    />
  );
}

function ExperienceItem({ 
  company, 
  role, 
  period, 
  type, 
  location, 
  highlights 
}: { 
  company: string; 
  role: string; 
  period: string; 
  type: string; 
  location?: string; 
  highlights: string[]; 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30, scale: 0.95 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ x: 10, scale: 1.02 }}
      className="p-6 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-indigo-500/50 transition-all"
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
        <div>
          <h3 className="text-xl font-bold text-indigo-400">{company}</h3>
          {location && <p className="text-sm text-slate-400">{location}</p>}
        </div>
        <div className="text-right md:text-left">
          <p className="text-slate-300 font-semibold">{role}</p>
          <p className="text-sm text-slate-400">{period}</p>
          <span className="inline-block mt-1 px-3 py-1 text-xs rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            {type}
          </span>
        </div>
      </div>
      <ul className="space-y-2 mt-4">
        {highlights.map((highlight, i) => (
          <li key={i} className="flex items-start gap-2 text-slate-300">
            <span className="text-indigo-400 mt-1">•</span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10, scale: 1.03 }}
      className="p-8 rounded-2xl bg-slate-950/50 border border-slate-800 hover:border-indigo-500/50 transition-all text-center"
    >
      <div className="flex justify-center mb-4 text-indigo-400">{icon}</div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-slate-300 leading-relaxed">{desc}</p>
    </motion.div>
  );
}
