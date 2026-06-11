const features = [
  {
    title: "Smart Job Matching",
    description:
      "AI-powered algorithm that matches you with jobs aligned to your skills, experience, and career goals in real-time.",
    iconGradient: "from-emerald-400 to-cyan-400",
  },
  {
    title: "One-Click Apply",
    description:
      "Create your profile once and apply to multiple positions instantly. No more filling out repetitive forms.",
    iconGradient: "from-cyan-400 to-blue-400",
  },
  {
    title: "Real-Time Notifications",
    description:
      "Get instant alerts for job opportunities, application status updates, and interview invitations.",
    iconGradient: "from-emerald-400 to-amber-400",
  },
  {
    title: "Company Insights",
    description:
      "Discover detailed company information, salary ranges, reviews, and culture before you apply.",
    iconGradient: "from-amber-400 to-emerald-400",
  },
  {
    title: "Interview Preparation",
    description:
      "Access exclusive interview tips, company-specific guides, and mock interview sessions.",
    iconGradient: "from-cyan-400 to-emerald-400",
  },
  {
    title: "Career Analytics",
    description:
      "Track your application performance with detailed analytics and personalized recommendations.",
    iconGradient: "from-emerald-400 to-cyan-400",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-800 to-slate-900/50"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl font-bold text-slate-100">
            What xdJobed Can Do
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Revolutionize your job search with our intelligent platform designed
            for modern professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group relative p-8 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/20 cursor-pointer transform hover:scale-105"
            >
              {/* Glassmorphism Background */}
              <div className="absolute inset-0 bg-slate-800/40 backdrop-blur-xl border border-emerald-500/20 group-hover:border-emerald-400/40 rounded-2xl transition-all duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${feature.iconGradient} rounded-xl shadow-lg shadow-emerald-500/30 transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 flex items-center justify-center`}
                >
                  <div className="w-7 h-7 bg-slate-800/50 rounded-lg"></div>
                </div>
                <h3 className="text-xl font-bold text-slate-100">
                  {feature.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Accent Line */}
              <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 w-0 group-hover:w-full transition-all duration-500 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
