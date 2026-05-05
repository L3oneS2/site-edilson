"use client"

import { useState } from "react"
import { ChevronDown, Phone, Mail, MapPin, MessageCircle } from "lucide-react"

interface ContactInfo {
  phone?: string
  phoneLink?: string
  whatsapp?: string
  email?: string
  instagram?: string
  instagramHandle?: string
  address?: string
}

interface ContactAccordionProps {
  companyName: string
  contactInfo: ContactInfo
  colorClass: string
  textColorClass: string
  borderColorClass?: string
}

export function ContactAccordion({
  companyName,
  contactInfo,
  colorClass,
  textColorClass,
  borderColorClass = "border-border/30",
}: ContactAccordionProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={`mt-10 overflow-hidden rounded-2xl border-2 bg-white shadow-lg ${borderColorClass}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full items-center justify-between p-6 transition-all ${colorClass} hover:opacity-95`}
      >
        <div className="flex items-center gap-3">
          <Phone className={`h-5 w-5 ${textColorClass}`} />
          <span className={`text-lg font-semibold ${textColorClass}`}>Contato — {companyName}</span>
        </div>
        <ChevronDown
          className={`h-5 w-5 transition-transform duration-300 ${textColorClass} ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-border/20 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {contactInfo.phone && (
                <a
                  href={contactInfo.phoneLink || `tel:${contactInfo.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-3 rounded-xl border-2 border-border/20 bg-section-light p-4 transition-all hover:border-primary/30 hover:shadow-md"
                >
                  <div className={`rounded-lg p-2.5 ${colorClass}`}>
                    <Phone className={`h-4 w-4 ${textColorClass}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Telefone</p>
                    <p className="font-semibold text-foreground">{contactInfo.phone}</p>
                  </div>
                </a>
              )}

              {contactInfo.whatsapp && (
                <a
                  href={contactInfo.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border-2 border-border/20 bg-section-light p-4 transition-all hover:border-green-500/30 hover:shadow-md"
                >
                  <div className="rounded-lg bg-green-600 p-2.5">
                    <MessageCircle className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">WhatsApp</p>
                    <p className="font-semibold text-foreground">Conversa pelo aplicativo</p>
                  </div>
                </a>
              )}

              {contactInfo.email && (
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 rounded-xl border-2 border-border/20 bg-section-light p-4 transition-all hover:border-primary/30 hover:shadow-md sm:col-span-2"
                >
                  <div className={`rounded-lg p-2.5 ${colorClass}`}>
                    <Mail className={`h-4 w-4 ${textColorClass}`} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">E-mail</p>
                    <p className="break-all font-semibold text-foreground text-sm">{contactInfo.email}</p>
                  </div>
                </a>
              )}

              {contactInfo.address && (
                <div className="flex items-center gap-3 rounded-xl border-2 border-border/20 bg-section-light p-4 sm:col-span-2">
                  <div className={`rounded-lg p-2.5 ${colorClass}`}>
                    <MapPin className={`h-4 w-4 ${textColorClass}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Endereço</p>
                    <p className="font-semibold text-foreground">{contactInfo.address}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
