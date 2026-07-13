import { Shield, Eye, Lock, ArrowLeft, Mail, Phone, MapPin } from "lucide-react"

interface PrivacyPolicyProps {
  onBackToHome: () => void
}

export function PrivacyPolicy({ onBackToHome }: PrivacyPolicyProps) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Mini Header / Hero */}
      <div className="bg-[#2b2220] text-white py-12 px-4 sm:px-6 lg:px-8 border-b-4 border-[#d87934]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Política de Privacidade</h1>
            <p className="text-gray-300 text-sm mt-1">
              Última atualização: 13 de julho de 2026
            </p>
          </div>
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 bg-[#d87934] hover:bg-[#874234] text-white px-5 py-2.5 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-md cursor-pointer self-start sm:self-auto"
          >
            <ArrowLeft size={18} />
            Voltar para o Início
          </button>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10 border border-gray-100 space-y-8">
          
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-3 rounded-full text-[#d87934] shrink-0">
              <Shield size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#2b2220] mb-2">1. Compromisso com a Privacidade</h2>
              <p className="text-gray-600 leading-relaxed">
                A <strong>MD Locadora</strong> está comprometida com a proteção de sua privacidade e de seus dados pessoais. Esta política descreve como coletamos, usamos, armazenamos e protegemos os seus dados de acordo com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e demais legislações aplicáveis.
              </p>
            </div>
          </div>

          <hr className="border-gray-100" />

          <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-3 rounded-full text-[#d87934] shrink-0">
              <Eye size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#2b2220] mb-2">2. Coleta de Dados Pessoais</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Coletamos informações pessoais que você nos fornece voluntariamente ao preencher o nosso formulário de orçamento ou entrar em contato via e-mail e WhatsApp. Essas informações incluem:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-gray-600">
                <li>Nome completo (para identificação e contato).</li>
                <li>Número de telefone / WhatsApp (para resposta a solicitações e envio de propostas).</li>
                <li>Endereço de e-mail (para fins de comunicação comercial e formalização).</li>
                <li>Especificação de equipamentos de interesse e mensagens de texto de sua escolha.</li>
              </ul>
            </div>
          </div>

          <hr className="border-gray-100" />

          <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-3 rounded-full text-[#d87934] shrink-0">
              <Lock size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#2b2220] mb-2">3. Uso dos Dados e Finalidade</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                Os dados pessoais coletados possuem as seguintes finalidades legítimas:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-gray-600">
                <li><strong>Elaboração de Orçamentos:</strong> Analisar a solicitação de aluguel de equipamentos (betoneiras, andaimes, marteletes, etc.) para formular a melhor proposta comercial.</li>
                <li><strong>Atendimento ao Cliente:</strong> Retornar o contato solicitado pelo cliente via ligação, e-mail ou WhatsApp.</li>
                <li><strong>Cumprimento de Obrigações Legais:</strong> Emissão de notas fiscais e contratos de locação no fechamento de serviços.</li>
              </ul>
            </div>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h2 className="text-xl font-bold text-[#2b2220] mb-4">4. Política de Cookies e Rastreamento</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Cookies são pequenos arquivos salvos no seu navegador para armazenar preferências. Nosso site utiliza:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <h3 className="font-bold text-[#2b2220] text-sm mb-1">Necessários</h3>
                <p className="text-xs text-gray-500">Fundamentais para a navegação do site e segurança da conexão. Não podem ser desabilitados.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <h3 className="font-bold text-[#2b2220] text-sm mb-1">Estatísticas (Analíticos)</h3>
                <p className="text-xs text-gray-500">Ajudam a entender como os visitantes interagem com o site de forma agregada e anônima.</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <h3 className="font-bold text-[#2b2220] text-sm mb-1">Marketing</h3>
                <p className="text-xs text-gray-500">Utilizados para personalizar e monitorar a eficácia de eventuais campanhas publicitárias.</p>
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h2 className="text-xl font-bold text-[#2b2220] mb-2">5. Compartilhamento e Armazenamento</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Não vendemos ou transferimos seus dados pessoais para terceiros para fins de marketing. Seus dados são transmitidos de forma segura para os seguintes parceiros estritamente necessários para viabilizar sua solicitação:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li><strong>EmailJS:</strong> Serviço responsável por receber os dados do formulário de contato e encaminhar com segurança ao e-mail institucional da MD Locadora.</li>
              <li><strong>WhatsApp:</strong> Ao optar por contato rápido, você será direcionado à plataforma do WhatsApp com a mensagem construída de forma segura.</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              Mantemos seus dados pessoais armazenados pelo período necessário para atender às finalidades de elaboração de propostas, prestação do serviço contratado ou conforme determinação legal de retenção fiscal.
            </p>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h2 className="text-xl font-bold text-[#2b2220] mb-2">6. Seus Direitos (LGPD)</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              A qualquer momento, você pode solicitar à MD Locadora:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
              <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d87934]"></span>
                <span>Confirmação da existência de tratamento</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d87934]"></span>
                <span>Acesso facilitado aos seus dados</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d87934]"></span>
                <span>Correção de dados incompletos ou inexatos</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d87934]"></span>
                <span>Eliminação de dados pessoais tratados com consentimento</span>
              </div>
            </div>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h2 className="text-xl font-bold text-[#2b2220] mb-4">7. Fale Conosco sobre Privacidade</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Para exercer qualquer um dos seus direitos ou tirar dúvidas sobre como gerenciamos seus dados, entre em contato diretamente conosco através de nossos canais oficiais:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div className="flex flex-col items-center p-4 bg-gray-50 rounded-xl border border-gray-150 text-center">
                <Mail className="text-[#d87934] mb-2" size={24} />
                <span className="font-bold text-gray-700">E-mail</span>
                <a href="mailto:mdlocadora2017@gmail.com" className="text-[#d87934] hover:underline mt-1 break-all">
                  mdlocadora2017@gmail.com
                </a>
              </div>
              <div className="flex flex-col items-center p-4 bg-gray-50 rounded-xl border border-gray-150 text-center">
                <Phone className="text-[#d87934] mb-2" size={24} />
                <span className="font-bold text-gray-700">Telefone</span>
                <a href="tel:+556332171080" className="text-[#d87934] hover:underline mt-1">
                  (63) 3217-1080
                </a>
              </div>
              <div className="flex flex-col items-center p-4 bg-gray-50 rounded-xl border border-gray-150 text-center">
                <MapPin className="text-[#d87934] mb-2" size={24} />
                <span className="font-bold text-gray-700">Endereço</span>
                <span className="text-gray-500 mt-1">
                  LO 27, Q. 1203 Sul, Palmas - TO
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Botão de Rodapé para voltar */}
        <div className="flex justify-center mt-8">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 bg-[#2b2220] hover:bg-[#874234] text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg cursor-pointer"
          >
            <ArrowLeft size={18} />
            Voltar para o Início
          </button>
        </div>
      </main>
    </div>
  )
}
