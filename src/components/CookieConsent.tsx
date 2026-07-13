import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, Settings } from "lucide-react"

interface CookieConsentProps {
  forceOpen: boolean
  onPreferencesClosed: () => void
  onNavigateToPrivacy: () => void
}

interface CookiePreferences {
  necessary: boolean
  analytics: boolean
  marketing: boolean
}

export function CookieConsent({
  forceOpen,
  onPreferencesClosed,
  onNavigateToPrivacy,
}: CookieConsentProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isDetailed, setIsDetailed] = useState(false)
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: true,
    marketing: true,
  })

  // Carrega preferências salvas do localStorage
  useEffect(() => {
    const savedConsent = localStorage.getItem("md_cookie_consent_v1")
    if (savedConsent) {
      try {
        const parsed = JSON.parse(savedConsent) as CookiePreferences
        setPreferences({
          necessary: true,
          analytics: !!parsed.analytics,
          marketing: !!parsed.marketing,
        })
      } catch {
        // Se houver erro, mantém padrões
      }
    } else {
      // Se não há consentimento salvo, exibe o banner após 1 segundo
      const timer = setTimeout(() => setIsOpen(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [])

  // Monitora se o botão do rodapé foi clicado para forçar a abertura
  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true)
      setIsDetailed(true)
    }
  }, [forceOpen])

  const handleAcceptAll = () => {
    const allAccepted: CookiePreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
    }
    setPreferences(allAccepted)
    saveConsent(allAccepted)
  }

  const handleRejectAll = () => {
    const allRejected: CookiePreferences = {
      necessary: true,
      analytics: false,
      marketing: false,
    }
    setPreferences(allRejected)
    saveConsent(allRejected)
  }

  const handleSavePreferences = () => {
    saveConsent(preferences)
  }

  const saveConsent = (consent: CookiePreferences) => {
    localStorage.setItem("md_cookie_consent_v1", JSON.stringify(consent))
    setIsOpen(false)
    setIsDetailed(false)
    if (forceOpen) {
      onPreferencesClosed()
    }
  }

  const togglePreference = (key: keyof CookiePreferences) => {
    if (key === "necessary") return // Necessários não podem ser desativados
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:max-w-md bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl z-50 border border-gray-150 p-6 text-gray-800"
        >
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-2.5 rounded-xl text-[#d87934] shrink-0">
              <Shield size={24} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-lg text-[#2b2220]">
                  {isDetailed ? "Preferências de Cookies" : "Nós valorizamos sua privacidade"}
                </h3>
              </div>

              {!isDetailed ? (
                // Conteúdo Inicial do Banner
                <div className="mt-2">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Utilizamos cookies para melhorar sua experiência de navegação e analisar o nosso tráfego. Ao clicar em "Aceitar Todos", você concorda com o uso de cookies. Saiba mais em nossa{" "}
                    <button
                      onClick={() => {
                        onNavigateToPrivacy()
                        setIsOpen(false)
                        setIsDetailed(false)
                        if (forceOpen) {
                          onPreferencesClosed()
                        }
                      }}
                      className="text-[#d87934] hover:underline font-semibold cursor-pointer focus:outline-none"
                    >
                      Política de Privacidade
                    </button>
                    .
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      onClick={handleAcceptAll}
                      className="bg-[#d87934] hover:bg-[#874234] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer shadow-sm"
                    >
                      Aceitar Todos
                    </button>
                    <button
                      onClick={handleRejectAll}
                      className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Rejeitar
                    </button>
                    <button
                      onClick={() => setIsDetailed(true)}
                      className="flex items-center gap-1.5 text-gray-500 hover:text-gray-700 text-sm font-semibold py-2 px-1 cursor-pointer transition-colors"
                    >
                      <Settings size={16} />
                      Personalizar
                    </button>
                  </div>
                </div>
              ) : (
                // Detalhe de Preferências
                <div className="mt-4 space-y-4">
                  <p className="text-xs text-gray-500 leading-relaxed">
                    Personalize abaixo suas opções de cookies. Cookies estritamente necessários não podem ser desabilitados pois o site necessita deles para funcionar de forma básica.
                  </p>
                  
                  <div className="space-y-3">
                    {/* Necessários */}
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <div>
                        <h4 className="font-bold text-sm text-[#2b2220] flex items-center gap-1.5">
                          Necessários
                          <span className="bg-gray-200 text-gray-600 text-[10px] px-1.5 py-0.5 rounded-full font-normal">Obrigatório</span>
                        </h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">Habilitam segurança, navegação básica e salvamento de preferências.</p>
                      </div>
                      <div className="w-11 h-6 bg-[#d87934] rounded-full flex items-center px-1 opacity-60 cursor-not-allowed">
                        <div className="bg-white w-4 h-4 rounded-full translate-x-5" />
                      </div>
                    </div>

                    {/* Estatísticas */}
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <div>
                        <h4 className="font-bold text-sm text-[#2b2220]">
                          Analíticos / Estatísticas
                        </h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">Ajudam-nos a coletar dados anônimos sobre o tráfego do site.</p>
                      </div>
                      <button
                        onClick={() => togglePreference("analytics")}
                        className={`w-11 h-6 rounded-full flex items-center px-1 cursor-pointer transition-colors ${
                          preferences.analytics ? "bg-[#d87934]" : "bg-gray-300"
                        }`}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full transition-transform shadow-sm ${
                            preferences.analytics ? "translate-x-5" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Marketing */}
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                      <div>
                        <h4 className="font-bold text-sm text-[#2b2220]">
                          Marketing / Personalização
                        </h4>
                        <p className="text-[11px] text-gray-500 mt-0.5">Utilizados para otimizar anúncios e campanhas de conversão.</p>
                      </div>
                      <button
                        onClick={() => togglePreference("marketing")}
                        className={`w-11 h-6 rounded-full flex items-center px-1 cursor-pointer transition-colors ${
                          preferences.marketing ? "bg-[#d87934]" : "bg-gray-300"
                        }`}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full transition-transform shadow-sm ${
                            preferences.marketing ? "translate-x-5" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex gap-2.5 pt-2 border-t border-gray-100">
                    <button
                      onClick={handleSavePreferences}
                      className="flex-1 bg-[#d87934] hover:bg-[#874234] text-white py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer text-center shadow-sm"
                    >
                      Salvar Preferências
                    </button>
                    <button
                      onClick={() => setIsDetailed(false)}
                      className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Voltar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
