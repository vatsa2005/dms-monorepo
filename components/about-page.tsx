"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Space_Grotesk } from "next/font/google";
import {
  BarChart3,
  Droplets,
  CloudSun,
  FileText,
  Bell,
  Activity,
  ChevronRight,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export default function AboutPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 3; // Make canvas taller to cover the entire page
    };

    setCanvasDimensions();
    window.addEventListener("resize", setCanvasDimensions);

    // Ripple effect
    class Ripple {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      speed: number;
      color: string;
      opacity: number;

      constructor() {
        this.x = canvas ? Math.random() * canvas.width : 0;
        this.y = canvas ? Math.random() * canvas.height : 0;
        this.radius = 0;
        this.maxRadius = Math.random() * 100 + 50;
        this.speed = Math.random() * 0.8 + 0.2;

        // Create a color palette of soft violet/blue tones
        const hue = Math.random() * 60 + 220; // 220-280 range (blues to purples)
        const saturation = Math.random() * 30 + 70; // 70-100% saturation
        const lightness = Math.random() * 20 + 60; // 60-80% lightness

        this.color = `hsla(${hue}, ${saturation}%, ${lightness}%`;
        this.opacity = Math.random() * 0.07 + 0.03; // Very subtle opacity
      }

      update() {
        if (this.radius < this.maxRadius) {
          this.radius += this.speed;
        } else {
          this.radius = 0;
          this.x = canvas ? Math.random() * canvas.width : 0;
          this.y = canvas ? Math.random() * canvas.height : 0;
        }
      }

      draw() {
        if (!ctx) return;

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        // Create a radial gradient for each ripple
        const gradient = ctx.createRadialGradient(
          this.x,
          this.y,
          0,
          this.x,
          this.y,
          this.radius
        );

        gradient.addColorStop(0, `${this.color}, ${this.opacity})`);
        gradient.addColorStop(1, `${this.color}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fill();
      }
    }

    const ripples: Ripple[] = [];
    const numberOfRipples = 15;

    for (let i = 0; i < numberOfRipples; i++) {
      ripples.push(new Ripple());
    }

    const animate = () => {
      // Clear only with a semi-transparent background to create a trail effect
      ctx.fillStyle = "rgba(2, 6, 23, 0.03)"; // Very subtle fade for trail effect
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Create a subtle radial gradient background
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = Math.max(canvas.width, canvas.height);

      const bgGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        radius
      );

      bgGradient.addColorStop(0, "rgba(15, 23, 42, 0.01)");
      bgGradient.addColorStop(0.5, "rgba(30, 41, 59, 0.01)");
      bgGradient.addColorStop(1, "rgba(2, 6, 23, 0.01)");

      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw ripples
      ripples.forEach((ripple) => {
        ripple.update();
        ripple.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", setCanvasDimensions);
    };
  }, []);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const features = [
    {
      icon: BarChart3,
      title: "Milk Yield Analytics",
      description:
        "Track production metrics with AI-powered insights and forecasting.",
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: Droplets,
      title: "Smart Inventory Tracking",
      description:
        "Real-time monitoring of feed, supplies, and equipment levels.",
      color: "from-violet-500 to-purple-600",
    },
    {
      icon: Activity,
      title: "Livestock Monitoring",
      description:
        "Health tracking, breeding cycles, and individual animal profiles.",
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: CloudSun,
      title: "Weather Recommendations",
      description:
        "Adaptive planning based on weather forecasts and historical data.",
      color: "from-amber-500 to-orange-600",
    },
    {
      icon: FileText,
      title: "Digital Record Keeping",
      description: "Secure, compliant documentation with instant retrieval.",
      color: "from-pink-500 to-rose-600",
    },
    {
      icon: Bell,
      title: "Real-Time Alerts",
      description:
        "Instant notifications for critical events and threshold triggers.",
      color: "from-blue-500 to-indigo-600",
    },
  ];

  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "Elena Rodriguez",
      role: "Head of Agriculture",
      image: "/placeholder.svg?height=100&width=100",
    },
    {
      name: "James Wilson",
      role: "Lead Engineer",
      image: "/placeholder.svg?height=100&width=100",
    },
  ];

  return (
    <div className="relative min-h-screen bg-slate-950 overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <canvas ref={canvasRef} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/50 to-slate-950/80" />
      </div>

      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 h-20 bg-slate-950/50 backdrop-blur-md z-50 border-b border-slate-800/50">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div
            className={`${spaceGrotesk.className} text-xl font-bold text-white`}
          >
            DairyPro
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="/"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Home
            </a>
            <a href="#" className="text-white border-b-2 border-cyan-500 pb-1">
              About
            </a>
            <a
              href="#"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Features
            </a>
            <a
              href="#"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Pricing
            </a>
            <a
              href="#"
              className="text-slate-300 hover:text-white transition-colors"
            >
              Contact
            </a>
          </nav>
          <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 transition-all">
            Get Started
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-32 pb-20">
        {/* Section 1: Vision + Mission */}
        <section className="container mx-auto px-4 mb-24">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={item} className="mb-6">
              <div className="inline-block px-4 py-1 rounded-full bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 text-cyan-400 text-sm font-medium mb-4">
                Our Mission
              </div>
            </motion.div>

            <motion.h1
              variants={item}
              className={`${spaceGrotesk.className} text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-8`}
            >
              Reimagining Dairy for the{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-blue-400 text-transparent bg-clip-text">
                Digital Era
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12"
            >
              DairyPro was born from a vision to transform traditional dairy
              operations with intelligent technology. We combine deep
              agricultural expertise with cutting-edge software to create a
              platform that not only streamlines operations but fundamentally
              enhances productivity, animal welfare, and profitability.
            </motion.p>

            <motion.div variants={item}>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 15px rgba(34, 211, 238, 0.3)",
                }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center px-6 py-3 rounded-lg bg-slate-800/70 backdrop-blur-sm border border-slate-700/50 text-white font-medium group"
              >
                Learn more about our story
                <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          </motion.div>
        </section>

        {/* Section 2: Features Summary */}
        <section className="container mx-auto px-4 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto text-center mb-16"
          >
            <h2
              className={`${spaceGrotesk.className} text-3xl md:text-4xl font-bold text-white mb-4`}
            >
              Comprehensive Suite of Features
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Our platform delivers a complete set of tools designed
              specifically for modern dairy operations, combining ease of use
              with powerful capabilities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -5,
                  boxShadow: "0 10px 30px -10px rgba(34, 211, 238, 0.2)",
                }}
                className="relative p-6 rounded-2xl bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 group"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 rounded-2xl transition-opacity duration-300 group-hover:opacity-5`}
                />

                <div
                  className={`flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} mb-5 shadow-lg`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                <h3
                  className={`${spaceGrotesk.className} text-xl font-bold text-white mb-2`}
                >
                  {feature.title}
                </h3>

                <p className="text-slate-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 3: Team / Brand Statement */}
        <section className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-6xl mx-auto rounded-3xl bg-gradient-to-b from-slate-900/80 to-slate-800/80 backdrop-blur-md border border-slate-700/30 overflow-hidden"
          >
            <div className="p-8 md:p-12">
              <div className="flex flex-col lg:flex-row items-center gap-12">
                <div className="w-full lg:w-1/2">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                  >
                    <h2
                      className={`${spaceGrotesk.className} text-3xl md:text-4xl font-bold text-white mb-6`}
                    >
                      Built by Agri-Tech Engineers and Dairy Experts
                    </h2>

                    <p className="text-slate-300 text-lg mb-6 leading-relaxed">
                      Our team combines decades of experience in dairy science,
                      agricultural technology, and software engineering. We've
                      worked directly with farms of all sizes to understand the
                      real challenges faced by modern dairy operations.
                    </p>

                    <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                      This deep industry knowledge informs every aspect of our
                      platform, ensuring it delivers practical solutions that
                      make a meaningful difference to your daily operations and
                      long-term success.
                    </p>

                    <div className="flex space-x-4">
                      <motion.a
                        href="#"
                        whileHover={{
                          y: -3,
                          boxShadow:
                            "0 10px 20px -10px rgba(34, 211, 238, 0.5)",
                        }}
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
                      >
                        <Twitter className="w-5 h-5" />
                      </motion.a>
                      <motion.a
                        href="#"
                        whileHover={{
                          y: -3,
                          boxShadow:
                            "0 10px 20px -10px rgba(34, 211, 238, 0.5)",
                        }}
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
                      >
                        <Linkedin className="w-5 h-5" />
                      </motion.a>
                      <motion.a
                        href="#"
                        whileHover={{
                          y: -3,
                          boxShadow:
                            "0 10px 20px -10px rgba(34, 211, 238, 0.5)",
                        }}
                        className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800 text-slate-300 hover:text-cyan-400 transition-colors"
                      >
                        <Github className="w-5 h-5" />
                      </motion.a>
                    </div>
                  </motion.div>
                </div>

                <div className="w-full lg:w-1/2 grid grid-cols-2 gap-6">
                  {teamMembers.map((member, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex flex-col items-center"
                    >
                      <div className="relative mb-4">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 blur-md opacity-50" />
                        <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-cyan-500/50 backdrop-blur-sm">
                          <img
                            src={member.image || "/placeholder.svg"}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                      <h3
                        className={`${spaceGrotesk.className} text-lg font-bold text-white`}
                      >
                        {member.name}
                      </h3>
                      <p className="text-slate-400 text-sm">{member.role}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mt-24"
          >
            <div className="mb-6">
              <div className="inline-block w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
            </div>

            <blockquote className="text-2xl md:text-3xl text-white font-light italic mb-6 leading-relaxed">
              "DairyPro has revolutionized how we manage our operation. The
              insights and efficiency gains have been transformative for our
              business."
            </blockquote>

            <div className="flex items-center justify-center">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4 border border-slate-700">
                <img
                  src="/placeholder.svg?height=48&width=48"
                  alt="Customer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <p className="text-white font-medium">Robert Anderson</p>
                <p className="text-slate-400 text-sm">Meadowvale Dairy, CEO</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-slate-900/90 to-slate-800/90 backdrop-blur-md border border-slate-700/30 overflow-hidden"
          >
            <div className="p-8 md:p-12 text-center">
              <h2
                className={`${spaceGrotesk.className} text-3xl md:text-4xl font-bold text-white mb-6`}
              >
                Ready to Transform Your Dairy Operation?
              </h2>

              <p className="text-slate-300 text-lg max-w-3xl mx-auto mb-8">
                Join hundreds of forward-thinking dairy farms already using
                DairyPro to increase efficiency, improve animal welfare, and
                boost profitability.
              </p>

              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(34, 211, 238, 0.4)",
                }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-lg"
              >
                Schedule a Demo
              </motion.button>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-950/80 backdrop-blur-md border-t border-slate-800/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div
                className={`${spaceGrotesk.className} text-xl font-bold text-white mb-4`}
              >
                DairyPro
              </div>
              <p className="text-slate-400 mb-4">
                Modern dairy management for the digital era.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="text-slate-400 hover:text-cyan-400 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Product</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Case Studies
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Documentation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Team
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-bold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} DairyPro. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
