export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-3 flex items-center justify-between bg-[#050a15]/80 backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-8">
        <h1 className="text-4xl font-black tracking-tighter text-[#86C5FF]">
          FRONT<span className="text-white">ME.</span>
        </h1>
      </div>

      <div className="flex-1 max-w-md mx-8 hidden md:block">
        
      </div>

      <div className="flex items-center gap-4 font-medium text-4xl">
        <a href="#projects" className="hover:text-[#86C5FF] transition">DOLTHIDA</a>
        <div className="h-15 w-15 rounded-full border-2 border-[#86C5FF] overflow-hidden">
          <img src="images/Profile.jpg" 
          alt="Profile" />
        </div>
      </div>
    </nav>
  );
}