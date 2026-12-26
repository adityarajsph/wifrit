import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles, Star, Zap, TrendingUp, Shield } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { SERVICES, PROJECTS, TESTIMONIALS, PROCESS, FAQS } from "@/lib/data";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "IT Solutions – Turning Business Challenges Into Digital Solutions | WIFRIT",
  description:
    "From custom software and web development to AI-powered solutions, Wifrit helps businesses turn ideas into practical digital products and smarter workflows.",
  keywords: [
    "IT Solutions",
    "Custom Software Development",
    "Web Development",
    "AI Integration",
    "E-commerce Development",
    "Digital Transformation",
    "WIFRIT",
  ],
};

export default function ITSolutionsPage() {
  // Filter services relevant to IT Solutions
  const itServices = SERVICES.slice(0, 4);
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="it-solutions-page">
      {/* 02. HERO SECTION - Premium Modern Design */}
      <section className="hero-it-solutions relative overflow-hidden pt-28 sm:pt-32 pb-20 sm:pb-28">
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#f0f4ff] via-white to-[#fef3f8]" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-brand/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(37, 99, 235, 0.3) 1px, transparent 1px)`,
          backgroundSize: '64px 64px'
        }} />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-brand/10 to-purple-500/10 border border-brand/20 backdrop-blur-sm mb-6 sm:mb-8">
                <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold bg-gradient-to-r from-brand to-purple-600 bg-clip-text text-transparent">
                  YOUR TECHNOLOGY PARTNER FOR BUSINESS GROWTH
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-display font-800 text-[2.5rem] sm:text-6xl lg:text-7xl text-ink-950 tracking-tight leading-[1.1] mb-6 sm:mb-8">
                Turning Business Challenges Into{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-brand to-purple-600 bg-clip-text text-transparent">
                    Digital Solutions
                  </span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 300 12" fill="none">
                    <path d="M2 10C50 5 100 2 150 5C200 8 250 10 298 7" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#9333ea" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto mb-10 sm:mb-12">
                From custom software and web development to AI-powered solutions, Wifrit helps businesses turn ideas into practical digital products and smarter workflows.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 sm:mb-16">
                <Link
                  href="#enquiry"
                  className="group relative px-8 py-4 rounded-2xl font-semibold text-base bg-gradient-to-r from-brand to-brand-700 text-white shadow-lg shadow-brand/25 hover:shadow-xl hover:shadow-brand/30 transition-all inline-flex items-center gap-2 overflow-hidden"
                >
                  <span className="relative z-10">Discuss Your Project</span>
                  <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-700 to-brand opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <Link
                  href="#services"
                  className="group px-8 py-4 rounded-2xl font-semibold text-base bg-white text-ink-950 border-2 border-slate-200 hover:border-brand hover:bg-brand/5 transition-all inline-flex items-center gap-2"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            {/* Trust indicators */}
            <Reveal delay={0.4}>
              <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-sm">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-brand to-purple-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-600 font-medium">Trusted by 10+ businesses</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Zap className="w-5 h-5 text-brand" />
                  <span className="font-semibold text-ink-950">Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <Shield className="w-5 h-5 text-brand" />
                  <span className="font-semibold text-ink-950">100% Secure</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03. ENQUIRY FORM - Premium Card Design */}
      <section id="enquiry" className="py-20 sm:py-28 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <div className="inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-semibold mb-4">
                GET STARTED
              </div>
              <h2 className="font-display font-800 text-3xl sm:text-5xl text-ink-950 tracking-tight mb-5">
                Let&apos;s Discuss Your Project
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
                Tell us a little about your business. Our team will connect with you to understand your requirements.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-12">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04. OUR SERVICES - Modern Grid Layout */}
      <section id="services" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-purple-100 text-purple-600 text-xs font-semibold mb-4">
                WHAT WE DO
              </div>
              <h2 className="font-display font-800 text-3xl sm:text-5xl text-ink-950 tracking-tight mb-5">
                Technology Solutions Designed
                <br className="hidden sm:block" /> Around Your Business
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Comprehensive IT services tailored to accelerate your digital transformation
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {itServices.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08}>
                <div className="group relative bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-2xl p-7 hover:shadow-2xl hover:shadow-brand/10 hover:-translate-y-2 hover:border-brand/30 transition-all duration-300">
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand to-brand-700 flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-brand/25">
                      <Icon name={service.icon} className="w-7 h-7" />
                    </div>
                    <h3 className="font-display font-700 text-xl text-ink-950 mb-3 leading-snug group-hover:text-brand transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {service.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700 group-hover:bg-brand/10 group-hover:text-brand transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <div className="text-center mt-12">
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-brand hover:text-white text-ink-950 font-semibold transition-all"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 05. WHY WIFRIT - Premium Cards */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-600 text-xs font-semibold mb-4">
                WHY CHOOSE US
              </div>
              <h2 className="font-display font-800 text-3xl sm:text-5xl text-ink-950 tracking-tight mb-5">
                More Than Development.
                <br className="hidden sm:block" /> A Technology Partner.
              </h2>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "target",
                title: "Business-First Approach",
                description: "Every technical decision is tied to measurable business outcomes that matter to you.",
                color: "from-blue-500 to-blue-600",
                bgColor: "bg-blue-50"
              },
              {
                icon: "layers",
                title: "Tailored Solutions",
                description: "Custom-built systems designed around your unique workflows and requirements.",
                color: "from-purple-500 to-purple-600",
                bgColor: "bg-purple-50"
              },
              {
                icon: "cpu",
                title: "Modern Technologies",
                description: "We build on current, well-supported tools that scale with your business growth.",
                color: "from-emerald-500 to-emerald-600",
                bgColor: "bg-emerald-50"
              },
              {
                icon: "handshake",
                title: "Ongoing Support",
                description: "Long-term partnership with continued support, iteration and scaling after launch.",
                color: "from-orange-500 to-orange-600",
                bgColor: "bg-orange-50"
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="group bg-white border border-slate-200 rounded-2xl p-7 hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon name={item.icon} className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-700 text-lg text-ink-950 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06. OUR WORK / PORTFOLIO - Stunning Showcase */}
      <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-600 text-xs font-semibold mb-4">
                OUR PORTFOLIO
              </div>
              <h2 className="font-display font-800 text-3xl sm:text-5xl text-ink-950 tracking-tight mb-5">
                Ideas We&apos;ve Turned Into
                <br className="hidden sm:block" /> Digital Experiences
              </h2>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => {
              // Map project slugs to their screenshot filenames
              const projectImages: Record<string, string> = {
                'edumiles': '/edumiles.png',
                'manpower-gateway': '/manpower.png',
                'zenixu': '/zenixu.png'
              };
              
              const imageSrc = projectImages[project.slug] || '';

              return (
                <Reveal key={project.slug} delay={index * 0.1}>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group block"
                  >
                    <div className="relative overflow-hidden rounded-3xl mb-6 aspect-[4/3] bg-slate-100 shadow-lg shadow-slate-200/50 group-hover:shadow-2xl group-hover:shadow-slate-300/50 transition-all duration-500">
                      {imageSrc ? (
                        <>
                          {/* Project Screenshot */}
                          <Image
                            src={imageSrc}
                            alt={`${project.title} Screenshot`}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                            priority={index === 0}
                          />
                          {/* Gradient overlay on hover for better text readability */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                        </>
                      ) : (
                        <>
                          {/* Fallback gradient if image not found */}
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${project.color} group-hover:scale-110 transition-transform duration-700`}
                          />
                          <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-500" />
                        </>
                      )}
                      
                      {/* Content overlay */}
                      <div className="absolute inset-0 flex flex-col items-start justify-end p-6 text-left">
                        <div className="w-12 h-12 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-brand transition-all shadow-lg">
                          <TrendingUp className="w-6 h-6 text-brand group-hover:text-white transition-colors" />
                        </div>
                        <h3 className="font-display font-800 text-2xl text-white drop-shadow-lg mb-2">
                          {project.title}
                        </h3>
                        <p className="text-xs font-semibold text-white/90 uppercase tracking-wider">
                          {project.cat}
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-3 px-2">
                      <h4 className="font-display font-700 text-xl text-ink-950 group-hover:text-brand transition-colors leading-snug">
                        {project.title}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {project.desc}
                      </p>
                      <div className="flex items-center gap-2 text-brand font-semibold text-sm pt-2">
                        <span>View Case Study</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.4}>
            <div className="text-center mt-14">
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-brand to-purple-600 text-white font-semibold shadow-lg shadow-brand/25 hover:shadow-xl hover:shadow-brand/35 transition-all"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 07. OUR PROCESS - Timeline Design */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-slate-50 via-white to-blue-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold mb-4">
                HOW WE WORK
              </div>
              <h2 className="font-display font-800 text-3xl sm:text-5xl text-ink-950 tracking-tight mb-5">
                From First Conversation
                <br className="hidden sm:block" /> to Final Delivery
              </h2>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connection line for desktop */}
            <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-brand/20 via-brand to-brand/20" />
            
            {PROCESS.slice(0, 4).map((step, index) => (
              <Reveal key={step.n} delay={index * 0.08}>
                <div className="relative group">
                  {/* Number badge */}
                  <div className="relative z-10 w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand to-purple-600 flex items-center justify-center text-white font-800 text-2xl shadow-lg shadow-brand/25 group-hover:scale-110 group-hover:rotate-3 transition-all">
                    {step.n}
                  </div>
                  
                  <div className="text-center">
                    <h3 className="font-display font-700 text-xl text-ink-950 mb-3 group-hover:text-brand transition-colors">
                      {step.t}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.d}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 08. TESTIMONIALS / TRUST - Modern Cards with Quotes */}
      <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-600 text-xs font-semibold mb-4">
                CLIENT TESTIMONIALS
              </div>
              <h2 className="font-display font-800 text-3xl sm:text-5xl text-ink-950 tracking-tight mb-5">
                What Our Clients Say
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with us.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <Reveal key={testimonial.name} delay={index * 0.1}>
                <div className="relative group bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-3xl p-8 hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300">
                  {/* Quote mark decoration */}
                  <div className="absolute top-6 right-6 text-6xl font-serif text-brand/10 leading-none">
                    &ldquo;
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-1 mb-5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    
                    <p className="text-base text-slate-700 leading-relaxed mb-8 italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    
                    <div className="flex items-center gap-4 pt-6 border-t border-slate-200">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand to-purple-600 flex items-center justify-center text-white font-700 text-sm shadow-lg">
                        {testimonial.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-ink-950">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-slate-600">
                          {testimonial.role} · {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 09. FAQ - Elegant Accordion */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-600 text-xs font-semibold mb-4">
                FAQ
              </div>
              <h2 className="font-display font-800 text-3xl sm:text-5xl text-ink-950 tracking-tight mb-5">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-slate-600">
                Everything you need to know about working with us
              </p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <Reveal key={faq.q} delay={index * 0.05}>
                <details className="group bg-white border-2 border-slate-200 rounded-2xl overflow-hidden hover:border-brand/30 transition-all">
                  <summary className="flex items-start justify-between gap-4 p-6 cursor-pointer list-none hover:bg-slate-50 transition-colors">
                    <span className="font-semibold text-lg text-ink-950 flex-1">
                      {faq.q}
                    </span>
                    <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center shrink-0 group-open:bg-brand group-open:text-white transition-all">
                      <svg className="w-4 h-4 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </summary>
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-base text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="mt-12 text-center p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
              <p className="text-slate-700 mb-4">
                Still have questions? We&apos;re here to help.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand text-white font-semibold hover:bg-brand-700 transition-colors"
              >
                <span>Contact Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. FINAL CTA - Premium Dark Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: '64px 64px'
        }} />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white text-xs font-semibold mb-8">
              <Sparkles className="w-4 h-4" />
              <span>READY TO GET STARTED?</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display font-800 text-4xl sm:text-6xl text-white tracking-tight mb-6 leading-tight">
              Have an Idea?
              <br className="hidden sm:block" />
              Let&apos;s Make It Happen.
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto">
              Tell us what you&apos;re looking to build. Let&apos;s discuss the right technology solution for your business.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="#enquiry"
                className="group px-8 py-4 rounded-2xl font-semibold text-base bg-white text-ink-950 shadow-2xl shadow-black/20 hover:bg-slate-100 transition-all inline-flex items-center gap-2"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/portfolio"
                className="group px-8 py-4 rounded-2xl font-semibold text-base bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all inline-flex items-center gap-2"
              >
                <span>View Our Work</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="flex items-center justify-center gap-8 mt-12 pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="text-3xl font-800 text-white mb-1">10+</div>
                <div className="text-sm text-slate-400">Projects Delivered</div>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <div className="text-3xl font-800 text-white mb-1">100%</div>
                <div className="text-sm text-slate-400">Client Satisfaction</div>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <div className="text-3xl font-800 text-white mb-1">24/7</div>
                <div className="text-sm text-slate-400">Support Available</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. FOOTER - Already handled by layout Footer */}
    </div>
  );
}
