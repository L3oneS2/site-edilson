"use client"

import { Users, Shield, HeartPulse, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"

const companies = [
  {
    name: "Rhema Consultoria",
    href: "#rhema",
    icon: Users,
    color: "text-rhema",
  },
  {
    name: "Grupo Mult",
    href: "#mult",
    icon: Shield,
    color: "text-mult",
  },
  {
    name: "Gescon Ocupacional",
    href: "#gescon",
    icon: HeartPulse,
    color: "text-gescon",
  },
]

const navLinks = [
  { href: "#home", label: "Início" },
  { href: "#rhema", label: "Rhema" },
  { href: "#mult", label: "Grupo Mult" },
  { href: "#gescon", label: "Gescon" },
  { href: "#contato", label: "Contato" },
]

export function Footer() {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="relative border-t border-white/10 bg-section-dark">
      {/* Back to top button */}
      <div className="absolute -top-5 left-1/2 -translate-x-1/2">
        <Button
          size="icon"
          className="h-10 w-10 rounded-full bg-gradient-to-r from-primary to-primary/90 text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all"
          onClick={() => handleScroll("#home")}
        >
          <ArrowUp className="h-4 w-4" />
        </Button>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                handleScroll("#home")
              }}
              className="flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
                <span className="text-lg font-bold text-white">GE</span>
              </div>
              <span className="text-lg font-bold text-white">
                Grupo Empresarial
              </span>
            </a>
            <p className="mt-4 text-sm text-white/75 leading-relaxed">
              Soluções integradas em desenvolvimento humano, segurança do
              trabalho e saúde ocupacional.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleScroll(link.href)
                    }}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Companies */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Empresas
            </h3>
            <ul className="mt-4 space-y-3">
              {companies.map((company) => (
                <li key={company.name}>
                  <a
                    href={company.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleScroll(company.href)
                    }}
                    className="flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
                  >
                    <company.icon className={`h-4 w-4 ${company.color}`} />
                    {company.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contato rápido
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href="tel:+5516981494000"
                className="block text-white/75 transition-colors hover:text-white"
              >
                <span className="font-medium text-rhema">Rhema:</span>{" "}
                (16) 98149-4000
              </a>
              <a
                href="tel:+551630415908"
                className="block text-white/75 transition-colors hover:text-white"
              >
                <span className="font-medium text-mult">Grupo Mult:</span>{" "}
                (16) 3041-5908
              </a>
              <a
                href="tel:+5516982319817"
                className="block text-white/75 transition-colors hover:text-white"
              >
                <span className="font-medium text-gescon">Gescon:</span>{" "}
                (16) 98231-9817
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-center text-sm text-white/70">
            {new Date().getFullYear()} Grupo Empresarial. Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
