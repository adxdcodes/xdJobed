export default function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/30 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-400/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center z-10">
        {/* Glassmorphic Card */}
        <div className="bg-slate-800/40 backdrop-blur-2xl rounded-3xl p-12 sm:p-16 border border-emerald-500/30 shadow-2xl hover:shadow-emerald-500/30 transition-all duration-500 transform hover:scale-105">
          <h2 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of professionals who found their perfect opportunity
            on xdJobed. Your dream job is just a click away.
          </p>
          <button className="px-12 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-400/60 transform hover:scale-110 transition-all duration-300 text-lg border border-emerald-400/30">
            Get Started For Free
          </button>
        </div>

        {/* Decorative Elements */}
        <div className="mt-12 flex justify-center gap-4">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse animation-delay-1000"></div>
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse animation-delay-2000"></div>
        </div>
      </div>
    </section>
  );
}
