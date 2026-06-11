const steps = [
  {
    step: 1,
    title: "Create Profile",
    desc: "Sign up and build your professional profile in minutes with our intuitive builder",
  },
  {
    step: 2,
    title: "Discover Jobs",
    desc: "Browse thousands of job opportunities matched to your skills and preferences",
  },
  {
    step: 3,
    title: "Apply Instantly",
    desc: "Apply to jobs with a single click using your saved profile",
  },
  {
    step: 4,
    title: "Get Hired",
    desc: "Receive interview invitations and land your dream job",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800/90 to-slate-900"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl font-bold text-slate-100">How It Works</h2>
          <p className="text-slate-400 text-lg">
            Get started in 4 simple steps
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((item, idx) => (
            <div
              key={item.step}
              className="flex gap-8 animate-fade-in group"
              style={{ animationDelay: `${item.step * 0.1}s` }}
            >
              {/* Step Number */}
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-900 font-bold shadow-lg shadow-emerald-500/50 transform group-hover:scale-110 transition-transform duration-300 text-xl">
                  {item.step}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pt-2 pb-8 border-l-2 border-emerald-500/30 group-hover:border-emerald-400/60 pl-8 transition-colors duration-300 relative">
                <div className="absolute -left-[9px] top-7 w-4 h-4 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 group-hover:scale-150 transition-transform duration-300"></div>

                <h3 className="text-2xl font-bold text-slate-100">
                  {item.title}
                </h3>
                <p className="mt-2 text-slate-400 text-lg leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
