"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Clock, Zap } from "lucide-react"
import Image from "next/image"

export function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    days: 7,
    hours: 3,
    minutes: 21,
    seconds: 59,
  })

  const currentDate = new Date()
  const currentMonth = currentDate.getMonth() + 1
  const currentYear = currentDate.getFullYear()

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev

        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        } else if (days > 0) {
          days--
          hours = 23
          minutes = 59
          seconds = 59
        }

        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleRegisterClick = () => {
    const contactSection = document.getElementById("dang-ky-tu-van")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    } else {
      window.location.href = "/lien-he"
    }
  }

  return (
    <section className="w-full py-12 md:py-16 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-row gap-6 md:gap-8 items-center">
          {/* Left: Promotional Content */}
          <div className="flex flex-col gap-4 md:gap-6 flex-1 min-w-0">
            {/* Header with Month */}
            <div className="flex items-center gap-1.5 md:gap-3">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-orange-500 rounded-full blur opacity-75 animate-pulse"></div>
                <div className="relative bg-orange-500 rounded-full p-1.5 md:p-3 shadow-lg">
                  <Zap className="h-3 w-3 md:h-6 md:w-6 text-white" />
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-orange-400 text-[8px] md:text-sm font-semibold tracking-wide whitespace-nowrap">KHUYẾN MÃI HẠN CHẾ</p>
                <h2 className="text-sm md:text-3xl lg:text-4xl font-bold text-white mt-0.5 md:mt-1 whitespace-nowrap">
                  Sale Tháng {currentMonth}/{currentYear}
                </h2>
              </div>
            </div>

            {/* Value Proposition */}
            <div className="space-y-1 md:space-y-4">
              <h3 className="text-[10px] md:text-xl lg:text-2xl font-semibold text-white leading-tight">
                Nâng cao kỹ năng tiếng Anh với <span className="text-orange-400">chiết khấu đặc biệt</span>
              </h3>
              <p className="text-gray-300 text-[10px] md:text-sm lg:text-base leading-relaxed">
                Tham gia các khóa học chất lượng cao của GNP English và nhận ngay ưu đãi lên đến{" "}
                <span className="font-semibold text-orange-400">40%</span>. Cơ hội giới hạn chỉ trong tháng này!
              </p>
            </div>

            <div className="flex flex-col gap-2 md:gap-3">
              <p className="text-gray-400 text-[10px] md:text-sm font-medium flex items-center gap-1 md:gap-2">
                <Clock className="h-3 w-3 md:h-4 md:w-4" />
                Kết thúc trong:
              </p>
              <div className="flex gap-1 md:gap-3">
                {[
                  { label: "Ngày", value: timeLeft.days },
                  { label: "Giờ", value: timeLeft.hours },
                  { label: "Phút", value: timeLeft.minutes },
                  { label: "Giây", value: timeLeft.seconds },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center flex-1">
                    <div className="bg-orange-500/20 border border-orange-500/40 rounded-md md:rounded-lg w-full py-1 md:py-3 text-center">
                      <div className="text-sm md:text-2xl lg:text-3xl font-bold text-orange-400 leading-none">
                        {String(item.value).padStart(2, "0")}
                      </div>
                    </div>
                    <p className="text-[8px] md:text-xs text-gray-400 mt-1 md:mt-1.5 font-medium">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              onClick={handleRegisterClick}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-4 md:px-8 py-3 md:py-6 text-xs md:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 w-full md:w-auto rounded-lg relative group overflow-hidden"
            >
              <span className="relative z-10 flex items-center justify-center gap-1 md:gap-2">✨ Đăng ký ngay</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            </Button>
          </div>

          {/* Divider Line */}
          <div className="w-px bg-gradient-to-b from-transparent via-gray-500/50 to-transparent h-48 md:h-64 lg:h-80 flex-shrink-0"></div>

          {/* Right: Course Sale Image */}
          <div className="flex items-center justify-center lg:justify-end flex-1 w-full mt-8 md:mt-0 pb-4 md:pb-0">
            <div className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[400px] lg:max-w-[500px] rounded-xl md:rounded-2xl group flex items-center justify-center">
              <img
                src="/sale.jpg"
                alt="Khóa học giảm giá GNP English"
                className="w-full h-auto object-contain rounded-xl md:rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent rounded-xl md:rounded-2xl pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
