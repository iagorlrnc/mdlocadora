import { useState, useEffect, useRef } from "react"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Features } from "./components/Features"
import { Equipment } from "./components/Equipment"
import { PhotoCarousel } from "./components/PhotoCarousel"
import { About } from "./components/About"
import { Location } from "./components/Location"
import { Contact } from "./components/Contact"
import { BusinessHours } from "./components/BusinessHours"
// import { Reviews } from "./components/Reviews"
import WhatsAppButton from "./components/WhatsAppButton"
import { Footer } from "./components/Footer"
import { PrivacyPolicy } from "./components/PrivacyPolicy"
import { CookieConsent } from "./components/CookieConsent"

function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "privacy">("home")
  const [forceOpenCookiePreferences, setForceOpenCookiePreferences] =
    useState(false)
  const scrollTargetSection = useRef<string | null>(null)

  useEffect(() => {
    // evita restauração automática de scroll e garante topo na atualização
    if ("scrollRestoration" in history) history.scrollRestoration = "manual"
    window.scrollTo({ top: 0, left: 0, behavior: "auto" })
  }, [])

  // Efeito para rolar até a seção correta após voltar para a home
  useEffect(() => {
    if (currentPage === "home" && scrollTargetSection.current) {
      const sectionId = scrollTargetSection.current
      scrollTargetSection.current = null

      // Pequeno timeout para garantir que o DOM renderizou
      setTimeout(() => {
        const element = document.getElementById(sectionId)
        if (element) {
          // Calcula offset para o header sticky (geralmente ~80px)
          const header = document.querySelector("header")
          const headerHeight = header ? header.offsetHeight : 80
          const top =
            element.getBoundingClientRect().top +
            window.pageYOffset -
            headerHeight
          window.scrollTo({ top, behavior: "smooth" })
        }
      }, 100)
    }
  }, [currentPage])

  const handleNavigateToHome = (targetSection?: string) => {
    if (targetSection) {
      scrollTargetSection.current = targetSection
    }
    setCurrentPage("home")
    if (!targetSection) {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" })
    }
  }

  const handleNavigateToPrivacy = () => {
    setCurrentPage("privacy")
    window.scrollTo({ top: 0, left: 0, behavior: "auto" })
  }

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <div>
        <Header
          currentPage={currentPage}
          onNavigateToHome={handleNavigateToHome}
        />
        {currentPage === "home" ? (
          <main>
            <Hero />
            <Features />
            <About />
            <Equipment />
            <PhotoCarousel />
            <Location />
            <BusinessHours />
            <Contact />
            {/* <Reviews /> */}
          </main>
        ) : (
          <PrivacyPolicy onBackToHome={() => handleNavigateToHome()} />
        )}
      </div>
      <Footer
        onNavigateToPrivacy={handleNavigateToPrivacy}
        onOpenCookiePreferences={() => setForceOpenCookiePreferences(true)}
        onNavigateToSection={handleNavigateToHome}
      />
      <WhatsAppButton />
      <CookieConsent
        forceOpen={forceOpenCookiePreferences}
        onPreferencesClosed={() => setForceOpenCookiePreferences(false)}
        onNavigateToPrivacy={handleNavigateToPrivacy}
      />
    </div>
  )
}

export default App
