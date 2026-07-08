import Link from 'next/link'

const IndustriesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
    <path d="M232,208h-8V136c0-.05,0-.09,0-.14s0-.29,0-.43,0-.28,0-.41a.76.76,0,0,0,0-.15l-15-105.13A16.08,16.08,0,0,0,193.06,16H174.94A16.08,16.08,0,0,0,159.1,29.74l-11.56,80.91L108.8,81.6A8,8,0,0,0,96,88v32L44.8,81.6A8,8,0,0,0,32,88V208H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16ZM108,184H80a8,8,0,0,1,0-16h28a8,8,0,0,1,0,16Zm68,0H148a8,8,0,0,1,0-16h28a8,8,0,0,1,0,16Zm-5.33-56-8.53-6.4L174.94,32h18.12l13.72,96Z" />
  </svg>
)

export default function ForHero() {
  return (
    <section className="relative bg-white overflow-hidden">
      {/* Dot pattern background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.12]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.8) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative px-6 md:px-12 lg:px-20 pt-10 md:pt-16 pb-10 md:pb-14">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/for"
            className="inline-flex items-center gap-1.5 bg-violet-500/10 text-violet-600 rounded-lg px-2.5 py-1 text-sm font-bold mb-6"
          >
            <IndustriesIcon />
            Industries
          </Link>

          <h1 className="text-black font-black text-[36px] md:text-[56px] lg:text-[68px] leading-[1.05] tracking-tight max-w-4xl">
            Built for every industry
          </h1>

          <p className="mt-6 text-black/50 text-base md:text-lg leading-relaxed font-medium max-w-xl">
            StudyVerse adapts to any industry. Find yours and see how the platform fits your specific needs.
          </p>
        </div>
      </div>
    </section>
  )
}
