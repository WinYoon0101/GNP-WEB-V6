"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Brain, Users, Sparkles } from "lucide-react"
import { useIntersectionObserver } from "@/hooks/use-intersection-observer"
import { motion } from "framer-motion"

export function GPSPhilosophy() {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver({ threshold: 0.1 })
  const { ref: cardsRef, isIntersecting: cardsVisible } = useIntersectionObserver({ threshold: 0.1 })

  const pillars = [
    {
      icon: Brain,
      title: "Growth Mindset",
      titleVi: "Tư Duy Phát Triển",
      shortDesc: "Nền móng của mỗi thành công",
      description: "Phát triển tư duy tích cực, luôn sẵn sàng học hỏi từ những sai lầm và vượt qua thách thức.",
      highlights: [
        "Không ngại sai – Không sợ thất bại",
        "Luôn sẵn sàng học hỏi – Hoàn thiện bản thân",
        "Biết lắng nghe – Tiếp nhận góp ý tích cực",
        "Hình thành thái độ học tập chủ động – Hợp tác – Bền bỉ",
      ],
      accentColor: "from-emerald-500 to-teal-600",
      borderColor: "border-emerald-200",
      bgColor: "bg-emerald-50",
    },
    {
      icon: Users,
      title: "People",
      titleVi: "Con Người – Trách Nhiệm Xã Hội",
      shortDesc: "Giá trị của một con người không chỉ nằm ở thành công cá nhân",
      description: "Xây dựng những công dân có trách nhiệm, biết sống vì người khác và đóng góp cho cộng đồng.",
      highlights: [
        "Người biết sống vì người khác",
        "Người có tinh thần trách nhiệm với gia đình và xã hội",
        "Người hiểu rõ: muốn thành công bền vững, phải tạo ra giá trị cho cộng đồng trước",
      ],
      accentColor: "from-blue-500 to-indigo-600",
      borderColor: "border-blue-200",
      bgColor: "bg-blue-50",
    },
    {
      icon: Sparkles,
      title: "Skills",
      titleVi: "Kỹ Năng Hội Nhập – Bản Lĩnh Bước Ra Thế Giới",
      shortDesc: "Với trung tâm, tiếng Anh ngày nay không chỉ là một môn học, mà là",
      description: "Phát triển các kỹ năng thực tế giúp học viên thành công trong học tập và cuộc sống toàn cầu.",
      highlights: [
        "Kỹ năng ngôn ngữ",
        "Kỹ năng làm bài kiểm tra – thì cử",
        "Kỹ năng giao tiếp",
        "Kỹ năng thuyết trình",
        "Kỹ năng làm việc nhóm",
        "Kỹ năng quản lý cảm xúc",
        "Nghệ thuật sử dụng ngôn từ",
        "Tư duy phân biệt và xử lý vấn đề",
      ],
      accentColor: "from-orange-500 to-amber-600",
      borderColor: "border-orange-200",
      bgColor: "bg-orange-50",
    },
  ]

  return (
    <section id="gps-philosophy" className="relative bg-gradient-to-b from-slate-50 to-white py-20 md:py-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Background Grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        {/* Floating Orbs */}
        <motion.div
          animate={{ y: ["0%", "-30%", "0%"], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[5%] w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-[100px] opacity-10"
        />
        <motion.div
          animate={{ x: ["0%", "30%", "0%"], scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[40%] right-[10%] w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-[100px] opacity-10"
        />
        <motion.div
          animate={{ y: ["0%", "20%", "0%"], scale: [1, 1.1, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute bottom-[10%] left-[20%] w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-[120px] opacity-10"
        />

        {/* Floating Decorative Shapes */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-[25%] left-[15%] w-16 h-16 border-4 border-emerald-200 rounded-lg opacity-40"
        />
        <motion.div
          animate={{ rotate: -360, y: [0, -20, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[35%] right-[15%] w-20 h-20 border-4 border-blue-200 rounded-full opacity-40"
        />
        <motion.div
          animate={{ rotate: 180, x: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] right-[25%] opacity-40"
          style={{
            width: 0,
            height: 0,
            borderLeft: "20px solid transparent",
            borderRight: "20px solid transparent",
            borderBottom: "34.6px solid #fdba74"
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`mx-auto mb-20 max-w-3xl text-center transition-all duration-700 ${headerVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
        >
          <div className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary uppercase tracking-wider">
            Triết Lý Đào Tạo
          </div>
          <h2 className="mb-4 text-balance text-4xl font-bold md:text-5xl lg:text-6xl">
            Training Philosophy <span className="text-primary">G.P.S</span>
          </h2>
          <p className="text-xl font-semibold text-primary mb-6">Growth Mindset – People – Skills</p>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Trong bối cảnh thế giới không ngừng biến động và hội nhập sâu rộng, tiếng Anh ngày nay không chỉ là một môn
            học, mà là{" "}
            <span className="font-semibold text-foreground">
              chia khóa mở ra trí thức, cơ hội và tương lai của thế hệ trẻ
            </span>
            . Tuy nhiên, trung tâm tin rằng:
          </p>
        </div>

        {/* Three Pillars Grid */}
        <div
          ref={cardsRef}
          className={`grid grid-cols-3 gap-2 sm:gap-4 lg:gap-8 mb-8 sm:mb-16 transition-all duration-700 ${cardsVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
        >
          {pillars.map((pillar, index) => {
            const IconComponent = pillar.icon
            return (
              <div
                key={index}
                className="group relative h-[380px] sm:h-[450px] lg:h-[500px] w-full [perspective:1000px]"
              >
                <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-lg sm:shadow-xl rounded-xl sm:rounded-2xl">

                  {/* Front Face */}
                  <div className={`absolute inset-0 h-full w-full rounded-xl sm:rounded-2xl border-2 ${pillar.borderColor} ${pillar.bgColor} [backface-visibility:hidden] overflow-hidden flex flex-col items-center justify-center p-3 sm:p-6 lg:p-8 text-center`}>
                    {/* Background Accent */}
                    <div className={`absolute -right-16 -top-16 h-32 w-32 rounded-full bg-gradient-to-br ${pillar.accentColor} opacity-10`} />

                    <div
                      className={`mb-3 sm:mb-6 lg:mb-8 inline-flex h-10 w-10 sm:h-16 sm:w-16 lg:h-20 lg:w-20 items-center justify-center rounded-full bg-gradient-to-br ${pillar.accentColor} shadow-md sm:shadow-lg flex-shrink-0 animate-bounce`}
                      style={{ animationDuration: '3s' }}
                    >
                      <IconComponent className="h-5 w-5 sm:h-8 sm:w-8 lg:h-10 lg:w-10 text-white" />
                    </div>
                    <h3 className="mb-2 sm:mb-3 lg:mb-4 text-[clamp(14px,3vw,30px)] font-bold text-foreground drop-shadow-sm leading-tight">{pillar.title}</h3>
                    <p className="mb-2 sm:mb-4 lg:mb-6 text-[clamp(11px,2.5vw,18px)] font-bold text-primary leading-tight">{pillar.titleVi}</p>
                    <p className="text-[clamp(10px,2vw,16px)] italic text-muted-foreground px-1 sm:px-4 leading-snug line-clamp-4 md:line-clamp-none">
                      "{pillar.shortDesc}"
                    </p>

                    {/* Hint to flip */}
                    <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 opacity-50 flex flex-col items-center animate-pulse w-full px-2">
                      <span className="text-[9px] sm:text-xs text-muted-foreground uppercase tracking-widest mb-1 bg-white/50 px-2 rounded-full backdrop-blur-sm">Xoay thẻ</span>
                      <div className="w-5 h-1 rounded-full bg-primary/30" />
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className={`absolute inset-0 h-full w-full rounded-xl sm:rounded-2xl border-2 ${pillar.borderColor} bg-white [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-hidden flex flex-col p-3 sm:p-6 lg:p-8`}>
                    {/* Background Accent */}
                    <div className={`absolute -left-16 -bottom-16 h-32 w-32 rounded-full bg-gradient-to-tr ${pillar.accentColor} opacity-10`} />

                    <div className="relative z-10 flex-col h-full flex">
                      <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-6 border-b pb-2 sm:pb-6 border-gray-100">
                        <IconComponent className={`h-4 w-4 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-primary flex-shrink-0`} />
                        <h3 className="text-[clamp(12px,3vw,20px)] font-bold text-foreground leading-tight">{pillar.title}</h3>
                      </div>

                      <p className="mb-3 sm:mb-6 text-[clamp(10px,2vw,16px)] leading-relaxed text-foreground font-medium line-clamp-3 md:line-clamp-none">
                        {pillar.description}
                      </p>

                      <div className="space-y-1 sm:space-y-3 lg:space-y-4 flex-grow overflow-y-auto pr-1 sm:pr-2 custom-scrollbar">
                        <p className="font-bold text-[9px] sm:text-[10px] lg:text-sm uppercase tracking-wide text-primary mb-1">
                          Học viên đươc rèn luyện:
                        </p>
                        <ul className="space-y-1 sm:space-y-2 lg:space-y-3">
                          {pillar.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start gap-1.5 sm:gap-3">
                              <span
                                className={`mt-1 h-1 w-1 sm:h-2 sm:w-2 lg:h-2.5 lg:w-2.5 rounded-full bg-gradient-to-r ${pillar.accentColor} flex-shrink-0 shadow-sm`}
                              />
                              <span className="text-[clamp(10px,2vw,16px)] text-gray-700 leading-tight md:leading-snug">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )
          })}
        </div>

        {/* Summary */}
        <Card className="border-2 border-primary/20 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 shadow-xl">
          <CardContent className="p-3 sm:p-6 md:p-8 lg:p-12">
            <div className="flex flex-row gap-3 sm:gap-6 md:gap-8 items-start">
              <div className="flex-1 min-w-0">
                <h3 className="mb-2 sm:mb-3 md:mb-4 text-sm sm:text-base md:text-xl lg:text-2xl font-bold text-foreground leading-tight">Hệ Phương Pháp Đào Tạo G.P.S</h3>
                <p className="mb-2 sm:mb-3 md:mb-4 text-xs sm:text-sm md:text-base leading-relaxed text-muted-foreground">
                  Triết lý G.P.S được hiện thực hóa thông qua hệ thống phương pháp đào tạo hiện đại:
                </p>
                <ul className="space-y-1.5 sm:space-y-2 md:space-y-3 text-xs sm:text-sm md:text-base">
                  <li className="flex items-start gap-1 sm:gap-2 md:gap-3">
                    <span className="font-semibold text-primary mt-0.5">•</span>
                    <span>
                      <strong>Natural Approach</strong> – Tiếp cận tự nhiên
                    </span>
                  </li>
                  <li className="flex items-start gap-1 sm:gap-2 md:gap-3">
                    <span className="font-semibold text-primary mt-0.5">•</span>
                    <span>
                      <strong>CLT</strong> – Giao tiếp làm trung tâm
                    </span>
                  </li>
                  <li className="flex items-start gap-1 sm:gap-2 md:gap-3">
                    <span className="font-semibold text-primary mt-0.5">•</span>
                    <span>
                      <strong>TBL</strong> – Học qua nhiệm vụ
                    </span>
                  </li>
                  <li className="flex items-start gap-1 sm:gap-2 md:gap-3">
                    <span className="font-semibold text-primary mt-0.5">•</span>
                    <span>
                      <strong>PBL</strong> – Học qua dự án
                    </span>
                  </li>
                  <li className="flex items-start gap-1 sm:gap-2 md:gap-3">
                    <span className="font-semibold text-primary mt-0.5">•</span>
                    <span>
                      <strong>Ngữ pháp ứng dụng</strong> – Học để dùng
                    </span>
                  </li>
                </ul>
              </div>
              <div className="flex-1 min-w-0">
                <div className="rounded-lg bg-white p-3 sm:p-4 md:p-6 border border-primary/10">
                  <p className="font-bold text-primary mb-1.5 sm:mb-2 text-xs sm:text-sm md:text-base lg:text-lg leading-tight">Vai Trò Của Đội Ngũ Giáo Viên</p>
                  <p className="text-xs sm:text-sm md:text-base text-foreground leading-relaxed">
                    Giáo viên không chỉ là người truyền đạt kiến thức, mà còn là:
                  </p>
                  <div className="mt-2 sm:mt-2 md:mt-3 flex flex-row flex-wrap gap-1.5 sm:gap-2 md:gap-3 text-[9px] sm:text-xs md:text-sm">
                    <span className="inline-flex items-center gap-1 bg-primary/10 px-2 py-1 sm:px-2.5 sm:py-1.5 md:px-3 md:py-1.5 rounded-full whitespace-nowrap">
                      ✓ <strong>Truyền cảm hứng</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 bg-primary/10 px-2 py-1 sm:px-2.5 sm:py-1.5 md:px-3 md:py-1.5 rounded-full whitespace-nowrap">
                      ✓ <strong>Đồng hành</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 bg-primary/10 px-2 py-1 sm:px-2.5 sm:py-1.5 md:px-3 md:py-1.5 rounded-full whitespace-nowrap">
                      ✓ <strong>Định hướng</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
