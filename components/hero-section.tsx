"use client"

import { ArrowRight, Users, Shield, HeartPulse, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const IMG = {
  banner: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1400&q=80&auto=format&fit=crop",
  detail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80&auto=format&fit=crop",
} as const

const companies = [
  {
    id: "rhema",
    name: "Rhema Consultoria",
    tagline: "Desenvolvimento humano",
    description: "Extraindo tesouros, ativando líderes, transformando equipes",
    icon: Users,
    bgColor: "bg-rhema-soft",
    borderColor: "border-rhema/25 hover:border-rhema/50",
    iconBg: "bg-rhema",
    iconColor: "text-white",
    accentText: "text-rhema-text",
    shadowColor: "hover:shadow-rhema/20",
  },
  {
    id: "mult",
    name: "Grupo Mult",
    tagline: "Segurança do trabalho",
    description: "Mais de 15 anos capacitando profissionais e prevenindo riscos",
    icon: Shield,
    bgColor: "bg-mult-soft",
    borderColor: "border-mult/25 hover:border-mult/50",
    iconBg: "bg-mult",
    iconColor: "text-white",
    accentText: "text-mult-text",
    shadowColor: "hover:shadow-mult/20",
  },
  {
    id: "gescon",
    name: "Gescon Ocupacional",
    tagline: "Saúde ocupacional",
    description: "Medicina, segurança e gestão integrada para sua empresa",
    icon: HeartPulse,
    bgColor: "bg-gescon-soft",
    borderColor: "border-gescon/25 hover:border-gescon/50",
    iconBg: "bg-gescon",
    iconColor: "text-white",
    accentText: "text-gescon-text",
    shadowColor: "hover:shadow-gescon/20",
  },
]

export function HeroSection() {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-section-light via-white to-section-soft pt-20"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 top-24 h-80 w-80 rounded-full bg-rhema/10 blur-3xl" />
        <div className="absolute left-10 top-40 h-96 w-96 rounded-full bg-mult/10 blur-3xl" />
        <div className="absolute bottom-32 right-1/3 h-72 w-72 rounded-full bg-gescon/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-4 py-2 text-sm font-semibold text-primary shadow-sm">
            <Sparkles className="h-4 w-4" />
            Soluções empresariais integradas
          </div>
          <h1 className="mt-8 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Transformando empresas
            <span className="mt-3 block text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              <span className="text-rhema">com pessoas</span>
              <span className="text-foreground">, </span>
              <span className="text-mult">segurança</span>
              <span className="text-foreground"> e </span>
              <span className="text-gescon">saúde</span>
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
            Três empresas especializadas unidas pelo compromisso de desenvolver pessoas, garantir
            segurança e promover saúde no ambiente de trabalho.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-primary/90 px-8 text-white shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
              onClick={() => handleScroll("contato")}
            >
              Fale Conosco
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-border bg-white px-8 shadow-sm transition-colors hover:bg-section-light"
              onClick={() => handleScroll("rhema")}
            >
              Conheça nossas empresas
            </Button>
          </div>
        </div>

        {/* Faixa visual com imagens integradas */}
        <div className="relative mx-auto mt-16 max-w-5xl lg:mt-20">
          <div className="grid gap-4 md:grid-cols-5 md:items-stretch">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl shadow-xl ring-1 ring-border/50 md:col-span-3 md:aspect-auto md:min-h-[220px]">
              <Image
                src={IMG.banner}
                alt="Equipe corporativa em ambiente de trabalho colaborativo"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 60vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/20 via-transparent to-transparent" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-3xl shadow-lg ring-1 ring-border/50 md:col-span-2 md:aspect-auto">
              <Image
                src={IMG.detail}
                alt="Arquitetura corporativa moderna e ambiente de negócios"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mult-text/30 to-transparent" />
            </div>
          </div>
        </div>

        {/* Cartões — grade igual: mesma largura, altura e alinhamento interno */}
        <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-6">
          {companies.map((company, index) => (
            <button
              key={company.id}
              type="button"
              className={`group flex h-full min-h-0 flex-col rounded-3xl border-2 p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl lg:p-8 ${company.bgColor} ${company.borderColor} ${company.shadowColor}`}
              style={{ animationDelay: `${index * 80}ms` }}
              onClick={() => handleScroll(company.id)}
            >
              <div className={`inline-flex shrink-0 self-start rounded-2xl p-4 shadow-md ${company.iconBg}`}>
                <company.icon className={`h-8 w-8 ${company.iconColor}`} />
              </div>
              <h3 className={`mt-6 text-xl font-bold ${company.accentText}`}>{company.name}</h3>
              <p className="mt-1 text-sm font-semibold text-foreground">{company.tagline}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground">{company.description}</p>
              <div
                className={`mt-6 flex shrink-0 items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3 ${company.accentText}`}
              >
                Saiba mais
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-center gap-10 text-center sm:gap-14">
          <div>
            <span className="text-3xl font-bold text-foreground">15+</span>
            <p className="mt-1 text-sm text-foreground">Anos de experiência</p>
          </div>
          <div className="hidden h-10 w-px bg-border sm:block" />
          <div>
            <span className="text-3xl font-bold text-foreground">500+</span>
            <p className="mt-1 text-sm text-foreground">Empresas atendidas</p>
          </div>
          <div className="hidden h-10 w-px bg-border sm:block" />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-foreground">
          <span className="text-xs font-medium uppercase tracking-widest">Role para explorar</span>
          <div className="h-12 w-6 rounded-full border-2 border-foreground/25 p-1">
            <div className="h-2 w-full animate-bounce rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </section>
  )
}
