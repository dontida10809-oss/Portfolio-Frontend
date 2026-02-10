export default function ProjectCard({ title, image, projectUrl }) {
  return (
    <a 
      href={projectUrl || "#"} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="group cursor-pointer block"
    >
      <div className="relative aspect-video rounded-[2rem] overflow-hidden bg-white/5 mb-4 border border-white/5 group-hover:border-[#86C5FF]/40 transition-all duration-500 shadow-xl">
        {/* รูปภาพพื้นหลัง */}
        <img 
          src={image} 
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700 opacity-90 group-hover:opacity-100" 
          alt={title} 
        />

        {/* 1. ไล่เฉดสีดำจากล่างขึ้นบน (Gradient Overlay) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

        {/* 2. ข้อความภายในรูปภาพ */}
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
           <h3 className="text-white font-bold text-xl md:text-2xl leading-tight drop-shadow-lg uppercase italic group-hover:text-[#86C5FF] transition-colors">
            {title}
          </h3>
          <p className="text-[#86C5FF] text-[18px] font-bold mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            CLICK TO VISIT WEBSITE 
          </p>
        </div>

        {/* ป้าย PROJECT มุมซ้ายบน (คงไว้ตามดีไซน์เดิม) */}
        <div className="absolute top-4 left-4 bg-[#2E5AA7]/90 text-[18px] text-white px-2 py-1 rounded-md font-bold backdrop-blur-md">
          PROJECT
        </div>
      </div>
      
      {/* ข้อความด้านล่างรูป (กรณีต้องการแสดงซ้ำเพื่อความชัดเจน) */}
      <div className="px-2">
        <p className="text-gray-700 font-black text-2xl tracking-tighter uppercase italic">
          {title}
        </p>
      </div>
    </a>
  );
}