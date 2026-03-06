"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Phone, Mail, MapPin, Clock, Send, Sparkles, User, BookOpen, MessageSquare } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    alert("Cảm ơn bạn đã đăng ký! Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.")
    setFormData({ name: "", phone: "", email: "", course: "", message: "" })
  }

  const branches = [
    {
      name: "Trụ sở chính",
      address: "33B Trần Bình Trọng, P. Bình Lợi Trung, TP. HCM",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.854!2d106.689!3d10.823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752921c1ad4ddd%3A0x7c1c3d3b3f5e5e5e!2s33B%20Tr%E1%BA%A7n%20B%C3%ACnh%20Tr%E1%BB%8Dng%2C%20B%C3%ACnh%20L%E1%BB%A3i%20Trung%2C%20B%C3%ACnh%20Th%E1%BA%A1nh%2C%20Th%C3%A0nh%20ph%E1%BB%91%20H%E1%BB%93%20Ch%C3%AD%20Minh!5e0!3m2!1svi!2s!4v1234567890",
    },
    {
      name: "Cơ sở 1",
      address: "46A Trần Bình Trọng, P. Bình Lợi Trung, TP. HCM",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.854!2d106.689!3d10.823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ5JzIyLjgiTiAxMDbCsDQxJzIwLjQiRQ!5e0!3m2!1svi!2s!4v1234567890",
    },
    {
      name: "Cơ sở 2",
      address: "145 Nguyễn Văn Thương, P. Thanh Mỹ Tây, TP. HCM",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.854!2d106.689!3d10.823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ5JzIyLjgiTiAxMDbCsDQxJzIwLjQiRQ!5e0!3m2!1svi!2s!4v1234567890",
    },
    {
      name: "Cơ sở 3",
      address: "134 Nơ Trang Long, P. Bình Thạnh, TP. HCM",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.854!2d106.689!3d10.823!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ5JzIyLjgiTiAxMDbCsDQxJzIwLjQiRQ!5e0!3m2!1svi!2s!4v1234567890",
    },
  ]

  const [selectedBranch, setSelectedBranch] = useState(0)

  return (
    <section id="dang-ky-tu-van" className="relative py-20 md:py-32 overflow-hidden">
      {/* Decorative Premium Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50/80 via-white to-blue-50/80" />

        {/* Animated Orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 -left-[10%] w-[40%] h-[40%] rounded-full bg-orange-300 mix-blend-multiply blur-[120px] opacity-30"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], x: [0, -40, 0], y: [0, -50, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-0 -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-300 mix-blend-multiply blur-[120px] opacity-20"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 font-semibold text-sm border border-orange-200">
            <Sparkles className="w-4 h-4" />
            <span>Tham gia cùng tự hào GNP</span>
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="mb-4 text-balance text-3xl font-extrabold md:text-5xl text-gray-900 drop-shadow-sm">
            Tương Lai Bắt Đầu Từ <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">Hôm Nay</span>
          </h2>
          <p className="text-pretty text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Đăng ký tư vấn ngay để nhận lộ trình học tập tối ưu và các phần quà đặc biệt dành riêng cho bạn!
          </p>
        </motion.div>

        <div className="mx-auto flex flex-col lg:flex-row gap-6 md:gap-8 max-w-6xl">
          {/* Contact Form - Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 min-w-0"
          >
            <Card className="h-full border-0 shadow-2xl bg-white/90 backdrop-blur-md ring-1 ring-gray-100 overflow-hidden relative group">
              {/* Highlight strip on top of form */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-400 via-red-500 to-orange-500" />

              <CardHeader className="p-5 sm:p-8 pb-4">
                <CardTitle className="text-xl sm:text-2xl md:text-3xl font-bold flex items-center gap-3">
                  Đăng ký tư vấn
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                  </span>
                </CardTitle>
                <CardDescription className="text-sm sm:text-base text-gray-500">
                  Điền thông tin và đội ngũ ngũ tư vấn chuyên nghiệp của GNP sẽ liên hệ với bạn trong vòng chưa tới 24h.
                </CardDescription>
              </CardHeader>

              <CardContent className="p-5 sm:p-8 pt-0">
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-1.5 focus-within:text-orange-600 transition-colors">
                      <Label htmlFor="name" className="text-sm font-semibold flex items-center gap-2">
                        <User className="w-4 h-4 opacity-70" /> Họ và tên *
                      </Label>
                      <Input
                        id="name"
                        placeholder="VD: Nguyễn Văn A"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="h-11 md:h-12 bg-gray-50/50 border-gray-200 focus-visible:ring-orange-500 focus-visible:border-orange-500 transition-all shadow-inner"
                        required
                      />
                    </div>
                    <div className="space-y-1.5 focus-within:text-orange-600 transition-colors">
                      <Label htmlFor="phone" className="text-sm font-semibold flex items-center gap-2">
                        <Phone className="w-4 h-4 opacity-70" /> Số điện thoại *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="VD: 0901234567"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="h-11 md:h-12 bg-gray-50/50 border-gray-200 focus-visible:ring-orange-500 focus-visible:border-orange-500 transition-all shadow-inner"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                    <div className="space-y-1.5 focus-within:text-orange-600 transition-colors">
                      <Label htmlFor="email" className="text-sm font-semibold flex items-center gap-2">
                        <Mail className="w-4 h-4 opacity-70" /> Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-11 md:h-12 bg-gray-50/50 border-gray-200 focus-visible:ring-orange-500 focus-visible:border-orange-500 transition-all shadow-inner"
                      />
                    </div>
                    <div className="space-y-1.5 focus-within:text-orange-600 transition-colors">
                      <Label htmlFor="course" className="text-sm font-semibold flex items-center gap-2">
                        <BookOpen className="w-4 h-4 opacity-70" /> Khóa học quan tâm
                      </Label>
                      <Input
                        id="course"
                        placeholder="VD: IELTS, Thiếu Nhi..."
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        className="h-11 md:h-12 bg-gray-50/50 border-gray-200 focus-visible:ring-orange-500 focus-visible:border-orange-500 transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 focus-within:text-orange-600 transition-colors">
                    <Label htmlFor="message" className="text-sm font-semibold flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 opacity-70" /> Chia sẻ thêm với chúng tôi
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Mục tiêu học tập của bạn là gì? Bạn có thắc mắc nào không?"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="resize-none bg-gray-50/50 border-gray-200 focus-visible:ring-orange-500 focus-visible:border-orange-500 transition-all shadow-inner"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      className="w-full text-sm sm:text-base font-bold bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white h-12 md:h-14 rounded-xl shadow-[0_10px_20px_-10px_rgba(249,115,22,0.5)] transition-all hover:shadow-[0_15px_25px_-10px_rgba(249,115,22,0.6)] hover:-translate-y-1 group"
                    >
                      Xác nhận đăng ký
                      <Send className="ml-2 w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Information & Map - Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-4 md:space-y-6 flex-1 min-w-0 flex flex-col"
          >
            <Card className="border-0 shadow-lg bg-white/90 backdrop-blur-md ring-1 ring-gray-100">
              <CardHeader className="p-4 sm:p-6 pb-2">
                <CardTitle className="text-lg sm:text-xl md:text-2xl font-bold border-b pb-4 border-gray-100">
                  Thông tin liên hệ
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-2 space-y-4 sm:space-y-5">
                <div className="flex items-start gap-3 sm:gap-4 p-3 rounded-xl hover:bg-orange-50 transition-colors">
                  <div className="mt-0.5 p-2 bg-orange-100 rounded-lg shrink-0 text-orange-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm sm:text-base mb-2 text-gray-900">Hệ thống chi nhánh GNP</p>
                    <div className="space-y-2">
                      {branches.map((branch, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedBranch(index)}
                          className={`w-full text-left p-3 border rounded-xl transition-all duration-300 relative overflow-hidden group ${selectedBranch === index
                            ? "bg-gradient-to-r from-orange-500 to-orange-400 text-white border-transparent shadow-md transform scale-[1.02]"
                            : "bg-white text-gray-600 border-gray-200 hover:border-orange-300 hover:shadow-sm"
                            }`}
                        >
                          <div className={`absolute top-0 left-0 w-1 h-full transition-colors ${selectedBranch === index ? "bg-red-600" : "bg-orange-200 group-hover:bg-orange-400"}`} />
                          <p className={`font-bold text-xs sm:text-sm mb-1 ${selectedBranch === index ? "text-white" : "text-gray-900"}`}>{branch.name}</p>
                          <p className={`text-[11px] sm:text-xs leading-relaxed ${selectedBranch === index ? "text-orange-50" : "text-gray-500"}`}>{branch.address}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-orange-50 transition-colors">
                    <div className="p-2 bg-orange-100 rounded-lg shrink-0 text-orange-600">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-xs text-gray-900">Hotline Tư Vấn</p>
                      <p className="text-[11px] sm:text-xs text-orange-600 font-semibold mt-0.5">0286 286 2934</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-orange-50 transition-colors">
                    <div className="p-2 bg-orange-100 rounded-lg shrink-0 text-orange-600">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-xs text-gray-900">Email Hỗ Trợ</p>
                      <p className="text-[11px] sm:text-xs text-gray-600 mt-0.5 truncate">info@gnpenglish.edu.vn</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="flex-1 border-0 shadow-lg overflow-hidden ring-1 ring-gray-100 rounded-2xl relative min-h-[300px] w-full">
              <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm z-10 text-xs font-semibold text-gray-700 pointer-events-none flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-orange-500" />
                Bản đồ định vị chi nhánh
              </div>
              <iframe
                src={branches[selectedBranch].mapUrl}
                style={{ border: 0, width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="transition-opacity duration-300 bg-muted"
              />
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
