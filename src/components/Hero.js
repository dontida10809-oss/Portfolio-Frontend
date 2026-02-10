export default function Hero() {
  return (
    <section className="relative h-[60vh] min-h-[450px] w-full px-4 md:px-8 pt-20">
      <div className="relative h-full w-full rounded-3xl overflow-hidden shadow-2xl shadow-blue-500/10">
        {/* Background Image with Blue Overlay */}
        <img 
          src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200" 
          className="w-full h-full object-cover"
          alt="Tech Background"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E5AA7]/90 via-[#050a15]/80 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-16">
          <span className="text-[#86C5FF] font-bold tracking-[0.2em] text-xs mb-4 uppercase">Frontend Developer Trainee</span>
          <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
            Build with <br/> <span className="text-[#86C5FF]">Precision.</span>
          </h2>
          <div className="flex gap-4">
            <button className="bg-[#86C5FF] text-[#050a15] px-8 py-3 rounded-lg font-bold hover:brightness-110 transition">
              Get Started
            </button>
            <button className="border border-white/30 backdrop-blur-sm px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition">
              Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}