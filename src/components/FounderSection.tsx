'use client';

import Image from 'next/image';
import Container from './Container';
import { motion } from 'motion/react';

export default function FounderSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#FAF8F7]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="mb-10">
            <svg
              className="w-12 h-12 mx-auto text-[#010100]/15"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          <blockquote className="text-[22px] md:text-[28px] lg:text-[32px] text-[#010100] font-light leading-[1.5] mb-12">
            I ran an agency and every tool I bought promised to save time.
            <br /><br />
            But they all just gave me more dashboards and left the actual work to me.
            <br /><br />
            So I started building software that delivers the finished result. That&apos;s what Bold Slate is. Products that do the work, not just show you where it is.
          </blockquote>

          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden relative">
              <Image
                src="/bennettblack.jpg"
                alt="Bennett Black"
                fill
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="text-lg font-semibold text-[#010100]">Bennett Black</p>
              <p className="text-base text-[#545555] font-light">Founder &amp; Ex-Agency Owner</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
