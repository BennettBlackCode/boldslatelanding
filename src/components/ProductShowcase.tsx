'use client';

import Image from 'next/image';
import Link from 'next/link';
import Container from './Container';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProductShowcase() {
  return (
    <section id="product" className="py-24 lg:py-32 bg-white">
      <Container>
        {/* Block 1: Text Left, Visual Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAF8F7] border border-[#E5E2E0] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#010100] animate-pulse mr-2" />
              <span className="text-xs font-bold text-[#010100] uppercase tracking-wider">Live</span>
            </div>
            <h2 className="text-[28px] md:text-[36px] lg:text-[44px] font-semibold text-[#010100] leading-[1.1] mb-6">
              1ClickWebsite.ai
            </h2>
            <p className="text-lg md:text-xl text-[#545555] font-light leading-relaxed mb-8">
              Your clients need websites. Building them shouldn&apos;t take weeks of back-and-forth. 1Click generates full WordPress sites — real pages, real SEO, real content — in minutes. Not mockups. Not templates. Done sites.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                'Full WordPress sites with SEO-optimized pages',
                'Custom content generated from business details',
                'Deploy to hosting in one step',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#545555] font-light text-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#010100] mt-2.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="https://1clickwebsite.ai/"
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#010100] text-white rounded-xl text-base font-medium hover:bg-[#010100]/90 transition-colors"
            >
              Try 1ClickWebsite.ai
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl bg-[#FAF8F7] border border-[#E5E2E0] overflow-hidden relative">
              <Image
                src="/1click-homepage.png"
                alt="1ClickWebsite.ai — launch SEO WordPress sites in minutes"
                fill
                className="object-cover object-top"
              />
            </div>
          </motion.div>
        </div>

        {/* Block 2: LocalProspects.ai — Visual Left, Text Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/3] rounded-2xl bg-[#FAF8F7] border border-[#E5E2E0] overflow-hidden relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F7] to-[#EDEAE8]" />
              <div className="relative z-10 p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#010100] flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <p className="text-2xl font-semibold text-[#010100] mb-1">LocalProspects.ai</p>
                <p className="text-sm text-[#545555] font-light">5M+ local businesses. AI-powered outreach.</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAF8F7] border border-[#E5E2E0] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#010100] animate-pulse mr-2" />
              <span className="text-xs font-bold text-[#010100] uppercase tracking-wider">Live</span>
            </div>
            <h2 className="text-[28px] md:text-[36px] lg:text-[44px] font-semibold text-[#010100] leading-[1.1] mb-6">
              LocalProspects.ai
            </h2>
            <p className="text-lg md:text-xl text-[#545555] font-light leading-relaxed mb-8">
              Stop paying for five different tools to find leads. LocalProspects gives you 5 million+ local businesses with owner names, verified emails, phone numbers, and website intel — then writes your outreach copy with AI. One tool replaces your entire prospecting stack.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                '5M+ businesses across 70+ niches with verified contacts',
                'AI-generated personalized outreach for every prospect',
                'Integrates with Instantly & GoHighLevel',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#545555] font-light text-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#010100] mt-2.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="https://localprospects.ai/"
              target="_blank"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#010100] text-white rounded-xl text-base font-medium hover:bg-[#010100]/90 transition-colors"
            >
              Try LocalProspects.ai
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>
        </div>

        {/* Block 3: AgencyX2.ai — Text Left, Visual Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FAF8F7] border border-[#E5E2E0] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2" />
              <span className="text-xs font-bold text-[#010100] uppercase tracking-wider">Coming Soon</span>
            </div>
            <h2 className="text-[28px] md:text-[36px] lg:text-[44px] font-semibold text-[#010100] leading-[1.1] mb-6">
              AgencyX2.ai
            </h2>
            <p className="text-lg md:text-xl text-[#545555] font-light leading-relaxed mb-8">
              The all-in-one operating system for agencies that want to scale without scaling headcount. Automate fulfillment, manage clients, and 2x your output — powered by AI agents that actually do the work.
            </p>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF8F7] border border-[#E5E2E0] text-[#545555] text-base font-light">
              Launching 2025
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl bg-[#FAF8F7] border border-[#E5E2E0] overflow-hidden relative flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F7] to-[#EDEAE8]" />
              <div className="relative z-10 p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#010100] flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                  </svg>
                </div>
                <p className="text-2xl font-semibold text-[#010100] mb-1">AgencyX2.ai</p>
                <p className="text-sm text-[#545555] font-light">2x your agency. Zero extra headcount.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
