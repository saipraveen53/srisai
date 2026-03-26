"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, User, Eye, EyeOff, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
// Official React Player
import { useRouter } from "next/navigation";
import { DotLottiePlayer } from '@dotlottie/react-player';

export default function AdminLoginSplitLottie() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [inputFocus, setInputFocus] = useState<string | null>(null);

  const router = useRouter();

  // Input fields state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Fake Credential Check Logic
    setTimeout(() => {
      setIsLoading(false);
      if (email === "saipraveen@gmail.com" && password === "Sai@123") {
        alert("Login Successful! Welcome Admin.");
        // Success ayyaka redirect logic ikkada pettukochu
        router.push("/Homepage")
      } else {
        alert("Invalid Credentials. Please try again.");
      }
    }, 2000);
  };

  // Particle network background logic
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const particleCount = Math.min(100, Math.floor(window.innerWidth / 15));
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 2 + 1,
        });
      }
    };

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.beginPath();
      ctx.strokeStyle = "rgba(99, 102, 241, 0.3)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${0.4 + Math.sin(Date.now() * 0.001 + p.x) * 0.2})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });
      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    resize();
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-screen bg-slate-900 flex items-center justify-center p-4 sm:p-6 overflow-hidden font-sans">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ x: ["0%", "100%", "0%"], y: ["0%", "50%", "0%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: ["100%", "0%", "100%"], y: ["50%", "0%", "50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl flex flex-col md:flex-row bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        
        {/* Left Side - Lottie Animation */}
        <div className="hidden md:flex md:w-1/2 p-8 lg:p-12 flex-col items-center justify-center bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <DotLottiePlayer
              src="https://lottie.host/a7ebac02-07ab-4ae6-8922-6f2ee0bc4ca2/tn4MR6o2Uh.lottie"
              autoplay
              loop
            />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-semibold text-white mt-6 text-center"
          >
            Welcome to Admin Portal
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-indigo-200 text-sm mt-2 text-center"
          >
            Secure access to Sri Sai Electronics Management
          </motion.p>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <ShieldCheck size={28} className="text-indigo-400" />
              <h1 className="text-2xl font-bold text-white">Admin Access</h1>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-medium text-indigo-200 mb-1 ml-1">EMAIL</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-300" />
                  <motion.input
                    animate={{
                      scale: inputFocus === "email" ? 1.02 : 1,
                      borderColor: inputFocus === "email" ? "#6366f1" : "rgba(255,255,255,0.2)",
                    }}
                    onFocus={() => setInputFocus("email")}
                    onBlur={() => setInputFocus(null)}
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@srisaielectronics.com"
                    className="w-full bg-white/5 border rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-indigo-200/50 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-indigo-200 mb-1 ml-1">PASSWORD</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-300" />
                  <motion.input
                    animate={{
                      scale: inputFocus === "password" ? 1.02 : 1,
                      borderColor: inputFocus === "password" ? "#6366f1" : "rgba(255,255,255,0.2)",
                    }}
                    onFocus={() => setInputFocus("password")}
                    onBlur={() => setInputFocus(null)}
                    required
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border rounded-xl py-3 pl-11 pr-11 text-sm text-white placeholder:text-indigo-200/50 outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-300"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm mt-2 relative overflow-hidden"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles size={18} />
                  </motion.div>
                ) : (
                  <>Sign In <ArrowRight size={18} /></>
                )}
              </motion.button>
            </form>

            <div className="mt-6 text-center">
              <Link href="/" className="text-xs text-indigo-300 hover:text-white transition-colors">
                Return to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-6 flex items-center gap-2 px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-1.5 h-1.5 rounded-full bg-green-500"
        />
        <span className="text-[9px] font-medium text-indigo-200 uppercase tracking-wider">Secure TLS 1.3</span>
      </motion.div>
    </div>
  );
}