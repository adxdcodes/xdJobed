export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8 border-t border-emerald-500/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-lg shadow-lg shadow-emerald-500/50"></div>
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                xdJobed
              </span>
            </div>
            <p className="text-slate-400">Your gateway to career success.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-emerald-300">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-300 transition duration-300"
                >
                  Jobs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-300 transition duration-300"
                >
                  Companies
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-300 transition duration-300"
                >
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4 text-emerald-300">Support</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-300 transition duration-300"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-300 transition duration-300"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-300 transition duration-300"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4 text-emerald-300">Follow Us</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-300 transition duration-300"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-300 transition duration-300"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-emerald-300 transition duration-300"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-emerald-500/20 pt-8">
          <div className="text-center text-slate-400">
            <p>
              &copy; 2026 xdJobed. All rights reserved. | Designed with care for
              modern professionals
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
