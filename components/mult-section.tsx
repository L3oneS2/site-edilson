"use client"

import Image from "next/image"
import {
  Shield,
  GraduationCap,
  Monitor,
  ClipboardCheck,
  Clock,
  Headphones,
  FileCheck,
  Settings,
  CheckCircle2,
  Zap,
  Car,
  Building2,
  Plug,
  HardHat,
  AlertTriangle,
  ArrowUpFromLine,
} from "lucide-react"
import { ContactAccordion } from "./contact-accordion"

/** URLs estáveis do Unsplash (evita IDs incorretos que retornam 404). */
const IMG = {
  hero: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=80&auto=format&fit=crop",
  industrial: "https://images.unsplash.com/photo-1504328345606-37287463825c?w=900&q=80&auto=format&fit=crop",
  training: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?w=900&q=80&auto=format&fit=crop",
  ead: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=80&auto=format&fit=crop",
} as const

const companies = [
  { name: "Nella Treinamentos", desc: "Treinamentos técnicos e de segurança" },
  { name: "Mult Ambiental", desc: "Consultoria ambiental especializada" },
]

const services = [
  {
    id: "seguranca",
    icon: Shield,
    title: "Segurança do Trabalho",
    description:
      "Identificação e controle de riscos, análise de ambientes de trabalho, redução de acidentes e conformidade legal com as normas vigentes.",
  },
  {
    id: "treinamentos",
    icon: GraduationCap,
    title: "Treinamentos Presenciais e EAD",
    description:
      "Capacitação completa para profissionais, com cursos presenciais e online, treinamentos personalizados e desenvolvimento técnico.",
  },
  {
    id: "ead",
    icon: Monitor,
    title: "Sistema EAD Anti-Fraude",
    description:
      "Plataforma com controle de aprendizado, bloqueio de avanço, perguntas obrigatórias por aula, registro de carga horária e suporte com instrutores.",
  },
  {
    id: "nr05",
    icon: ClipboardCheck,
    title: "NR 05 - CIPA",
    description:
      "Treinamento sobre prevenção de acidentes, organização e funcionamento da Comissão Interna de Prevenção de Acidentes.",
  },
  {
    id: "nr06",
    icon: Shield,
    title: "NR 06 - EPIs",
    description:
      "Capacitação sobre uso correto, conservação e responsabilidades relacionadas aos Equipamentos de Proteção Individual.",
  },
  {
    id: "nr10",
    icon: Plug,
    title: "NR 10 - Segurança Elétrica",
    description:
      "Treinamento completo sobre segurança em instalações e serviços em eletricidade, medidas de controle e prevenção.",
  },
  {
    id: "nr12",
    icon: Settings,
    title: "NR 12 - Máquinas",
    description:
      "Capacitação para operação segura de máquinas e equipamentos, dispositivos de segurança e procedimentos de trabalho.",
  },
  {
    id: "nr33",
    icon: AlertTriangle,
    title: "NR 33 - Espaço Confinado",
    description:
      "Treinamento especializado para trabalho em ambientes confinados, procedimentos de entrada, permanência e resgate.",
  },
  {
    id: "nr35",
    icon: ArrowUpFromLine,
    title: "NR 35 - Altura",
    description:
      "Capacitação para trabalho em altura acima de 2 metros, uso de equipamentos de proteção contra quedas e procedimentos de segurança.",
  },
  {
    id: "direcao",
    icon: Car,
    title: "Direção Defensiva",
    description:
      "Treinamento para segurança no trânsito, prevenção de acidentes, identificação de riscos e condução segura de veículos.",
  },
]

const eadFeatures = [
  { icon: Monitor, label: "Sistema anti-fraude avançado" },
  { icon: Clock, label: "Aulas curtas de ~6 minutos" },
  { icon: Headphones, label: "Suporte direto com instrutores" },
  { icon: FileCheck, label: "Registro de carga horária" },
]

const differentials = [
  "Mais de 15 anos de mercado",
  "Alta confiabilidade e qualidade",
  "Redução significativa de riscos",
  "Treinamentos adaptáveis à sua empresa",
]

export function MultSection() {
  return (
    <section id="mult" className="relative overflow-hidden bg-mult-soft py-20 lg:py-28">
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 translate-x-1/4 rounded-full bg-mult/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 relative lg:order-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl shadow-mult/20 ring-1 ring-mult/20">
              <Image
                src={IMG.hero}
                alt="Ambiente industrial e laboratório voltado à segurança do trabalho"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mult-text/40 via-transparent to-transparent" />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-xl shadow-md ring-1 ring-mult/15">
                <Image
                  src={IMG.industrial}
                  alt="Canteiro de obra e equipe com foco em segurança do trabalho"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-xl shadow-md ring-1 ring-mult/15">
                <Image
                  src={IMG.training}
                  alt="Treinamento corporativo em segurança do trabalho e normas"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-mult/35 bg-white px-4 py-2 text-sm font-semibold text-mult-text shadow-sm">
              <HardHat className="h-4 w-4 text-mult" />
              Segurança e capacitação
            </div>
            <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-mult-text sm:text-4xl lg:text-5xl">
              Grupo Mult
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-foreground">
              Grupo com mais de 15 anos de experiência em segurança do trabalho, treinamentos
              técnicos e consultoria ambiental. Atua com foco na prevenção de riscos, capacitação
              profissional e conformidade legal, atendendo empresas de diversos setores.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {companies.map((company, i) => (
                <div
                  key={company.name}
                  className={`rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md ${
                    i === 0
                      ? "border-mult/25 border-l-4 border-l-mult"
                      : "border-mult/15 ring-1 ring-mult/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-mult/10 p-2.5">
                      <Building2 className="h-5 w-5 text-mult" />
                    </div>
                    <div>
                      <p className="font-semibold text-mult-text">{company.name}</p>
                      <p className="text-sm text-foreground">{company.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Serviços — grade assimétrica, texto sempre visível */}
        <div className="mt-24">
          <h3 className="text-3xl font-bold text-mult-text">Nossos serviços</h3>
          <p className="mt-3 max-w-2xl text-pretty text-foreground">
            Normas regulamentadoras, treinamentos presenciais e EAD com foco em campo e conformidade.
          </p>
          <div className="mt-10 columns-1 gap-5 sm:columns-2 xl:columns-3">
            {services.map((service, i) => (
              <article
                key={service.id}
                className={`mb-5 break-inside-avoid rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                  i % 4 === 0
                    ? "bg-white ring-1 ring-mult/20"
                    : i % 4 === 1
                      ? "bg-gradient-to-br from-white to-mult-light/50 ring-1 ring-mult/15"
                      : i % 4 === 2
                        ? "border-l-4 border-mult bg-white shadow-md"
                        : "bg-white/90 backdrop-blur-sm ring-2 ring-mult/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-mult p-2.5 shadow-md shadow-mult/25">
                    <service.icon className="h-5 w-5 text-white" />
                  </div>
                  <h4 className="font-semibold text-mult-text">{service.title}</h4>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground">{service.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* EAD — bloco horizontal com imagem */}
        <div className="mt-20 overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-mult/20">
          <div className="grid lg:grid-cols-2 lg:items-stretch">
            <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden lg:aspect-auto lg:min-h-[320px]">
              <Image
                src={IMG.ead}
                alt="Profissionais em treinamento a distância e gestão corporativa de aprendizado"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-mult-text/55 to-transparent lg:from-mult-text/40" />
              <div className="absolute bottom-6 left-6 right-6 lg:bottom-10 lg:left-10 lg:right-auto lg:max-w-sm">
                <p className="text-lg font-bold text-white">Aprendizado com rastreio real</p>
                <p className="mt-2 text-sm leading-relaxed text-white">
                  Controle de presença, atenção e progresso — sem atalhos que comprometam a
                  certificação.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-mult/10 p-3">
                  <Zap className="h-7 w-7 text-mult" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-mult-text">Plataforma EAD</h3>
                  <p className="text-sm text-foreground">Sistema moderno com controle anti-fraude</p>
                </div>
              </div>
              <p className="mt-6 leading-relaxed text-foreground">
                Sistema moderno com controle de presença e atenção do aluno, garantindo aprendizado
                real e sem fraudes. Aulas curtas e objetivas com suporte especializado.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {eadFeatures.map((feature) => (
                  <div
                    key={feature.label}
                    className="flex items-center gap-3 rounded-xl border border-mult/15 bg-mult-soft/50 p-4"
                  >
                    <feature.icon className="h-5 w-5 shrink-0 text-mult" />
                    <span className="text-sm font-medium text-mult-text">{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Diferenciais — faixa em lista horizontal no desktop */}
        <div className="mt-20 rounded-3xl border border-mult/20 bg-gradient-to-br from-white via-mult-light/30 to-white p-8 lg:p-10">
          <h3 className="text-xl font-bold text-mult-text">Diferenciais</h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {differentials.map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl bg-white/80 p-4 ring-1 ring-mult/10">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mult" />
                <span className="text-sm leading-relaxed text-foreground">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <ContactAccordion
          companyName="Grupo Mult"
          contactInfo={{
            phone: "(16) 3041-5908",
            phoneLink: "tel:+551630415908",
            whatsapp: "https://wa.me/551630415908",
            email: "contato@grupomult.com.br",
            address: "Rua Maria Helena Farias, 193 - Sertaozinho/SP",
          }}
          colorClass="bg-mult"
          textColorClass="text-white"
          borderColorClass="border-mult/30"
        />
      </div>
    </section>
  )
}
