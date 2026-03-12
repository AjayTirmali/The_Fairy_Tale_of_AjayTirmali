import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ExternalLink, Star } from "lucide-react";
import { useState } from "react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function App() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <div className="bg-slate-950 text-white font-sans overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="fixed inset-0 -z-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-purple-950/30 to-slate-950"></div>
        
        {/* Animated Orbs */}
        <motion.div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/40 rounded-full blur-3xl"
          animate={{ 
            x: [0, 30, 0],
            y: [0, 50, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        ></motion.div>
        
        <motion.div 
          className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-pink-600/30 rounded-full blur-3xl"
          animate={{ 
            x: [0, -30, 0],
            y: [0, -50, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        ></motion.div>
        
        <motion.div 
          className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"
          animate={{ 
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        ></motion.div>
      </div>

      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center p-6 relative z-10">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 mb-8 shadow-2xl shadow-pink-500/50">
            <span className="text-4xl">👨‍💻</span>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            variants={itemVariants}
            className="text-7xl md:text-8xl font-black mb-6 leading-tight"
          >
            The Fairy Tale of <br/>
            <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-lg">
              Ajay Tirmali
            </span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="max-w-2xl text-xl opacity-80 mb-12 leading-relaxed"
          >
            Once upon a time, a curious developer began a journey into AI, Full-Stack development and problem solving… ✨
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex gap-4 justify-center flex-wrap mb-8"
          >
            <motion.a 
              href="mailto:ajaytirmali1137@gmail.com"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(236, 72, 153, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 transition-all duration-300 font-bold flex items-center gap-2 shadow-lg"
            >
              <Mail className="w-5 h-5" /> Email
            </motion.a>
            
            <motion.a 
              href="https://github.com/ajaytirmali"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6, 182, 212, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 font-bold flex items-center gap-2 shadow-lg"
            >
              <Github className="w-5 h-5" /> GitHub
            </motion.a>
            
            <motion.a 
              href="https://www.linkedin.com/in/ajay-tirmali/"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(99, 102, 241, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 font-bold flex items-center gap-2 shadow-lg"
            >
              <Linkedin className="w-5 h-5" /> LinkedIn
            </motion.a>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex gap-2 justify-center flex-wrap"
          >
            {["React", "Node.js", "MongoDB", "Python", "AI/ML"].map((tech, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full text-sm font-medium hover:bg-purple-500/40 transition-colors"
              >
                #{tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-8 h-12 rounded-full border-2 border-pink-400 flex items-start justify-center p-2">
            <motion.div 
              className="w-1 h-3 bg-pink-400 rounded-full"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            ></motion.div>
          </div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.h2 
            className="text-6xl md:text-7xl font-black mb-4 inline-block"
            whileHover={{ scale: 1.05 }}
          >
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">📖</span>
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent ml-3">The Origin Story</span>
          </motion.h2>
          
          <motion.div 
            className="mt-8 p-12 rounded-3xl bg-gradient-to-br from-purple-500/10 via-slate-800/50 to-pink-500/10 border border-purple-500/30 backdrop-blur-xl hover:border-pink-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20"
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-xl opacity-90 leading-8 mb-8">
              I am an MCA graduate and aspiring AI Developer who loves building real-world applications. From machine learning models to full-stack platforms, my goal is to craft technology that feels magical to users. With a passion for innovation and problem-solving, I turn ideas into impactful solutions.
            </p>
            
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { label: "Goals", value: "Mastering AI" },
                { label: "Projects", value: "6+" },
                { label: "Experience", value: "1 Year" }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="text-center"
                >
                  <div className="text-2xl font-bold text-cyan-400">{stat.value}</div>
                  <div className="opacity-70 text-sm mt-2">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* SKILLS SECTION */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-950 via-purple-900/10 to-slate-950 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 
            className="text-6xl md:text-7xl font-black text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            ✨ Magical Powers
          </motion.h2>

          <motion.div 
            className="grid md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { name: "React", icon: "⚛️", color: "from-cyan-500 to-blue-600" },
              { name: "Node.js", icon: "🟢", color: "from-green-500 to-emerald-600" },
              { name: "MongoDB", icon: "🍃", color: "from-green-600 to-teal-600" },
              { name: "Python", icon: "🐍", color: "from-yellow-500 to-amber-600" },
              { name: "Java", icon: "☕", color: "from-orange-600 to-red-700" },
              { name: "JavaScript", icon: "📜", color: "from-yellow-400 to-orange-500" },
              { name: "SQL & MySQL", icon: "🗄️", color: "from-indigo-500 to-purple-600" },
              { name: "Database Design", icon: "📐", color: "from-blue-600 to-cyan-500" },
              { name: "Machine Learning", icon: "🤖", color: "from-purple-500 to-pink-600" },
              { name: "DSA", icon: "📊", color: "from-blue-500 to-indigo-600" },
              { name: "Cybersecurity", icon: "🔒", color: "from-red-500 to-pink-600" },
              { name: "Git", icon: "🔧", color: "from-orange-500 to-red-600" }
            ].map((skill, idx) => (
              <motion.div 
                key={idx}
                variants={itemVariants}
                onHoverStart={() => setHoveredSkill(idx)}
                onHoverEnd={() => setHoveredSkill(null)}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group relative"
              >
                <motion.div 
                  className={`absolute -inset-1 bg-gradient-to-r ${skill.color} rounded-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur group-hover:blur-xl`}
                  animate={hoveredSkill === idx ? { scale: 1.2 } : { scale: 1 }}
                ></motion.div>
                
                <motion.div 
                  className="relative h-40 bg-gradient-to-br from-slate-800/60 to-slate-900/60 rounded-2xl border border-purple-500/30 group-hover:border-pink-500/50 transition-all duration-300 backdrop-blur-sm flex flex-col items-center justify-center p-6 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <motion.div 
                    className="text-5xl mb-3 z-10"
                    animate={hoveredSkill === idx ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
                  >
                    {skill.icon}
                  </motion.div>
                  <h3 className="text-lg font-bold text-center z-10 group-hover:text-pink-300 transition-colors">{skill.name}</h3>
                  <motion.div 
                    className="mt-2 flex gap-1"
                    initial={{ opacity: 0 }}
                    animate={hoveredSkill === idx ? { opacity: 1 } : { opacity: 0 }}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section className="py-24 px-6 max-w-5xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-6xl md:text-7xl font-black text-center mb-16 bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent"
        >
          ⚔️ Guild Training
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="group relative"
        >
          <motion.div 
            className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl opacity-25 group-hover:opacity-50 transition-opacity duration-300 blur"
            animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
            transition={{ duration: 5, repeat: Infinity }}
          ></motion.div>
          
          <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 p-12 rounded-3xl backdrop-blur-sm border border-purple-500/30 group-hover:border-pink-500/50 transition-all duration-300">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-3xl md:text-4xl font-bold mb-2">Software Developer Intern</h3>
                <p className="opacity-70 text-lg">Numetry Technologies • 2025</p>
              </div>
              <motion.span 
                className="text-5xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                💼
              </motion.span>
            </div>
            
            <motion.ul 
              className="list-none space-y-4 mt-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                "Built full-stack features using MERN stack with React, Node.js, Express, and MongoDB",
                "Implemented secure JWT authentication and role-based access control",
                "Improved performance with lazy loading, code splitting, and optimized database queries"
              ].map((item, idx) => (
                <motion.li 
                  key={idx}
                  variants={itemVariants}
                  className="flex items-start gap-4"
                >
                  <motion.div 
                    className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 flex items-center justify-center flex-shrink-0 mt-1"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="text-slate-950 font-bold">✓</span>
                  </motion.div>
                  <span className="opacity-90 leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div 
              className="mt-8 flex gap-2 flex-wrap"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {["MERN", "JWT", "REST API", "Database Design", "Performance Optimization"].map((tag, idx) => (
                <motion.span 
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ scale: 1.1 }}
                  className="px-4 py-2 bg-gradient-to-r from-purple-500/30 to-pink-500/30 border border-purple-500/50 rounded-full text-sm font-medium hover:from-purple-500/50 hover:to-pink-500/50 transition-all"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-950 via-purple-900/10 to-slate-950 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 
            className="text-6xl md:text-7xl font-black text-center mb-16 bg-gradient-to-r from-yellow-400 to-pink-400 bg-clip-text text-transparent"
            whileHover={{ scale: 1.05 }}
          >
            🗺️ Adventures
          </motion.h2>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <ProjectCard 
              title="Linux System Monitoring Tool"
              desc="Developed a Python-based Linux system monitoring tool to track CPU, memory, and disk usage in real-time using the psutil library, enabling identification of resource-intensive processes."
              emoji="🐧"
              color="from-orange-500 to-red-600"
              techs={["Python", "Linux", "psutil"]}
            />

            <ProjectCard 
              title="AI-Based Image Classifier"
              desc="Built a web app using Python and machine learning for real-time image classification. Trained model on custom image dataset, deployed it for user interaction."
              emoji="🤖"
              color="from-purple-500 to-indigo-600"
              techs={["Python", "Flask", "Scikit-learn", "HTML", "CSS", "JavaScript"]}
            />

            <ProjectCard 
              title="Wedding Planner"
              desc="Full MERN event management platform with real-time updates and beautiful UI"
              link="https://weding-red.vercel.app/"
              emoji="💒"
              color="from-pink-500 to-rose-600"
              techs={["React", "Node.js", "MongoDB", "Express"]}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-24 px-6 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-6xl md:text-7xl font-black mb-12 bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent"
        >
          📨 Send a Raven
        </motion.h2>

        <motion.div 
          className="flex flex-col md:flex-row gap-6 justify-center items-center mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.a 
            href="mailto:ajaytirmali1137@gmail.com"
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 rounded-full bg-gradient-to-r from-pink-500/30 to-purple-500/30 border border-pink-500/50 hover:border-pink-400 hover:from-pink-500/50 hover:to-purple-500/50 transition-all duration-300 font-bold flex items-center gap-3 shadow-lg hover:shadow-pink-500/30"
          >
            <Mail className="w-5 h-5" /> ajaytirmali1137@gmail.com
          </motion.a>
          
          <motion.div 
            variants={itemVariants}
            className="text-purple-400 text-2xl"
          >
            •
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500/30 to-blue-500/30 border border-cyan-500/50 font-bold flex items-center gap-3"
          >
            <Phone className="w-5 h-5" /> 8010816375
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 flex-wrap"
        >
          {[
            { icon: Github, href: "https://github.com/ajaytirmali", label: "GitHub" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/ajay-tirmali/", label: "LinkedIn" },
            { icon: Mail, href: "mailto:ajaytirmali1137@gmail.com", label: "Email" }
          ].map((social, idx) => (
            <motion.a
              key={idx}
              href={social.href}
              whileHover={{ scale: 1.2, rotate: 360 }}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 border border-purple-500/50 hover:border-pink-400 flex items-center justify-center hover:shadow-lg hover:shadow-pink-500/30 transition-all"
            >
              <social.icon className="w-6 h-6" />
            </motion.a>
          ))}
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="text-center p-8 border-t border-purple-500/20 relative z-10 bg-slate-950/50">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg"
        >
          © 2026 Ajay Tirmali — Crafted with <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>💜</motion.span> Magic ✨
        </motion.p>
      </footer>
    </div>
  );
}

function ProjectCard({ title, desc, link, emoji, color, techs }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative h-full"
    >
      <motion.div 
        className={`absolute -inset-1 bg-gradient-to-r ${color} rounded-2xl opacity-0 group-hover:opacity-50 transition-all duration-300 blur group-hover:blur-xl`}
      ></motion.div>
      
      <div className="relative bg-gradient-to-br from-slate-800/60 to-slate-900/60 p-8 rounded-2xl h-full flex flex-col backdrop-blur-sm border border-purple-500/30 group-hover:border-pink-500/50 transition-all duration-300">
        <motion.div 
          className="text-5xl mb-4"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {emoji}
        </motion.div>
        
        <h3 className="text-2xl font-bold mb-3 group-hover:text-pink-300 transition-colors">{title}</h3>
        <p className="opacity-80 mb-6 leading-relaxed flex-1">{desc}</p>
        
        {techs && (
          <div className="flex flex-wrap gap-2 mb-4">
            {techs.map((tech, idx) => (
              <span key={idx} className="px-2 py-1 bg-purple-500/30 text-xs rounded-md text-purple-200 border border-purple-500/50">
                {tech}
              </span>
            ))}
          </div>
        )}
        
        <motion.div 
          className="flex items-center justify-between mt-auto"
        >
          <span className="text-xl">🚀</span>
          {link && (
            <motion.a 
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ gap: 8 }}
              className="text-pink-400 group-hover:text-pink-300 transition-all duration-300 font-bold flex items-center gap-1"
            >
              View <ExternalLink className="w-4 h-4" />
            </motion.a>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
