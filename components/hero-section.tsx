"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3 } from "lucide-react";
import { Space_Grotesk as SpaceGrotesk } from "next/font/google";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

const spaceGrotesk = SpaceGrotesk({ subsets: ["latin"] });

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasDimensions();
    window.addEventListener("resize", setCanvasDimensions);

    const particlesArray: Particle[] = [];
    const numberOfParticles = 100;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      opacity: number;
      hue: number;
      hueDelta: number;

      constructor() {
        this.x = canvas ? Math.random() * canvas.width : 0;
        this.y = Math.random() * (canvas?.height || 0);
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.hue = Math.random() * 60 + 180;
        this.hueDelta = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.color = `hsla(${this.hue}, 100%, 70%, ${this.opacity})`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.hue += this.hueDelta;

        if (this.hue > 280) this.hueDelta = -Math.abs(this.hueDelta);
        if (this.hue < 180) this.hueDelta = Math.abs(this.hueDelta);

        this.color = `hsla(${this.hue}, 100%, 70%, ${this.opacity})`;

        if (canvas && this.x > canvas.width) this.x = 0;
        if (this.x < 0 && canvas) this.x = canvas.width;
        if (canvas && this.y > canvas.height) this.y = 0;
        if (this.y < 0 && canvas) this.y = canvas.height;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    const init = () => {
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };

    const connectParticles = () => {
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            const opacity = 0.15 - distance / 1000;
            ctx.beginPath();
            ctx.strokeStyle = `hsla(${particlesArray[a].hue}, 100%, 70%, ${opacity})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const gradient = ctx.createLinearGradient(
        0,
        0,
        canvas.width,
        canvas.height
      );
      gradient.addColorStop(0, "rgba(2, 6, 23, 0.9)");
      gradient.addColorStop(0.5, "rgba(15, 23, 42, 0.9)");
      gradient.addColorStop(1, "rgba(30, 41, 59, 0.9)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }
      connectParticles();
      requestAnimationFrame(animate);
    };

    init();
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

  return (
    <div className="relative w-full h-screen min-h-[600px] overflow-hidden bg-slate-950">
      {/* Background Canvas */}
      <div className="absolute inset-0 z-0">
        <canvas ref={canvasRef} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/90" />
      </div>

      {/* Decorative Blobs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute top-1/4 -left-20 w-80 h-80 bg-cyan-500/30 rounded-full blur-[100px]"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 2, delay: 0.8 }}
        className="absolute bottom-1/4 -right-20 w-80 h-80 bg-violet-500/30 rounded-full blur-[100px]"
      />

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <motion.div variants={item} className="flex justify-center mb-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 shadow-lg shadow-cyan-500/20">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
          </motion.div>

          <motion.h1
            variants={item}
            className={`${spaceGrotesk.className} text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight`}
          >
            Command Your Dairy{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 text-transparent bg-clip-text">
              Like Never Before
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-slate-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
          >
            A modern, intelligent platform to manage milk production, livestock
            health, inventory, and analytics — all in one beautifully crafted
            system.
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
          >
            <motion.a href="/dashboard" className="hidden sm:block">
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 15px rgba(34, 211, 238, 0.5)",
                }}
                whileTap={{ scale: 0.98 }}
                className="relative px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-lg group overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Launch Dashboard
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 blur-xl group-hover:opacity-70 transition-opacity duration-300" />
              </motion.button>
            </motion.a>

            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 15px rgba(167, 139, 250, 0.3)",
              }}
              whileTap={{ scale: 0.98 }}
              className="relative px-8 py-4 rounded-xl bg-slate-800/50 backdrop-blur-sm border border-slate-700 text-white font-medium text-lg group overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center">
                Try It Now
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-violet-800/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Top Navbar Glass Layer */}
      <div className="absolute inset-x-0 top-0 h-20 bg-slate-900/50 backdrop-blur-md z-20 border-b border-slate-800/50">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <div
            className={`${spaceGrotesk.className} text-xl font-bold text-white`}
          >
            DairyPro
          </div>
          <div className="flex items-center space-x-6">
            <button className="text-slate-300 hover:text-white transition-colors">
              Features
            </button>
            <button className="text-slate-300 hover:text-white transition-colors">
              Pricing
            </button>
            <motion.a
              href="/about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className="text-slate-300 hover:text-white transition-colors">
                About
              </button>
            </motion.a>
            <div className="px-4 py-2 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-colors">
              <SignedOut>
                <SignInButton />
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
