"use client"

import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast, Toaster } from "sonner"
import * as z from "zod"
import { profile } from "@/data/profile"

// ── Phone mask (BR) ───────────────────────────────────────────────
function maskPhone(value: string) {
  const n = value.replace(/\D/g, "").slice(0, 11)
  if (n.length <= 2) return n.length ? `(${n}` : ""
  if (n.length <= 10)
    return n.replace(/^(\d{2})(\d{0,4})(\d{0,4})$/, (_, d, f, l) => `(${d}) ${f}${l ? `-${l}` : ""}`)
  return n.replace(/^(\d{2})(\d{5})(\d{0,4})$/, (_, d, f, l) => `(${d}) ${f}${l ? `-${l}` : ""}`)
}

// ── Icons ─────────────────────────────────────────────────────────
function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 750 850" fill="currentColor" {...props}>
      <path d="M165 90q0 35-21 59t-62 24q-37 0-59-24T0 95q0-35 23-61T83 8t60 24t22 58M0 750h165V214H0zm560-528q-32 0-57 8t-45 21t-33 27t-21 27h-4l-9-70H243q0 34 2 74t2 86v355h165V457q0-12 1-22t3-19q4-11 11-23t16-21t22-16t29-6q44 0 64 32t19 83v285h165V445q0-57-14-99t-38-70t-58-41t-72-13"/>
    </svg>
  )
}

function EmailIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 750 750" fill="currentColor" {...props}>
      <path d="M695 1q20 0 33 13t13 33v464q0 19-13 32t-33 14H46q-19 0-32-14T0 511V47q0-19 14-33T46 1zm-53 97q2-1 2-3t-3-1H101q-2 0-3 1t1 3l259 172q13 10 25 0z"/>
    </svg>
  )
}

// ── Zod schema ────────────────────────────────────────────────────
function makeSchema(locale: string) {
  const isEn = locale === "en"
  return z.object({
    name: z
      .string()
      .min(3, isEn ? "Please enter your full name." : "Informe seu nome completo.")
      .max(100, isEn ? "Name too long." : "Nome muito longo."),
    email: z
      .string()
      .min(1, isEn ? "Please enter your email." : "Informe seu e-mail.")
      .email(isEn ? "Enter a valid email." : "Informe um e-mail válido."),
    phone: z
      .string()
      .refine(
        (v) => { const n = v.replace(/\D/g, ""); return n.length === 10 || n.length === 11 },
        isEn ? "Enter a valid phone number with area code." : "Informe um telefone válido com DDD."
      ),
    message: z
      .string()
      .min(10, isEn ? "Message must be at least 10 characters." : "A mensagem deve ter pelo menos 10 caracteres.")
      .max(500, isEn ? "Message must be at most 500 characters." : "A mensagem deve ter no máximo 500 caracteres."),
  })
}

type FormData = {
  name: string
  email: string
  phone: string
  message: string
}

// ── Shared input styles ───────────────────────────────────────────
const inputCls = [
  "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500",
  "focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/60",
  "aria-[invalid=true]:border-red-500/60 aria-[invalid=true]:ring-red-500/20",
  "transition-colors",
].join(" ")

// ── Component ─────────────────────────────────────────────────────
export function ContactForm({ locale }: { locale: string }) {
  const isEn = locale === "en"
  const schema = makeSchema(locale)

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", message: "" },
  })

  function onSubmit(data: FormData) {
    console.log({ ...data, phone: data.phone.replace(/\D/g, "") })
    toast.success(isEn ? "Message sent!" : "Mensagem enviada!", {
      description: isEn
        ? "I'll get back to you soon."
        : "Entrarei em contato em breve.",
      position: "bottom-right",
    })
    form.reset()
  }

  return (
    <>
      <Toaster theme="dark" />
      <div className="w-full max-w-lg">
        {/* Form card */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8 mb-8">
          <h2 className="text-lg font-semibold text-zinc-100 mb-1">
            {isEn ? "Send a message" : "Envie uma mensagem"}
          </h2>
          <p className="text-zinc-500 text-sm mb-6">
            {isEn
              ? "Fill in the fields below and I'll be in touch."
              : "Preencha os campos abaixo e entrarei em contato."}
          </p>

          <form id="contact-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

            {/* Name */}
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-zinc-400 mb-1.5">
                    {isEn ? "Name" : "Nome"}
                  </label>
                  <input
                    {...field}
                    id="name"
                    placeholder={isEn ? "Your full name" : "Seu nome completo"}
                    autoComplete="name"
                    aria-invalid={fieldState.invalid}
                    className={inputCls}
                  />
                  {fieldState.error && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            {/* Email */}
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-zinc-400 mb-1.5">
                    {isEn ? "Email" : "E-mail"}
                  </label>
                  <input
                    {...field}
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    autoComplete="email"
                    aria-invalid={fieldState.invalid}
                    className={inputCls}
                  />
                  {fieldState.error && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            {/* Phone */}
            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <label htmlFor="phone" className="block text-xs font-medium text-zinc-400 mb-1.5">
                    {isEn ? "Phone" : "Telefone"}
                  </label>
                  <input
                    {...field}
                    id="phone"
                    type="tel"
                    placeholder="(00) 00000-0000"
                    autoComplete="tel"
                    maxLength={15}
                    onChange={(e) => field.onChange(maskPhone(e.target.value))}
                    aria-invalid={fieldState.invalid}
                    className={inputCls}
                  />
                  {fieldState.error && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldState.error.message}</p>
                  )}
                </div>
              )}
            />

            {/* Message */}
            <Controller
              name="message"
              control={form.control}
              render={({ field, fieldState }) => (
                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-zinc-400 mb-1.5">
                    {isEn ? "Message" : "Mensagem"}
                  </label>
                  <textarea
                    {...field}
                    id="message"
                    placeholder={isEn ? "Type your message…" : "Digite sua mensagem…"}
                    rows={5}
                    maxLength={500}
                    aria-invalid={fieldState.invalid}
                    className={`${inputCls} resize-none`}
                  />
                  <div className="flex justify-between items-center mt-1">
                    {fieldState.error
                      ? <p className="text-xs text-red-400">{fieldState.error.message}</p>
                      : <span />}
                    <span className="text-xs text-zinc-600 ml-auto">{field.value.length}/500</span>
                  </div>
                </div>
              )}
            />
          </form>

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={() => form.reset()}
              className="px-4 py-2 rounded-lg border border-zinc-700 text-sm text-zinc-400 hover:text-zinc-200 hover:border-zinc-600 transition-colors"
            >
              {isEn ? "Clear" : "Limpar"}
            </button>
            <button
              type="submit"
              form="contact-form"
              className="flex-1 px-5 py-2 rounded-lg bg-violet-500 hover:bg-violet-600 text-white text-sm font-medium transition-colors"
            >
              {isEn ? "Send message" : "Enviar mensagem"}
            </button>
          </div>
        </div>

        {/* Contact links */}
        <div className="space-y-3">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-3 px-5 py-3.5 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:border-violet-500/50 hover:bg-zinc-900 transition-colors group"
          >
            <EmailIcon className="text-zinc-500 group-hover:text-violet-400 transition-colors shrink-0" />
            <span className="text-zinc-300 group-hover:text-violet-400 transition-colors text-sm">{profile.email}</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-5 py-3.5 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:border-violet-500/50 hover:bg-zinc-900 transition-colors group"
          >
            <LinkedInIcon className="text-zinc-500 group-hover:text-violet-400 transition-colors shrink-0" />
            <span className="text-zinc-300 group-hover:text-violet-400 transition-colors text-sm">in/jairoroberto</span>
          </a>
        </div>
      </div>
    </>
  )
}
