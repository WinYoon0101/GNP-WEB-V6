"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ChevronLeft, ChevronRight, BookOpen, Pencil, GraduationCap, Lightbulb, Microscope } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useIsMobile } from "@/hooks/use-mobile"

const teamMembers = [
  {
    name: "ThS. Phạm Vũ Phi Hồ",
    position: "Cố Vấn Chuyên Môn Học Thuật",
    image: "/non_ava.jpg",
  },
  {
    name: "ThS. Phùng Nguyễn Hạnh Nguyên",
    position: "Chủ tịch Hội đồng quản trị",
    image: "/non_ava.jpg",
  },
  {
    name: "ThS. Phan Ngọc Hòa",
    position: "Quyền Tổng Giám đốc",
    image: "/phan_ngoc_hoa.jpg",
  },
  {
    name: "Cô Vũ Thùy Hoài Diệp",
    position: "Giám đốc Điều hành",
    image: "/non_ava.jpg",
  },
  {
    name: "ThS. Nguyễn Thị Thúy",
    position: "Trưởng Phòng Hành Chính Nhân Sự",
    image: "/non_ava.jpg",
  },
]

export function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const isMobile = useIsMobile()

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % teamMembers.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % teamMembers.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length)
    setIsAutoPlaying(false)
  }

  const getVisibleMembers = () => {
    const members = []
    const count = 3 // Always show 3 cards
    for (let i = 0; i < count; i++) {
      members.push(teamMembers[(currentIndex + i) % teamMembers.length])
    }
    return members
  }

  const cardWidth = "w-[calc(33.333%-0.75rem)]" // Equal width for 3 cards

  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-white">
      {/* Background with Floating Educational Tools */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Background Layer */}
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/30 to-orange-50/20" />

        {/* Top Left Tool: Book */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[5%] md:left-[10%] opacity-20 text-orange-400"
        >
          <BookOpen className="w-16 h-16 md:w-32 md:h-32" />
        </motion.div>

        {/* Top Right Tool: Pencil */}
        <motion.div
          animate={{ x: [0, 20, 0], rotate: [45, 55, 45] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[15%] right-[5%] md:right-[15%] opacity-20 text-indigo-400"
        >
          <Pencil className="w-20 h-20 md:w-40 md:h-40" />
        </motion.div>

        {/* Bottom Left Tool: Microscope */}
        <motion.div
          animate={{ y: [0, 30, 0], rotate: [-10, -5, -10] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[20%] left-[2%] md:left-[15%] opacity-15 text-emerald-400"
        >
          <Microscope className="w-24 h-24 md:w-48 md:h-48" />
        </motion.div>

        {/* Bottom Right Tool: Graduation Cap */}
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, -10, 0], rotate: [10, 20, 10] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-[10%] right-[5%] md:right-[10%] opacity-20 text-amber-400"
        >
          <GraduationCap className="w-20 h-20 md:w-40 md:h-40" />
        </motion.div>

        {/* Center Accent Tool: Lamp */}
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute top-[40%] left-[50%] -translate-x-1/2 opacity-10 text-yellow-500 hidden md:block"
        >
          <Lightbulb className="w-32 h-32" />
        </motion.div>

        {/* Soft glowing spheres to blend everything */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[20%] w-64 h-64 rounded-full bg-orange-300 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[20%] right-[20%] w-80 h-80 rounded-full bg-indigo-300 blur-[120px]"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16 animate-fade-in relative">
          <div className="inline-block mb-4">
            <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 font-semibold text-sm tracking-wide mb-4 shadow-sm border border-orange-200">
              GNP Education
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight text-gray-900">
            <span className="text-indigo-700 drop-shadow-sm">ĐỘI NGŨ GIÁO VIÊN</span>
          </h2>
          <h3 className="text-xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-500 mb-6 drop-shadow-sm">
            CỦA HỆ THỐNG GIÁO DỤC GNP
          </h3>
          <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Trái tim của Hệ thống giáo dục GNP là đội ngũ giáo viên chuyên môn cao, giàu kinh nghiệm, tận tâm và nhiệt
            huyết.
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
              {getVisibleMembers().map((member, index) => (
                <div
                  key={`${member.name}-${index}`}
                  className={`flex-shrink-0 ${cardWidth} transition-all duration-500`}
                >
                  <div className="bg-transparent rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl h-full">
                    <div className="relative aspect-[3/4] bg-transparent rounded-xl flex items-center justify-center">
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="max-w-full max-h-full object-contain rounded-2xl shadow-sm"
                        loading="lazy"
                      />
                    </div>
                    <div className="pt-3 md:pt-4 text-center bg-transparent flex flex-col justify-between min-h-[90px] md:min-h-[100px]">
                      <h4 className="font-bold text-[clamp(13px,1.5vw,20px)] text-gray-800 mb-1 leading-snug">{member.name}</h4>
                      <p className="text-[clamp(11px,1.2vw,16px)] text-gray-600 leading-snug">{member.position}</p>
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
          {teamMembers.map((_, index) => (
            <button
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex ? "w-8 bg-orange-500" : "w-2 bg-gray-300"
                }`}
              onClick={() => {
                setCurrentIndex(index)
                setIsAutoPlaying(false)
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
