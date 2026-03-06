import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FlashSale } from "@/components/flash-sale"
import { StatsSection } from "@/components/stats-section"
import { About } from "@/components/about"
import { GPSPhilosophy } from "@/components/gps-philosophy"
import { TeamCarousel } from "@/components/team-carousel"
import { StudentAchievementsCarousel } from "@/components/student-achievements-carousel"
import { LearningMethods } from "@/components/learning-methods"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { TrialBanner } from "@/components/trial-banner" // Added import for TrialBanner

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="relative bg-slate-50 overflow-hidden">
        {/* Global Grid Pattern Background */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
          style={{
            backgroundImage: 'linear-gradient(#4f46e5 1px, transparent 1px), linear-gradient(90deg, #4f46e5 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}
        />

        <div className="relative z-10">
          <Hero />
          <FlashSale />
          <StatsSection />
          <About />
          <GPSPhilosophy />
          <TeamCarousel />
        </div>

        {/* Break out of the background for this specific section using its own styling */}
        <div className="relative z-20 bg-white">
          <StudentAchievementsCarousel />
        </div>

        <div className="relative z-10">
          <LearningMethods />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  )
}
