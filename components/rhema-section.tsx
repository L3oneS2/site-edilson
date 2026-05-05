"use client"

import Image from "next/image"
import {
  Users,
  Brain,
  Heart,
  MessageCircle,
  Headphones,
  CheckCircle2,
  Sparkles,
  UsersRound,
  Presentation,
  Quote,
  Search,
  Wrench,
  Rocket,
  LineChart,
} from "lucide-react"
import { ContactAccordion } from "./contact-accordion"

const IMG = {
  hero: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80&auto=format&fit=crop",
  side: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1000&q=80&auto=format&fit=crop",
  leadership: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=80&auto=format&fit=crop",
  workshop: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&q=80&auto=format&fit=crop",
  methodology: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&q=80&auto=format&fit=crop",
  facilitator: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80&auto=format&fit=crop",
} as const

const services = [
  {
    id: "lideranca",
    icon: Users,
    title: "Liderança",
    description:
      "Desenvolvimento de líderes que inspiram e geram resultados. Formação de gestores conscientes com foco em alta performance.",
  },
  {
    id: "interpessoal",
    icon: Heart,
    title: "Inteligência interpessoal",
    description:
      "Melhoria das relações dentro das equipes, construção de confiança e fortalecimento da colaboração.",
  },
  {
    id: "emocional",
    icon: Brain,
    title: "Inteligência emocional",
    description:
      "Controle emocional no ambiente de trabalho, gestão de pressão, estresse e resolução de conflitos.",
  },
  {
    id: "comunicacao",
    icon: MessageCircle,
    title: "Comunicação eficaz",
    description:
      "Garantir que ideias sejam compreendidas com clareza: oratória, apresentações e alinhamento interno.",
  },
  {
    id: "atendimento",
    icon: Headphones,
    title: "Atendimento ao Cliente",
    description:
      "Transformar clientes em fãs, por meio de experiências excepcionais, fidelização e conexões genuínas.",
  },
  {
    id: "equipes",
    icon: UsersRound,
    title: "Desenvolvimento de Equipes",
    description:
      "Formação de times de alta performance, engajamento coletivo e cultura de excelência.",
  },
  {
    id: "palestras",
    icon: Presentation,
    title: "Palestras e Workshops",
    description:
      "Treinamentos personalizados, eventos corporativos e programas sob medida para sua organização.",
  },
]

const targetAudience = [
  "Equipes desmotivadas ou estagnadas",
  "Falta de liderança efetiva",
  "Baixo engajamento dos colaboradores",
  "Pessoas com potencial não explorado",
]

const methodologySteps = [
  {
    step: 1,
    title: "Diagnóstico da equipe",
    description: "Análise do cenário atual e identificação de melhorias.",
    icon: Search,
  },
  {
    step: 2,
    title: "Desenvolvimento personalizado",
    description: "Treinamentos adaptados à empresa.",
    icon: Wrench,
  },
  {
    step: 3,
    title: "Aplicação prática",
    description: "Execução com foco em transformação real.",
    icon: Rocket,
  },
  {
    step: 4,
    title: "Acompanhamento",
    description: "Monitoramento e evolução contínua.",
    icon: LineChart,
  },
]

export function RhemaSection() {
  return (
    <section id="rhema" className="relative overflow-hidden bg-rhema-soft py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-rhema/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-white/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro: imagem à esquerda (variação em relação ao padrão anterior) */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-3xl shadow-2xl shadow-rhema/15 ring-1 ring-rhema/20">
              <Image
                src={IMG.hero}
                alt="Equipe em consultoria empresarial e desenvolvimento organizacional"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-rhema/35 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden w-2/5 sm:block lg:-right-8">
              <div className="relative aspect-square overflow-hidden rounded-2xl border-4 border-white shadow-xl">
                <Image
                  src={IMG.side}
                  alt="Colaboração em ambiente corporativo"
                  fill
                  className="object-cover object-center"
                  sizes="200px"
                />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-rhema/35 bg-white px-4 py-2 text-sm font-semibold text-rhema-text shadow-sm">
              <Users className="h-4 w-4 text-rhema" />
              Desenvolvimento humano
            </div>
            <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-rhema-text sm:text-4xl lg:text-5xl">
              Rhema Consultoria
            </h2>
            <p className="mt-4 text-xl font-medium text-rhema">
              &ldquo;Extraindo tesouros, ativando líderes, transformando equipes.&rdquo;
            </p>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-foreground">
              Empresa focada no desenvolvimento humano dentro das organizações, ajudando equipes a
              desbloquear seu potencial, fortalecer lideranças e melhorar a comunicação. Atua com
              treinamentos, palestras e programas personalizados com alto impacto prático.
            </p>
          </div>
        </div>

        {/* Destaque institucional */}
        <div className="mt-20 rounded-3xl border border-rhema/25 bg-white p-8 shadow-lg lg:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <Quote className="h-12 w-12 shrink-0 text-rhema" aria-hidden />
            <div>
              <p className="text-pretty text-xl font-medium leading-relaxed text-foreground md:text-2xl">
                O maior desperdício do mundo não é material, é humano. Dentro de cada pessoa existe
                um potencial que muitas vezes nunca é ativado.
              </p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-rhema">
                Linha institucional Rhema
              </p>
            </div>
          </div>
        </div>

        {/* Serviços — cartões variados, texto sempre visível */}
        <div className="mt-24">
          <h3 className="max-w-xl text-3xl font-bold text-rhema-text">Nossos serviços</h3>
          <p className="mt-3 max-w-2xl text-pretty text-base text-foreground">
            Programas alinhados ao contexto da sua empresa, com linguagem clara e aplicação imediata.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, i) => {
              const stripe = i % 3 === 0
              const panel = i % 3 === 1
              return (
                <article
                  key={service.id}
                  className={`group flex flex-col rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                    stripe
                      ? "border-l-4 border-rhema bg-white shadow-md"
                      : panel
                        ? "bg-white ring-1 ring-rhema/20"
                        : "bg-gradient-to-br from-white to-rhema-light/40 ring-1 ring-rhema/15"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-rhema p-3 shadow-md shadow-rhema/20 transition group-hover:scale-105">
                      <service.icon className="h-5 w-5 text-white" />
                    </div>
                    <h4 className="pt-1 text-lg font-semibold text-rhema-text">{service.title}</h4>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-foreground">{service.description}</p>
                </article>
              )
            })}
          </div>
        </div>

        {/* Imagens + público-alvo */}
        <div className="mt-24 grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-2xl shadow-xl ring-1 ring-rhema/15">
              <Image
                src={IMG.leadership}
                alt="Sessão de desenvolvimento de líderes e gestão de equipes"
                fill
                className="object-cover object-center transition duration-500 hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-2xl shadow-lg ring-1 ring-rhema/10">
              <Image
                src={IMG.workshop}
                alt="Workshop corporativo de capacitação"
                fill
                className="object-cover object-center transition duration-500 hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-rhema/20 bg-white p-8 shadow-lg lg:p-10 lg:pl-14">
              <h3 className="text-2xl font-bold text-rhema-text">Para quem é ideal</h3>
              <ul className="mt-8 space-y-5">
                {targetAudience.map((item) => (
                  <li key={item} className="flex gap-4">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-rhema" />
                    <span className="text-base leading-relaxed text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Facilitador — layout horizontal destacado */}
        <div className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-r from-rhema to-rhema-text text-white shadow-2xl shadow-rhema/25">
          <div className="grid md:grid-cols-[auto_1fr] md:items-center">
            <div className="relative hidden h-full min-h-[200px] w-full md:block md:w-56 lg:w-72">
              <Image
                src={IMG.facilitator}
                alt="Facilitação e apresentação em ambiente corporativo"
                fill
                className="object-cover object-center"
                sizes="280px"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-rhema/90 md:via-transparent" />
            </div>
            <div className="flex flex-col gap-4 p-8 md:flex-row md:items-center md:gap-8 md:p-10">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Sparkles className="h-10 w-10 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Nelson Augusto</h3>
                <p className="mt-1 font-semibold text-rhema-light">Facilitador</p>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-white">
                  Especialista em desenvolvimento humano e liderança, focado em transformar equipes e
                  ativar potencial nas organizações.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Metodologia (substitui depoimentos) */}
        <div className="mt-24">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-rhema">
                Como trabalhamos
              </p>
              <h3 className="mt-2 text-3xl font-bold text-rhema-text">Metodologia</h3>
              <p className="mt-3 max-w-xl text-pretty text-foreground">
                Um fluxo claro, do diagnostico ao acompanhamento, para garantir que cada etapa gere
                resultado na prática.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div className="relative">
              <div className="relative aspect-[4/3] w-full min-h-0 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-rhema/20">
                <Image
                  src={IMG.methodology}
                  alt="Reunião de planejamento e alinhamento de equipe"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rhema-text/50 via-transparent to-transparent" />
              </div>
              <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-white/40 bg-white/95 p-4 shadow-xl backdrop-blur-sm md:left-auto md:right-8 md:w-64">
                <p className="text-sm font-semibold text-rhema-text">Compromisso com resultado</p>
                <p className="mt-1 text-xs leading-relaxed text-foreground">
                  Processos transparentes e entregas alinhadas aos objetivos da sua empresa.
                </p>
              </div>
            </div>

            <ol className="space-y-5">
              {methodologySteps.map((item, idx) => (
                <li
                  key={item.step}
                  className={`flex gap-5 rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md ${
                    idx % 2 === 0 ? "border-rhema/25" : "border-rhema/10 ring-1 ring-rhema/10"
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rhema text-lg font-bold text-white">
                    {item.step}
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <div className="flex items-center gap-2">
                      <item.icon className="h-4 w-4 text-rhema" aria-hidden />
                      <h4 className="font-semibold text-rhema-text">{item.title}</h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-2xl font-bold text-rhema-text">Vamos extrair esse tesouro juntos?</p>
        </div>

        <ContactAccordion
          companyName="Rhema"
          contactInfo={{
            phone: "(16) 98149-4000",
            phoneLink: "tel:+5516981494000",
            whatsapp: "https://wa.me/5516981494000",
            email: "rhema.consultoria@hotmail.com",
          }}
          colorClass="bg-rhema"
          textColorClass="text-white"
          borderColorClass="border-rhema/30"
        />
      </div>
    </section>
  )
}
