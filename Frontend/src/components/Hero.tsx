export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <h1 className="text-6xl md:text-7xl font-bold leading-tight text-slate-100">
              Find Your{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                Perfect Job
              </span>
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed max-w-lg">
              Connect with thousands of opportunities from top companies. Upload
              your profile once and apply to multiple jobs instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-400/60 transform hover:scale-105 transition-all duration-300 border border-emerald-400/30">
                Explore Jobs
              </button>
              <button className="px-8 py-4 bg-slate-800/60 backdrop-blur-xl text-emerald-300 font-bold rounded-xl shadow-lg hover:shadow-xl border border-emerald-500/30 hover:border-emerald-400/60 transform hover:scale-105 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
            <div className="relative bg-slate-800/40 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-emerald-500/20 hover:border-emerald-400/40 transform hover:scale-105 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 opacity-40"></div>
              <div className="relative space-y-6">
                <div className="h-4 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full w-3/4 animate-pulse"></div>
                <div
                  className="h-4 bg-gradient-to-r from-emerald-300 to-cyan-300 rounded-full w-full animate-pulse"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="h-4 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full w-5/6 animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div className="space-y-4 pt-6">
                  <div
                    className="h-3 bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full w-2/3 animate-pulse"
                    style={{ animationDelay: "0.3s" }}
                  ></div>
                  <div
                    className="h-3 bg-gradient-to-r from-cyan-400 to-amber-400 rounded-full w-4/5 animate-pulse"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
