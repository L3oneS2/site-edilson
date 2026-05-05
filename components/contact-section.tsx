"use client"

import Image from "next/image"
import { Users, Shield, HeartPulse, Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const STRIP_IMG = {
  consulting:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop",
  safety: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=80&auto=format&fit=crop",
  health: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80&auto=format&fit=crop",
} as const

const STRIP_ITEMS = [
  {
    src: STRIP_IMG.consulting,
    alt: "Equipe em reunião de consultoria empresarial",
    caption: "Consultoria empresarial",
  },
  {
    src: STRIP_IMG.safety,
    alt: "Profissional com EPI em ambiente industrial",
    caption: "Segurança do trabalho",
  },
  {
    src: STRIP_IMG.health,
    alt: "Contexto de medicina e saúde ocupacional",
    caption: "Saúde ocupacional",
  },
] as const

const companies = [
  {
    id: "rhema",
    name: "Rhema Consultoria",
    tagline: "Desenvolvimento humano e liderança",
    description: "Programas de desenvolvimento humano e liderança alinhados ao contexto da sua empresa.",
    icon: Users,
    iconContainer: "bg-rhema/12",
    iconColor: "text-rhema",
    accentBar: "bg-rhema",
    phone: "(16) 98149-4000",
    phoneLink: "tel:+5516981494000",
    whatsapp: "https://wa.me/5516981494000",
    email: "contato@rhema.com.br",
  },
  {
    id: "mult",
    name: "Grupo Mult",
    tagline: "Segurança do trabalho e treinamentos",
    description: "Consultoria em SST, treinamentos técnicos e conformidade para diversos setores.",
    icon: Shield,
    iconContainer: "bg-mult/12",
    iconColor: "text-mult",
    accentBar: "bg-mult",
    phone: "(16) 3041-5908",
    phoneLink: "tel:+551630415908",
    whatsapp: "https://wa.me/551630415908",
    email: "contato@grupomult.com.br",
  },
  {
    id: "gescon",
    name: "Gescon Ocupacional",
    tagline: "Saúde e gestão ocupacional",
    description: "Medicina do trabalho, segurança e gestão integrada para o ambiente corporativo.",
    icon: HeartPulse,
    iconContainer: "bg-gescon/12",
    iconColor: "text-gescon",
    accentBar: "bg-gescon",
    phone: "(16) 98231-9817",
    phoneLink: "tel:+5516982319817",
    whatsapp: "https://wa.me/5516982319817",
    email: "edilson.hsmocupacional@gmail.com",
  },
] as const

export function ContactSection() {
  return (
    <section
      id="contato"
      className="relative border-t border-border/80 bg-gradient-to-b from-section-light via-white to-section-light"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,oklch(0.55_0.18_250_/_0.08),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Contato</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.5rem]">
            Fale com a unidade ideal para o seu negócio
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cada empresa atua em uma linha de serviço. Escolha abaixo o canal direto para telefone, e-mail ou
            WhatsApp.
          </p>
        </header>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {STRIP_ITEMS.map((item) => (
            <figure key={item.caption} className="overflow-hidden rounded-2xl border border-border/80 bg-muted/30 shadow-sm ring-1 ring-border/40">
              <div className="relative aspect-[4/3] w-full min-h-0">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width:640px) 100vw, 33vw"
                />
              </div>
              <figcaption className="border-t border-border/60 bg-card px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:mt-14 lg:grid-cols-3 lg:gap-8">
          {companies.map((company) => (
            <article
              key={company.id}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/90 bg-card text-card-foreground shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className={`absolute left-0 top-0 h-full w-1 ${company.accentBar}`} aria-hidden />

              <div className="flex flex-1 flex-col p-6 sm:p-7 lg:p-8">
                <div className="flex gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${company.iconContainer}`}
                  >
                    <company.icon className={`h-6 w-6 ${company.iconColor}`} aria-hidden />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground">
                      {company.name}
                    </h3>
                    <p className={`mt-1 text-sm font-medium ${company.iconColor}`}>{company.tagline}</p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{company.description}</p>

                <div className="mt-6 flex flex-1 flex-col justify-end border-t border-border/70 pt-6">
                  <ul className="space-y-3.5" role="list">
                    <li>
                      <a
                        href={company.phoneLink}
                        className="flex items-start gap-3 rounded-lg text-sm text-foreground transition-colors hover:text-primary"
                      >
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-muted/40 ${company.iconColor}`}
                        >
                          <Phone className="h-4 w-4" aria-hidden />
                        </span>
                        <span className="min-w-0 pt-1.5">
                          <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                            Telefone
                          </span>
                          <span className="font-semibold tabular-nums">{company.phone}</span>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${company.email}`}
                        className="flex items-start gap-3 rounded-lg text-sm text-foreground transition-colors hover:text-primary"
                      >
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-muted/40 ${company.iconColor}`}
                        >
                          <Mail className="h-4 w-4" aria-hidden />
                        </span>
                        <span className="min-w-0 pt-1.5">
                          <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                            E-mail
                          </span>
                          <span className="break-all font-medium leading-snug">{company.email}</span>
                        </span>
                      </a>
                    </li>
                  </ul>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    <Button variant="outline" size="sm" className="w-full sm:flex-1" asChild>
                      <a href={company.phoneLink} className="inline-flex items-center justify-center gap-2">
                        Ligar agora
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden />
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className="w-full border-0 bg-emerald-600 text-white hover:bg-emerald-700 sm:flex-1"
                      asChild
                    >
                      <a
                        href={company.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                        WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
