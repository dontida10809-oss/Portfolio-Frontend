import Navbar from '@/components/Navbar';
import ProjectCard from '@/components/ProjectCard'; // มั่นใจว่า import component ที่เราแก้ไปมาใช้

export default function Home() {
  const projects = [
    {
      title: "CHINA-WEB-Learning",
      image: "images/02.jpg",
      projectUrl: "https://china-web.vercel.app/" // ใส่ลิงก์จริงของคุณที่นี่
    },
    {
      title: "PORTFOLIO VERSION MOBILE-LEARNING",
      image: "images/04.jpg",
      projectUrl: "https://comsci-rmutp.com/2568gp22/Portfolio/index.html#home"
    },
    {
      title: "CRAFT BOOK - Project",
      image: "images/03.jpg",
      projectUrl: "https://comsci-rmutp.com/2568gp22/craftebook/login.php"
    },
    {
      title: "TODOS - Project",
      image: "images/05.jpg",
      projectUrl: "https://front-end-todos.vercel.app/"
    },
    {
      title: "ระบบ AI แนะนำการแต่งกายตามโอกาสและสีมงคล 2569",
      image: "images/06.jpg",
      projectUrl: "https://web-ai-cloth-pkmzt5awtupkqnhcbp8eys.streamlit.app/"
    },
    {
      title: "ระบบจัดการคลังสินค้าโรงสีข้าว localStorage",
      image: "images/07.jpg",
      projectUrl: "https://rice-mill-manage.vercel.app/"
    }

  ];

  return (
    <div className="min-h-screen bg-white text-black"> {/* เปลี่ยนพื้นหลังเป็นขาว ตัวอักษรดำ */}
      <Navbar />
      
      <main className="pt-14 px-4 md:px-6">
        {/* --- HERO SECTION --- */}
        <section className="relative w-full aspect-[21/9] md:aspect-[25/8] mt-4 rounded-[2.5rem] overflow-hidden group shadow-2xl">
          <img 
            src="images/01.jpg" 
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          {/* ปรับ Gradient ให้เข้มขึ้นเพื่อให้อ่านชื่อคุณ "ฝ้าย" ได้ชัดเจนบนรูป */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-12 text-white">
            <h1 className="text-4xl md:text-7xl font-black max-w-4xl leading-[0.9] tracking-tighter uppercase italic">
              My gateway to <br/> unlimited <span className="text-[#86C5FF]">creativity</span>
            </h1>
            <p className="mt-6 text-gray-200 max-w-2xl text-lg hidden md:block leading-relaxed">
              สวัสดีค่ะ <span className="text-[#86C5FF] font-bold">นางสาวดลธิดา กล้าแข็ง (ฝ้าย)</span> นักศึกษาชั้นปีที่ 3 คณะวิทยาศาสตร์และเทคโนโลยี สาขาวิทยาการคอมพิวเตอร์ หวังเป็นอย่างยิ่งว่าจะได้ฝึกงานร่วมกับบริษัทที่มีความมุ่งมั่นในการสร้างสรรค์ผลงานที่มีคุณภาพและนวัตกรรมค่ะ
            </p>
          </div>
        </section>

        {/* --- SKILL CHIPS (จัดกึ่งกลางและปรับให้เข้ากับพื้นหลังขาว) --- */}
        <div className="py-18 flex flex-wrap gap-4 justify-center">
          {['SKILL', 'HTML5', 'CSS', 'C#', 'Tailwind', 'Next.js', 'React', 'JavaScript', 'Github'].map((item, idx) => (
            <button 
              key={item} 
              className={`px-6 py-2.5 text-2xl rounded-2xl font-bold transition-all shadow-sm active:scale-95
                ${idx === 0 
                  ? 'bg-[#2E5AA7] text-white' 
                  : 'bg-gray-100 hover:bg-[#86C5FF] hover:text-white text-gray-700 border border-gray-200'}
              `}
            >
              {item}
            </button>
          ))}
        </div>

        {/* --- PROJECT GRID --- */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 pb-20">
          {projects.map((p, i) => (
            <ProjectCard 
              key={i}
              title={p.title}
              image={p.image}
              projectUrl={p.projectUrl}
            />
          ))}
        </section>


        {/* --- CONTACT FOOTER --- */}
      <footer id="contact" className="py-18 border-t border-gray-100 flex flex-col items-center text-center bg-white">
  <h2 className="text-5xl md:text-3xl font-black text-[#2E5AA7] mb-6 tracking-tighter uppercase italic">
    WANT TO HIRE ME?
  </h2>
  <p className="text-gray-500 mb-10 max-w-lg text-xl font-medium">
    ดิฉันพร้อมที่จะเรียนรู้และสร้างสรรค์ผลงานร่วมกับทีมเสมอค่ะ
  </p>

  {/* กลุ่มปุ่มติดต่อ (Main Contact & Socials) */}
  <div className="flex flex-col items-center gap-8">
    
    {/* ปุ่ม Email (ปุ่มหลัก) */}
   

    {/* ลิงก์ Social Media (GitHub & IG) */}
    <div className="flex gap-6 items-center mt-4">
      {/* GitHub */}
      <a 
        href="https://github.com/dontida10809-oss" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-[#2E5AA7] font-bold text-lg hover:text-[#86C5FF] transition-colors group"
      >
        <span className="bg-gray-100 p-3 rounded-full group-hover:bg-blue-50 transition-colors">
          {/* คุณสามารถใช้ Icon จาก React Icons หรือรูปภาพเล็กๆ ได้ */}
          <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub" className="w-6 h-6" />
        </span>
        GitHub
      </a>

      {/* Instagram */}
      <a 
        href="https://www.instagram.com/jifaifyy/" 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-[#2E5AA7] font-bold text-lg hover:text-[#86C5FF] transition-colors group"
      >
        <span className="bg-gray-100 p-3 rounded-full group-hover:bg-blue-50 transition-colors">
          <img src="https://cdn-icons-png.flaticon.com/512/174/174855.png" alt="IG" className="w-6 h-6" />
        </span>
        Instagram
      </a>
    </div>

    {/* แสดง Email แบบข้อความเผื่อคนอยาก Copy */}
    <p className="text-gray-400 font-medium mt-4 select-all">
      dontida10809@gmail.com
    </p>
  </div>
</footer>
      </main>
    </div>
  );
}