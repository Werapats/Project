"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react"; // ต้องลง lucide-react แล้วนะครับ

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Why KMUTT", path: "/why" },
  { name: "Portfolio", path: "/portfolio" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false); // เช็คว่าเปิดเมนูอยู่ไหม

  return (
    <>
      <header className="sticky top-0 z-50 w-full h-16 border-b border-white/10 bg-[#050505]/80 backdrop-blur-md flex items-center justify-between px-6 lg:px-12">
        
        {/* Logo / Brand */}
        <Link 
            href="/" 
            className="text-xl font-bold tracking-tighter text-white hover:text-orange-500 transition-colors z-50 relative"
            onClick={() => setIsOpen(false)} // กด Logo ให้ปิดเมนูด้วย
        >
          WERAPAT<span className="text-orange-500">.</span>DEV
        </Link>

        {/* --- Desktop Menu (จอใหญ่) --- */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link key={item.path} href={item.path} className="relative py-1 group">
                <span className={`text-sm font-medium tracking-wide transition-colors ${isActive ? "text-white" : "text-stone-400 group-hover:text-white"}`}>
                  {item.name}
                </span>
                <span className={`absolute bottom-0 left-0 h-[2px] bg-orange-500 transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}></span>
              </Link>
            );
          })}
        </nav>

        {/* --- Mobile Menu Button (ปุ่ม 3 ขีด) --- */}
        <button 
            className="md:hidden text-white p-2 z-50 relative rounded-full border border-white/10 bg-black/30 backdrop-blur-md shadow-lg shadow-black/40 active:scale-95 transition-transform"
            onClick={() => setIsOpen(!isOpen)}
        >
          <motion.div
            initial={false}
            animate={isOpen ? { rotate: 90, scale: 1.05 } : { rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.div>
        </button>

      </header>

      {/* --- Mobile Menu Overlay (ส่วนที่เด้งออกมา) --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            className="fixed inset-0 z-40 bg-gradient-to-b from-black/80 via-black/95 to-black/100 backdrop-blur-2xl pt-24 px-6 md:hidden"
          >
          <nav className="flex flex-col gap-4">
              {navItems.map((item, idx) => {
                 const isActive = pathname === item.path;
                 return (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ delay: 0.12 + idx * 0.08, duration: 0.35, ease: "easeOut" }}
                    >
                      <Link 
                        href={item.path} 
                        onClick={() => setIsOpen(false)} // กดแล้วปิดเมนู
                        className={`text-2xl font-semibold tracking-wide px-5 py-3 rounded-2xl flex items-center justify-between border transition-all duration-300 ${
                          isActive
                            ? "bg-orange-500/10 border-orange-500/40 text-orange-200 shadow-[0_0_30px_rgba(249,115,22,0.35)]"
                            : "text-stone-300 border-white/5 bg-white/0 hover:bg-white/5 hover:border-white/20 hover:text-white"
                        }`}
                      >
                        <span>{item.name}</span>
                        <span
                          className={`w-2 h-2 rounded-full transition-colors ${
                            isActive ? "bg-orange-400" : "bg-white/10 group-hover:bg-orange-300"
                          }`}
                        />
                      </Link>
                    </motion.div>
                 )
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}