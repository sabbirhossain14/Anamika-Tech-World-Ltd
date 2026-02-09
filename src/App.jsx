import { useState, useEffect } from 'react'
import { 
  motion, 
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useAnimation
} from 'framer-motion'
import { 
  Code, 
  Globe, 
  Smartphone, 
  Server, 
  Shield, 
  Zap,
  Menu,
  X,
  ArrowRight,
  ArrowUp, // Added for back to top
  CheckCircle,
  Users,
  Award,
  MessageSquare,
  ChevronRight,
  Sparkles,
  Rocket,
  Cpu,
  Cloud,
  Database,
  Lock,
  BarChart,
  Palette,
  Smartphone as Phone,
  Terminal,
  GitBranch,
  Layers,
  Target,
  Heart,
  Star,
  ThumbsUp,
  TrendingUp,
  Clock,
  Shield as Security,
  Zap as Lightning,
  Coffee,
  Wifi,
  Upload,
  Download,
  Cpu as Processor,
  Eye,
  Fingerprint,
  Globe as Earth,
  Mail,
  MapPin,
  PhoneCall,
  Linkedin,
  Twitter,
  Github,
  Instagram,
  Facebook,
  Youtube
} from 'lucide-react'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeService, setActiveService] = useState(0)
  const [hoveredTech, setHoveredTech] = useState(null)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  
  const { scrollYProgress } = useScroll()
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.98])
  
  // Mouse follower effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY })
    }
    
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentProgress = (window.scrollY / totalScroll) * 100
      setScrollProgress(currentProgress)
      
      // Show back to top button after scrolling 300px
      if (window.scrollY > 300) {
        setShowBackToTop(true)
      } else {
        setShowBackToTop(false)
      }
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const services = [
    {
      icon: <Globe className="w-10 h-10" />,
      title: "Web Development",
      description: "Modern, responsive websites with cutting-edge technologies.",
      features: ["React/Next.js", "Vue.js", "Tailwind CSS", "SEO Optimized"],
      color: "from-cyan-500 to-blue-500",
      delay: 0
    },
    {
      icon: <Smartphone className="w-10 h-10" />,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications.",
      features: ["React Native", "Flutter", "iOS/Android", "PWA"],
      color: "from-purple-500 to-pink-500",
      delay: 0.1
    },
    {
      icon: <Server className="w-10 h-10" />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and deployment.",
      features: ["AWS/Azure", "Docker", "Kubernetes", "CI/CD"],
      color: "from-orange-500 to-red-500",
      delay: 0.2
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Cybersecurity",
      description: "Protect your digital assets with advanced security.",
      features: ["Pen Testing", "Data Encryption", "Firewalls", "Monitoring"],
      color: "from-green-500 to-emerald-500",
      delay: 0.3
    },
    {
      icon: <BarChart className="w-10 h-10" />,
      title: "Data Analytics",
      description: "Turn data into actionable insights.",
      features: ["Big Data", "Machine Learning", "Dashboards", "BI Tools"],
      color: "from-yellow-500 to-amber-500",
      delay: 0.4
    },
    {
      icon: <Palette className="w-10 h-10" />,
      title: "UI/UX Design",
      description: "Beautiful, intuitive user interfaces.",
      features: ["Figma/XD", "Prototyping", "User Testing", "Design Systems"],
      color: "from-pink-500 to-rose-500",
      delay: 0.5
    }
  ]

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "bg-gradient-to-br from-cyan-500/20 to-blue-500/20",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      description: "Full-featured online shopping platform"
    },
    {
      title: "Health & Fitness App",
      category: "Mobile Development",
      image: "bg-gradient-to-br from-purple-500/20 to-pink-500/20",
      tech: ["React Native", "Firebase", "GraphQL"],
      description: "AI-powered fitness tracking application"
    },
    {
      title: "Enterprise CRM",
      category: "Software Solutions",
      image: "bg-gradient-to-br from-orange-500/20 to-red-500/20",
      tech: ["Vue.js", "Python", "PostgreSQL", "Redis"],
      description: "Custom CRM for large corporations"
    }
  ]

  const techStack = [
    { name: "React", icon: <Sparkles />, color: "text-cyan-400" },
    { name: "Vue.js", icon: <Terminal />, color: "text-green-400" },
    { name: "Node.js", icon: <GitBranch />, color: "text-emerald-400" },
    { name: "Python", icon: <Cpu />, color: "text-yellow-400" },
    { name: "AWS", icon: <Cloud />, color: "text-orange-400" },
    { name: "Docker", icon: <Layers />, color: "text-blue-400" },
    { name: "MongoDB", icon: <Database />, color: "text-green-500" },
    { name: "Flutter", icon: <Smartphone />, color: "text-sky-400" },
    { name: "GraphQL", icon: <Target />, color: "text-pink-400" },
    { name: "Redis", icon: <Zap />, color: "text-red-400" },
    { name: "Kubernetes", icon: <Server />, color: "text-blue-500" },
    { name: "TensorFlow", icon: <Brain />, color: "text-orange-500" }
  ]

  const stats = [
    { value: "500+", label: "Projects Completed", icon: <Rocket />, suffix: "" },
    { value: "98", label: "Client Satisfaction", icon: <Heart />, suffix: "%" },
    { value: "50+", label: "Team Members", icon: <Users />, suffix: "" },
    { value: "24/7", label: "Support", icon: <Clock />, suffix: "" },
    { value: "15", label: "Countries", icon: <Globe />, suffix: "+" },
    { value: "99.9", label: "Uptime", icon: <Shield />, suffix: "%" }
  ]

  const testimonials = [
    {
      name: "Dr. Priya Sharma",
      role: "CEO, MedTech Solutions",
      content: "Anamika Tech transformed our legacy system into a modern cloud platform. The team's expertise and dedication were exceptional.",
      rating: 5,
      avatar: "P"
    },
    {
      name: "Rahul Verma",
      role: "CTO, FinTech Startup",
      content: "Their mobile app development exceeded our expectations. The app has 4.9 stars on both stores!",
      rating: 5,
      avatar: "R"
    },
    {
      name: "Ananya Patel",
      role: "Product Manager, EduTech",
      content: "From design to deployment, every step was professional. Our user engagement increased by 300%.",
      rating: 5,
      avatar: "A"
    }
  ]

  const floatingShapes = [
    { color: "cyan", size: "w-4 h-4", position: "top-1/4 left-10" },
    { color: "blue", size: "w-6 h-6", position: "top-1/3 right-20" },
    { color: "purple", size: "w-8 h-8", position: "bottom-1/4 left-20" },
    { color: "pink", size: "w-5 h-5", position: "bottom-1/3 right-10" },
    { color: "orange", size: "w-7 h-7", position: "top-10 left-1/2" }
  ]

  // Back to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black text-white overflow-x-hidden">
        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          {floatingShapes.map((shape, i) => (
            <motion.div
              key={i}
              className={`absolute ${shape.position} bg-${shape.color}-500/10 rounded-full ${shape.size}`}
              animate={{
                y: [0, -30, 0],
                x: [0, 20, 0],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Custom Cursor Effect */}
        <motion.div
          className="fixed w-8 h-8 rounded-full border-2 border-cyan-400/30 pointer-events-none z-50"
          animate={{
            x: cursorPosition.x - 16,
            y: cursorPosition.y - 16
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />

        {/* Scroll Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 origin-left z-50"
          style={{ scaleX: scrollYProgress }}
        />

        {/* Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 z-40 p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-md border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 group"
            >
              <motion.div
                animate={{
                  y: [0, -5, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative"
              >
                <ArrowUp className="w-6 h-6 text-cyan-400" />
                <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full" />
              </motion.div>
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-cyan-500 rounded-full animate-ping" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="sticky top-0 z-40 bg-gray-900/80 backdrop-blur-xl border-b border-gray-800/50"
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-3 group"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity" />
                  <div className="relative p-2 bg-gray-900 rounded-xl">
                    <Code className="w-8 h-8 text-cyan-400" />
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    Anamika Tech
                  </div>
                  <div className="text-xs text-gray-400">World Ltd.</div>
                </div>
              </motion.div>

              {/* Desktop Menu */}
              <div className="hidden lg:flex items-center space-x-8">
                {['Home', 'Services', 'Work', 'About', 'Contact'].map((item, idx) => (
                  <motion.a
                    key={item}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    href={`#${item.toLowerCase()}`}
                    className="relative group"
                  >
                    <span className="text-gray-300 group-hover:text-white transition-colors">
                      {item}
                    </span>
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 group-hover:w-full transition-all duration-300" />
                  </motion.a>
                ))}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity" />
                  <div className="relative px-8 py-3 bg-gray-900 rounded-full font-semibold">
                    Get Started
                  </div>
                </motion.button>
              </div>

              <button
                className="lg:hidden p-2 rounded-lg bg-gray-800"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-gray-900/95 backdrop-blur-xl border-b border-gray-800"
              >
                <div className="px-6 py-4 space-y-4">
                  {['Home', 'Services', 'Work', 'About', 'Contact'].map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      className="block py-3 text-lg hover:text-cyan-400 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </a>
                  ))}
                  <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full font-semibold mt-4">
                    Get Started
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>

        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center">
          <div className="container mx-auto px-6 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 3,
                    ease: "easeInOut" 
                  }}
                  className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full mb-8 border border-cyan-500/30"
                >
                  <Sparkles className="w-4 h-4 mr-2 text-cyan-400" />
                  <span className="text-sm font-semibold">✨ Pioneering Digital Innovation</span>
                </motion.div>
                
                <h1 className="text-6xl lg:text-8xl font-bold mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Code
                  </span>
                  <br />
                  <span className="text-white">Your Digital</span>
                  <br />
                  <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Future
                  </span>
                </h1>
                
                <p className="text-xl text-gray-300 mb-10 max-w-2xl">
                  We transform visionary ideas into powerful digital solutions. 
                  From startups to enterprises, we build the technology that powers tomorrow.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity" />
                    <div className="relative px-10 py-4 bg-gray-900 rounded-2xl font-semibold text-lg flex items-center">
                      Start Project <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 border-2 border-gray-700 rounded-2xl font-semibold text-lg hover:border-cyan-500 transition-colors group"
                  >
                    <span className="flex items-center">
                      Watch Demo <Play className="ml-3" />
                    </span>
                  </motion.button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                {/* 3D Animated Cube */}
                <div className="relative w-full h-[500px]">
                  <motion.div
                    animate={{ 
                      rotateY: [0, 180, 360],
                      rotateX: [0, 15, 0]
                    }}
                    transition={{ 
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear" 
                    }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="relative w-64 h-64">
                      {/* Cube faces */}
                      {['front', 'back', 'right', 'left', 'top', 'bottom'].map((face, i) => (
                        <motion.div
                          key={face}
                          className={`absolute w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm border border-cyan-500/30 rounded-2xl ${
                            face === 'front' ? 'translateZ(128px)' :
                            face === 'back' ? 'translateZ(-128px) rotateY(180deg)' :
                            face === 'right' ? 'translateX(128px) rotateY(90deg)' :
                            face === 'left' ? 'translateX(-128px) rotateY(-90deg)' :
                            face === 'top' ? 'translateY(-128px) rotateX(90deg)' :
                            'translateY(128px) rotateX(-90deg)'
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>

                  {/* Floating Icons */}
                  {[
                    { icon: <Code />, color: "cyan", delay: 0 },
                    { icon: <Globe />, color: "blue", delay: 0.5 },
                    { icon: <Smartphone />, color: "purple", delay: 1 },
                    { icon: <Server />, color: "green", delay: 1.5 }
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className={`absolute p-4 bg-gradient-to-br from-${item.color}-500/20 to-${item.color}-600/20 backdrop-blur-sm rounded-2xl border border-${item.color}-500/30`}
                      animate={{
                        y: [0, -30, 0],
                        x: i % 2 === 0 ? [0, 20, 0] : [0, -20, 0],
                        rotate: [0, 180, 360]
                      }}
                      transition={{
                        duration: 3 + i,
                        repeat: Infinity,
                        delay: item.delay,
                        ease: "easeInOut"
                      }}
                      style={{
                        left: `${25 + (i * 25)}%`,
                        top: `${20 + (i * 15)}%`
                      }}
                    >
                      <div className={`text-${item.color}-400`}>
                        {item.icon}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 relative">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full mb-6">
                <span className="text-sm font-semibold text-purple-400">✨ Our Expertise</span>
              </div>
              <h2 className="text-5xl lg:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Services
                </span>{' '}
                We Offer
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Comprehensive digital solutions tailored to your business needs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: service.delay }}
                  whileHover={{ y: -20, scale: 1.05 }}
                  onHoverStart={() => setActiveService(index)}
                  className="relative group"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                  <div className="relative p-8 bg-gray-900/50 backdrop-blur-sm rounded-3xl border border-gray-800 group-hover:border-cyan-500/50 transition-all duration-300 h-full">
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${service.color}/20 mb-6`}>
                      <div className={`bg-gradient-to-br ${service.color} bg-clip-text text-transparent`}>
                        {service.icon}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-gray-400 mb-6">{service.description}</p>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <motion.li
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-center"
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                    <motion.button
                      whileHover={{ x: 10 }}
                      className="mt-8 flex items-center text-cyan-400 group/btn"
                    >
                      Learn More
                      <ChevronRight className="ml-2 group-hover/btn:translate-x-2 transition-transform" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-20 bg-gradient-to-b from-gray-900/50 to-black/50">
          <div className="container mx-auto px-6">
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl font-bold text-center mb-16"
            >
              Our <span className="text-cyan-400">Technology</span> Stack
            </motion.h2>
            
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.2, y: -10 }}
                  onHoverStart={() => setHoveredTech(index)}
                  onHoverEnd={() => setHoveredTech(null)}
                  className={`p-6 rounded-2xl bg-gray-900/30 backdrop-blur-sm border border-gray-800 text-center transition-all duration-300 ${
                    hoveredTech === index ? 'border-cyan-500 shadow-2xl shadow-cyan-500/20' : ''
                  }`}
                >
                  <div className={`text-4xl mb-3 ${tech.color}`}>
                    {tech.icon}
                  </div>
                  <div className="font-semibold">{tech.name}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 mb-4">
                    <div className="text-cyan-400">{stat.icon}</div>
                  </div>
                  <div className="text-4xl lg:text-5xl font-bold mb-2">
                    {stat.value}
                    <span className="text-cyan-400">{stat.suffix}</span>
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="work" className="py-24 bg-gradient-to-b from-black/50 to-gray-900/50">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-5xl lg:text-7xl font-bold mb-6">
                Client <span className="text-cyan-400">Success</span> Stories
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Don't just take our word for it - hear from some of our amazing clients
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="p-8 bg-gray-900/30 backdrop-blur-sm rounded-3xl border border-gray-800"
                >
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center text-2xl font-bold mr-4">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="text-xl font-bold">{testimonial.name}</div>
                      <div className="text-cyan-400">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-6">{testimonial.content}</p>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="py-24">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-4xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10" />
              <div className="relative p-12 lg:p-20 text-center">
                <h2 className="text-5xl lg:text-7xl font-bold mb-8">
                  Ready to <span className="text-cyan-400">Transform</span> Your Business?
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-12">
                  Let's build something amazing together. Schedule a free consultation with our experts.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity" />
                    <div className="relative px-12 py-4 bg-gray-900 rounded-2xl font-semibold text-lg">
                      Schedule Call
                    </div>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-4 border-2 border-gray-700 rounded-2xl font-semibold text-lg hover:border-cyan-500 transition-colors"
                  >
                    View Portfolio
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900/50 backdrop-blur-sm border-t border-gray-800/50">
          <div className="container mx-auto px-6 py-12">
            <div className="grid md:grid-cols-4 gap-12">
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl">
                    <Code className="w-6 h-6" />
                  </div>
                  <div className="text-2xl font-bold">Anamika Tech</div>
                </div>
                <p className="text-gray-400">
                  Building the future of digital innovation, one line of code at a time.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-6">Services</h3>
                <ul className="space-y-3">
                  {services.slice(0, 4).map(service => (
                    <li key={service.title}>
                      <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                        {service.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-6">Contact</h3>
                <ul className="space-y-3">
                  <li className="flex items-center text-gray-400">
                    <Mail className="w-4 h-4 mr-3" />
                    contact@anamikatech.com
                  </li>
                  <li className="flex items-center text-gray-400">
                    <PhoneCall className="w-4 h-4 mr-3" />
                    +1 (555) 123-4567
                  </li>
                  <li className="flex items-center text-gray-400">
                    <MapPin className="w-4 h-4 mr-3" />
                    Silicon Valley, CA
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-6">Follow Us</h3>
                <div className="flex space-x-4">
                  {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
                    <motion.a
                      key={i}
                      whileHover={{ scale: 1.2, y: -5 }}
                      href="#"
                      className="p-3 bg-gray-800 rounded-xl hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
              <p>© {new Date().getFullYear()} Anamika Tech World Ltd. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

// Brain icon component
const Brain = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 19V4.5A2.5 2.5 0 0 1 5 2h4.5z" />
    <path d="M14.5 2A2.5 2.5 0 0 1 17 4.5v15a2.5 2.5 0 0 1-2.5 2.5H5A2.5 2.5 0 0 1 2.5 19" />
    <path d="M9.5 12H5" />
    <path d="M19 12h-4.5" />
  </svg>
)

// Play icon component
const Play = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
)

export default App