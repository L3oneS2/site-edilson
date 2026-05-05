"use client"

import Image from "next/image"
import {
  HeartPulse,
  Stethoscope,
  Shield,
  GraduationCap,
  FileText,
  AlertTriangle,
  TestTube,
  Users,
  Syringe,
  Monitor,
  Scale,
} from "lucide-react"
import { ContactAccordion } from "./contact-accordion"

const IMG = {
  hero: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=85&auto=format&fit=crop",
  clinic: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=900&q=85&auto=format&fit=crop",
  ergonomics: "https://images.unsplash.com/photo-1497215728101-856faeb21a39?w=900&q=85&auto=format&fit=crop",
  team: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=1000&q=80&auto=format&fit=crop",
} as const

const services = [
  {
    id: "seguranca",
    icon: Shield,
    title: "Segurança do Trabalho",
    description:
      "Conjunto de medidas e ações para reduzir acidentes e doenças ocupacionais. Análise de ambientes, aplicação de EPIs/EPCs e treinamentos especializados.",
  },
  {
    id: "medicina",
    icon: Stethoscope,
    title: "Medicina do Trabalho",
    description:
      "Foco na saúde e qualidade de vida dos trabalhadores. Prevenção de doenças ocupacionais, controle de riscos e realização de exames ocupacionais completos.",
  },
  {
    id: "treinamento",
    icon: GraduationCap,
    title: "Treinamentos Ocupacionais",
    description:
      "Capacitação sobre riscos ocupacionais, CIPA, NRs, primeiros socorros e SIPAT. Treinamentos obrigatórios e preventivos para sua equipe.",
  },
  {
    id: "acidente",
    icon: AlertTriangle,
    title: "Acidente de Trabalho",
    description:
      "Investigação e suporte completo em casos de acidentes. Consultoria especializada, assessoria jurídica e gestão de ocorrências.",
  },
  {
    id: "exames",
    icon: TestTube,
    title: "Exames Complementares",
    description:
      "Audiometria, espirometria, ECG, exames laboratoriais e outros exames complementares para diagnóstico ocupacional completo.",
  },
  {
    id: "ergonomia",
    icon: Users,
    title: "Ergonomia",
    description:
      "Avaliação NR-17 completa, análise de postos de trabalho, adequação de ambientes e melhorias operacionais para conforto e produtividade.",
  },
  {
    id: "previdencia",
    icon: FileText,
    title: "Previdência (LTCAT e PPP)",
    description:
      "Consultoria documental completa, elaboração de LTCAT, PPP e assessoria para questões previdenciárias junto ao INSS.",
  },
  {
    id: "gestao",
    icon: Monitor,
    title: "Gestão Online",
    description:
      "Sistema digital para gestão ocupacional, monitoramento em tempo real, controle de dados e integração completa de informações.",
  },
  {
    id: "vacinas",
    icon: Syringe,
    title: "Vacinas",
    description:
      "Vacinação corporativa in company, diversos tipos de vacinas disponíveis e equipe especializada para campanhas de imunização.",
  },
  {
    id: "esocial",
    icon: Scale,
    title: "eSocial",
    description:
      "Gestão e envio de dados trabalhistas ao governo, centralização de informações, automação de processos e conformidade legal garantida.",
  },
]

const documents = [
  { name: "PCMSO", desc: "Programa de Controle Médico" },
  { name: "PGR", desc: "Programa de Gerenciamento de Riscos" },
  { name: "LTCAT", desc: "Laudo Técnico de Condições Ambientais" },
  { name: "PPP", desc: "Perfil Profissiográfico Previdenciário" },
  { name: "ASO", desc: "Atestado de Saúde Ocupacional" },
]

interface ContactInfo {
  phone: string
  phoneLink: string
  whatsapp: string
  email: string
}

export function GesconSection() {
  const contactInfo: ContactInfo = {
    phone: "(16) 98231-9817",
    phoneLink: "tel:+5516982319817",
    whatsapp: "https://wa.me/5516982319817",
    email: "edilson.hsmocupacional@gmail.com",
  }

  return (
    <section id="gescon" className="relative overflow-hidden bg-gescon-soft py-20 lg:py-28">
      <div className="pointer-events-none absolute bottom-20 left-0 h-72 w-72 -translate-x-1/3 rounded-full bg-gescon/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho: imagem à esquerda */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative order-2 lg:order-2">
            <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-3xl shadow-2xl shadow-gescon/20 ring-1 ring-gescon/15">
              <Image
                src={IMG.hero}
                alt="Profissionais de saúde em contexto de medicina ocupacional e exames"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-gescon/30 via-transparent to-transparent" />
            </div>
          </div>
          <div className="order-1 lg:order-1 lg:pr-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-gescon/35 bg-white px-4 py-2 text-sm font-semibold text-gescon-text shadow-sm">
              <HeartPulse className="h-4 w-4 text-gescon" />
              Saúde ocupacional
            </div>
            <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-gescon-text sm:text-4xl lg:text-5xl">
              Gescon Ocupacional
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground">
              Empresa especializada em saúde, segurança e gestão ocupacional, oferecendo soluções
              completas para empresas que buscam conformidade legal, prevenção de riscos e bem-estar
              dos colaboradores.
            </p>
          </div>
        </div>

        {/* Serviços + colagem de imagens */}
        <div className="mt-24 grid gap-12 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-3xl shadow-xl ring-1 ring-gescon/15">
              <Image
                src={IMG.clinic}
                alt="Exames e atendimento em ambiente clínico ocupacional"
                fill
                className="object-cover object-center transition duration-500 hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-2xl shadow-lg ring-1 ring-gescon/10">
              <Image
                src={IMG.ergonomics}
                alt="Ambiente de trabalho e ergonomia ocupacional"
                fill
                className="object-cover object-center transition duration-500 hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <h3 className="text-3xl font-bold text-gescon-text">Nossos Serviços</h3>
            <p className="mt-3 max-w-2xl text-pretty text-foreground">
              Da medicina do trabalho ao eSocial, com atendimento claro e documentação alinhada às
              exigências legais.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {services.map((service, i) => (
                <article
                  key={service.id}
                  className={`rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                    i % 3 === 0
                      ? "border border-gescon/20 bg-white shadow-sm"
                      : i % 3 === 1
                        ? "bg-white ring-2 ring-gescon/10"
                        : "bg-gradient-to-br from-white to-gescon-light/40 ring-1 ring-gescon/15"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-gescon p-3 shadow-md shadow-gescon/20">
                      <service.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-gescon-text">{service.title}</h4>
                      <p className="mt-3 text-sm leading-relaxed text-foreground">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Documentos — cartões em fileira com estilos alternados */}
        <div className="mt-24">
          <h3 className="text-center text-3xl font-bold text-gescon-text">Documentos emitidos</h3>
          <p className="mx-auto mt-3 max-w-2xl text-center text-pretty text-foreground">
            Documentação completa para conformidade legal
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4 lg:gap-6">
            {documents.map((doc, index) => (
              <div
                key={doc.name}
                className={`w-full min-w-[140px] max-w-[200px] flex-1 rounded-2xl p-6 text-center transition hover:-translate-y-1 hover:shadow-lg ${
                  index % 2 === 0
                    ? "bg-white shadow-md ring-1 ring-gescon/15"
                    : "border-2 border-gescon/25 bg-gescon-light/40"
                }`}
              >
                <p className="text-xl font-bold text-gescon">{doc.name}</p>
                <p className="mt-2 text-xs leading-snug text-foreground">{doc.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* eSocial — imagem + conteúdo */}
        <div className="mt-24 overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-gescon/15">
          <div className="grid lg:grid-cols-5 lg:items-stretch">
            <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden lg:col-span-2 lg:aspect-auto lg:min-h-[280px]">
              <Image
                src={IMG.team}
                alt="Equipe de saúde e medicina ocupacional em clínica"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gescon-text/50 via-transparent to-transparent lg:bg-gradient-to-r" />
            </div>
            <div className="flex flex-col justify-center p-8 lg:col-span-3 lg:p-12">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-gescon/25 bg-gescon-light/50 px-4 py-1.5 text-xs font-semibold text-gescon-text">
                Gestão digital
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gescon-text lg:text-3xl">
                Gestão eSocial completa
              </h3>
              <p className="mt-4 text-lg leading-relaxed text-foreground">
                Centralização de dados trabalhistas, automação de envio de informações ao governo e
                redução de burocracia. Conformidade com as obrigações legais.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Envio automatizado",
                  "Menos erros operacionais",
                  "Conformidade legal",
                  "Relatórios em tempo real",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-gescon/30 bg-gescon/10 px-4 py-2 text-sm font-medium text-gescon-text"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <ContactAccordion
            companyName="Gescon"
            contactInfo={contactInfo}
            colorClass="bg-gescon"
            textColorClass="text-white"
            borderColorClass="border-gescon/30"
          />
        </div>
      </div>
    </section>
  )
}
