"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Trophy, Medal, Star, Crown, Sparkles, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useIsMobile } from "@/hooks/use-mobile"

const achievements = [
  {
    name: "Nguyễn Minh Anh",
    achievement: "IELTS 8.5",
    school: "Đại học Ngoại Thương",
    image: "/vinh_danh.jpg",
  },
  {
    name: "Trần Hoàng Long",
    achievement: "TOEIC 990/990",
    school: "Đại học Kinh Tế TP.HCM",
    image: "/vinh_danh.jpg",
  },
  {
    name: "Lê Thị Hương",
    achievement: "Cambridge C2",
    school: "Đại học KHXH & NV",
    image: "/vinh_danh.jpg",
  },
  {
    name: "Phạm Quốc Bảo",
    achievement: "IELTS 8.0",
    school: "Đại học Kinh Tế Kỹ Thuật",
    image: "/vinh_danh.jpg",
  },
  {
    name: "Nguyễn Thị Linh",
    achievement: "TOEIC 950",
    school: "Trường Đại học FPT",
    image: "/vinh_danh.jpg",
  },
]

export function StudentAchievementsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % achievements.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % achievements.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + achievements.length) % achievements.length)
    setIsAutoPlaying(false)
  }

  const getVisibleMembers = () => {
    const members = []
    const count = 3 // Always show 3 cards
    for (let i = 0; i < count; i++) {
      members.push(achievements[(currentIndex + i) % achievements.length])
    }
    return members
  }

  const cardWidth = "w-[calc(33.333%-0.75rem)]" // Equal width for 3 cards

  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-gradient-to-b from-blue-50 to-indigo-50">
      {/* Playful & Energetic Children's Toy Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Confetti / Dots Grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #3b82f6 1.5px, transparent 0)',
            backgroundSize: '32px 32px'
          }
          }
        />

        {/* Floating Congratulatory Elements */}

        {/* Top Left: Trophy */}
        <motion.div
          animate={{ y: ["0%", "-15%", "0%"], rotate: [-5, 5, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[5%] md:left-[10%] opacity-20 text-yellow-500"
        >
          <Trophy className="w-20 h-20 md:w-36 md:h-36 drop-shadow-xl" />
        </motion.div>

        {/* Top Right: Star */}
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute top-[15%] right-[5%] md:right-[15%] opacity-30 text-amber-400"
        >
          <Star strokeWidth={1} className="w-24 h-24 md:w-40 md:h-40 fill-amber-300 drop-shadow-xl" />
        </motion.div>

        {/* Bottom Left: Medal */}
        <motion.div
          animate={{ y: ["0%", "20%", "0%"], x: ["0%", "-10%", "0%"], rotate: [-10, 0, -10] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[20%] left-[2%] md:left-[12%] opacity-25 text-red-500"
        >
          <Medal className="w-24 h-24 md:w-40 md:h-40 drop-shadow-lg" />
        </motion.div>

        {/* Bottom Right: Crown */}
        <motion.div
          animate={{ y: ["0%", "-10%", "0%"], rotate: [10, -10, 10] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[10%] right-[10%] opacity-25 text-pink-500"
        >
          <Crown className="w-20 h-20 md:w-32 md:h-32 drop-shadow-lg" />
        </motion.div>

        {/* Top Center: Sparkles */}
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[5%] left-[50%] -translate-x-1/2 text-orange-400 opacity-20 hidden md:block"
        >
          <Sparkles className="w-24 h-24" />
        </motion.div>

        {/* Far Right Center: Award */}
        <motion.div
          animate={{ x: [0, 20, 0], y: [-10, 10, -10] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute top-[45%] right-[2%] opacity-15 text-indigo-400 hidden xl:block"
        >
          <Award className="w-32 h-32" />
        </motion.div>

        {/* Scattered small stars/sparks for confetti effect */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.5, 1],
              opacity: [0.2, 0.6, 0.2],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
            className={`absolute w-3 h-3 md:w-5 md:h-5 ${['bg-yellow-400', 'bg-red-400', 'bg-blue-400', 'bg-pink-400', 'bg-green-400'][i % 5]}`}
            style={{
              top: `${15 + Math.random() * 70}%`,
              left: `${10 + Math.random() * 80}%`,
              clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
            }}
          />
        ))}

        {/* Large soft color blobs for energetic vibe */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob" />
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob animation-delay-4000" />
      </div >

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in relative">
          <div className="inline-block mb-4">
            <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 font-bold text-sm tracking-wide shadow-sm border border-blue-200 uppercase">
              ⭐ Siêu Sao GNP ⭐
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight drop-shadow-sm">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              VINH DANH HỌC VIÊN
            </span>
          </h2>
          <p className="text-gray-600 font-medium text-base md:text-lg max-w-3xl mx-auto">
            Những thành tựu xuất sắc và đáng tự hào của các thiên thần nhỏ tại GNP English Academy! 🎉
          </p>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <Button
            variant="outline"
            size="icon"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur hover:bg-white shadow-lg -ml-3 md:-ml-6 h-10 w-10 md:h-12 md:w-12"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
          </Button>

          <div className="overflow-hidden px-4 md:px-8">
            <div className="flex gap-3 md:gap-6 justify-center transition-transform duration-500 ease-in-out">
              {getVisibleMembers().map((student, index) => (
                <div
                  key={`${student.name}-${index}`}
                  className={`flex-shrink-0 ${cardWidth} transition-all duration-500`}
                >
                  <div className="bg-transparent rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                    <div className="relative w-full aspect-[3/4] bg-transparent rounded-xl flex items-center justify-center overflow-hidden">
                      <img
                        src={student.image || "/placeholder.svg"}
                        alt={student.name}
                        className="max-w-full max-h-full object-contain rounded-2xl shadow-sm"
                        loading="lazy"
                      />
                    </div>

                    {/* Fixed Height Container for Text to Ensure Alignment */}
                    <div className="pt-4 text-center bg-transparent mt-auto flex flex-col justify-end min-h-[60px]">
                      <h4 className="font-bold text-[clamp(14px,1.5vw,20px)] text-gray-800 mb-1 leading-snug flex items-end justify-center min-h-[40px]">{student.name}</h4>
                      <p className="text-[clamp(12px,1.2vw,18px)] font-semibold text-blue-600 mb-1">{student.achievement}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 backdrop-blur hover:bg-white shadow-lg -mr-3 md:-mr-6 h-10 w-10 md:h-12 md:w-12"
            onClick={nextSlide}
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
          </Button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {achievements.map((_, index) => (
            <button
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "w-8 bg-blue-600" : "w-2 bg-gray-300"
                }`}
              onClick={() => {
                setCurrentIndex(index)
                setIsAutoPlaying(false)
              }}
            />
          ))}
        </div>
      </div>
    </section >
  )
}
