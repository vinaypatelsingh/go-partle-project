import Link from "next/link";
import {
  RiArrowRightLine,
  RiArrowDownLine,
  RiShieldCheckLine,
  RiCalendarEventLine,
  RiFileList3Line,
  RiMicLine,
  RiToolsLine,
} from "react-icons/ri";

const stats = [
  { value: "500+", label: "Events Listed" },
  { value: "1.2K+", label: "Professionals" },
  { value: "98%", label: "Match Rate" },
];

const features = [
  {
    Icon: RiFileList3Line,
    title: "Event Planners",
    desc: "Experienced coordinators who manage every detail — from concept to execution.",
    iconColor: "text-violet-600",
    iconBg: "bg-violet-100",
    border: "border-violet-200",
  },
  {
    Icon: RiMicLine,
    title: "Performers",
    desc: "Singers, DJs, bands, comedians, dancers — all talent categories covered.",
    iconColor: "text-pink-600",
    iconBg: "bg-pink-100",
    border: "border-pink-200",
  },
  {
    Icon: RiToolsLine,
    title: "Crew & Staff",
    desc: "Sound engineers, lighting techs, security, catering and more.",
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
    border: "border-amber-200",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen animated-bg relative overflow-hidden">
      {/* Soft background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="blob-1 absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-violet-200/50 rounded-full blur-[140px]" />
        <div className="blob-2 absolute bottom-0 right-0 w-[500px] h-[400px] bg-purple-200/40 rounded-full blur-[120px]" />
        <div className="blob-3 absolute top-1/2 left-0 w-[300px] h-[300px] bg-pink-200/30 rounded-full blur-[100px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between max-w-6xl mx-auto px-8 py-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md shadow-violet-200">
            <span className="text-white text-sm font-bold">G</span>
          </div>
          <span className="text-gray-900 font-bold text-lg tracking-tight">GoPartle</span>
        </div>
        <Link
          href="/create"
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 shadow-md shadow-violet-200 hover:-translate-y-0.5"
        >
          Post Requirement
          <RiArrowRightLine className="w-4 h-4" />
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-4xl mx-auto px-8 pt-20 pb-28 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-100 border border-violet-200 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
          <span className="text-violet-600 text-xs font-semibold tracking-widest uppercase">
            Event Requirement Platform
          </span>
        </div>

        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
          Find the Perfect Team
          <span className="block bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 bg-clip-text text-transparent mt-1">
            for Your Next Event
          </span>
        </h1>

        <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Whether you need a skilled planner, an electrifying performer, or a reliable crew —
          GoPartle connects you with the right professionals instantly.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/create"
            className="w-full sm:w-auto bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 shadow-xl shadow-violet-200 hover:-translate-y-1 flex items-center justify-center gap-2 text-base"
          >
            Post a Requirement
            <RiArrowRightLine className="w-5 h-5" />
          </Link>
          <Link
            href="#features"
            className="w-full sm:w-auto bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-semibold px-8 py-4 rounded-2xl transition-all duration-200 shadow-sm flex items-center justify-center gap-2 text-base"
          >
            Learn More
            <RiArrowDownLine className="w-5 h-5" />
          </Link>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-center gap-12 mt-16 pt-8 border-t border-gray-200">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-0.5">{s.value}</div>
              <div className="text-gray-400 text-xs uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 max-w-5xl mx-auto px-8 pb-28">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            <RiCalendarEventLine className="w-3.5 h-3.5" />
            What Can You Post
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Three Categories, One Platform</h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            Each category comes with tailored fields to capture the exact details professionals need.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {features.map(({ Icon, title, desc, iconColor, iconBg, border }) => (
            <div
              key={title}
              className="group bg-white hover:shadow-md border border-gray-100 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 shadow-sm"
            >
              <div className={`w-11 h-11 ${iconBg} border ${border} rounded-xl flex items-center justify-center mb-5`}>
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              <h3 className="text-gray-900 font-semibold text-base mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-10 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-10 text-center shadow-xl shadow-violet-200">
          <div className="flex items-center justify-center gap-2 text-violet-200 mb-3">
            <RiShieldCheckLine className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">No Sign-up Required</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Ready to Get Started?</h3>
          <p className="text-violet-200 text-sm mb-7">Post your requirement in under 2 minutes.</p>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-violet-700 font-semibold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-md hover:-translate-y-0.5 text-sm"
          >
            Post a Requirement
            <RiArrowRightLine className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200 py-7 text-center">
        <p className="text-gray-400 text-xs">
          &copy; 2025 GoPartle &mdash; Built with Next.js &amp; MongoDB
        </p>
      </footer>
    </main>
  );
}
