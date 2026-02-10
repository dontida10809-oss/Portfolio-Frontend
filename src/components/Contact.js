export default function Contact() {
  return (
    <section id="contact" className="px-4 md:px-8 py-20 bg-[#050a15] border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        
        {/* Left Side: Text */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-[#86C5FF] font-bold tracking-widest text-sm uppercase mb-4">
            Connect with me
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Let's create something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#86C5FF] to-[#2E5AA7]">
              Extraordinary.
            </span>
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-md">
            I am currently looking for a Frontend Internship. If you like my work, let's have a chat!
          </p>
          
          {/* Social Links */}
          <div className="flex gap-6 justify-center md:justify-start">
            <a href="#" className="text-2xl hover:text-[#86C5FF] transition-colors">GitHub</a>
            <a href="#" className="text-2xl hover:text-[#86C5FF] transition-colors">LinkedIn</a>
            <a href="mailto:your@email.com" className="text-2xl hover:text-[#86C5FF] transition-colors">Email</a>
          </div>
        </div>

        {/* Right Side: Simple Contact Form (Glassmorphism) */}
        <div className="flex-1 w-full max-w-md">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl">
            <form className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">Your Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#0a0f1d] border border-white/5 rounded-xl py-3 px-4 focus:ring-2 focus:ring-[#86C5FF] outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-[#0a0f1d] border border-white/5 rounded-xl py-3 px-4 focus:ring-2 focus:ring-[#86C5FF] outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">Message</label>
                <textarea 
                  rows="4"
                  className="w-full bg-[#0a0f1d] border border-white/5 rounded-xl py-3 px-4 focus:ring-2 focus:ring-[#86C5FF] outline-none transition-all resize-none"
                  placeholder="Hi! I'm interested in your work..."
                />
              </div>
              <button className="w-full bg-[#86C5FF] text-[#050a15] font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-blue-500/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-20 text-center text-gray-600 text-sm">
        <p>© 2024 Your Portfolio. Inspired by Streaming UI Designs.</p>
      </div>
    </section>
  );
}