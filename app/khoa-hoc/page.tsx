import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CoursesTimeline } from "@/components/courses-timeline"

export default function CoursesPage() {

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-white">
      
      {/* RESTORED KEYFRAMES for Dynamic Effects */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes dash {
          to {
            stroke-dashoffset: -1000;
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes shine {
          100% { left: 125%; }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
      `}} />

      <Header />
      <main className="flex-grow pt-20">
        
        {/* 
          HERO SECTION 
          - Theme: STANDARD ORANGE (Vibrant, Brand Color)
        */}
        <section className="bg-gradient-to-br from-orange-500 via-orange-600 to-amber-600 py-20 md:py-28 relative overflow-hidden">
           {/* Background Deco - Spinning Sunburst */}
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white opacity-5 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2 animate-[spin_60s_linear_infinite]" 
                style={{backgroundImage: 'conic-gradient(from 0deg, transparent 0deg, white 20deg, transparent 40deg)'}}/>
           
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-700 rounded-full blur-[100px] opacity-20 pointer-events-none -translate-x-1/3 translate-y-1/3 animate-pulse" />

            {/* Restored Floating Particles */}
           <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full blur-[1px] opacity-60 animate-[float_4s_ease-in-out_infinite]" />
           <div className="absolute top-3/4 left-1/3 w-3 h-3 bg-orange-200 rounded-full blur-[2px] opacity-40 animate-[float_7s_ease-in-out_infinite]" />
           <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-white rounded-full blur-[4px] opacity-30 animate-[float_5s_ease-in-out_infinite]" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <span className="block text-orange-50 font-extrabold tracking-[0.2em] uppercase text-sm md:text-base mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                Lộ trình chuẩn quốc tế
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight drop-shadow-md animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
                HỆ THỐNG ĐÀO TẠO <br className="hidden md:block"/>
                <span className="text-blue-900 bg-white/10 px-6 py-2 rounded-2xl backdrop-blur-md border border-white/20 inline-block mt-2">
                   CHUẨN CAMBRIDGE & IELTS
                </span>
              </h1>
              <div className="w-24 h-1.5 bg-white mx-auto rounded-full mb-6 animate-in fade-in zoom-in duration-700 delay-200 shadow-lg" />
              <p className="text-lg md:text-xl text-orange-50 max-w-2xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                Cam kết kết quả đầu ra theo từng trình độ, xây dựng nền tảng vững chắc cho tương lai toàn cầu.
              </p>
            </div>
          </div>
        </section>

        {/* 
          COURSES TIMELINE SECTION
          - Decoration: Animation Enabled
        */}
        <section className="bg-orange-50/40 py-24 relative overflow-hidden">
           
           {/* 1. Dot Pattern Overlay */}
           <div className="absolute inset-0 z-0 opacity-[0.4]" style={{
              backgroundImage: 'radial-gradient(#fb923c 1px, transparent 1px)',
              backgroundSize: '32px 32px'
           }} />

           {/* 2. Floating Blobs - ANIMATED */}
           <div className="absolute top-1/4 left-10 w-96 h-96 bg-orange-300 rounded-full blur-[100px] opacity-20 animate-[pulse-slow_8s_ease-in-out_infinite]" />
           <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-300 rounded-full blur-[100px] opacity-20 animate-[pulse-slow_10s_ease-in-out_infinite_1s]" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-[120px] opacity-60 pointer-events-none" />

           {/* 3. Connecting Dashed Line (Visible on Desktop) - ANIMATED */}
           <div className="absolute inset-0 z-0 hidden lg:block pointer-events-none">
              <svg className="w-full h-full text-orange-200" preserveAspectRatio="none">
                 <path 
                    d="M 10% 100 Q 25% 100, 25% 250 T 45% 400 T 65% 550 T 85% 700" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="4" 
                    strokeDasharray="12 12"
                    className="opacity-50 animate-[dash_30s_linear_infinite]"
                 />
              </svg>
           </div>  

          <div className="container mx-auto px-4 relative z-10">
             {/* Section Header */}
             <div className="text-center mb-20 relative">
                <div className="inline-block relative">
                   <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600 uppercase tracking-tight mb-4 relative z-10">
                    Lộ trình học tập
                  </h2>
                  <div className="absolute -bottom-2 left-0 w-full h-3 bg-orange-200/50 -skew-x-12 -z-0" />
                </div>
                
                <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">
                  Thiết kế khoa học cho từng độ tuổi, giúp học viên phát triển toàn diện
                </p>
             </div>
             
             {/* Component */}
            <CoursesTimeline />
          </div>
        </section>

        {/* 
          ADDITIONAL INFO / CTA
        */}
        <section className="py-24 bg-white border-t border-orange-100 relative">
          {/* Subtle Grid Background */}
           <div className="absolute inset-0 z-0 opacity-[0.03]" style={{
              backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
              backgroundSize: '40px 40px'
           }} />

          <div className="container mx-auto px-4 relative z-10">
             <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-slate-900 rounded-[3rem] p-10 md:p-16 shadow-2xl relative overflow-hidden group">
                 {/* Deco circles on card */}
                 <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity" />
                 <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity" />

                <div className="max-w-2xl">
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-6 uppercase tracking-wide leading-tight">
                    Sẵn sàng cho hành trình <br/>
                    <span className="text-orange-500">Công dân toàn cầu?</span>
                  </h3>
                  <p className="text-slate-300 text-lg leading-relaxed">
                    Đăng ký tư vấn ngay hôm nay để nhận lộ trình học tập chi tiết và ưu đãi học phí đặc biệt.
                  </p>
                </div>
                
                <div className="flex-shrink-0">
                  <a href="/lien-he" className="inline-flex items-center justify-center px-10 py-5 bg-orange-500 text-white font-bold uppercase tracking-wider rounded-2xl hover:bg-white hover:text-orange-600 transition-all duration-300 shadow-xl hover:shadow-orange-500/50 group/btn transform hover:-translate-y-1">
                    Đăng ký ngay
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
             </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
