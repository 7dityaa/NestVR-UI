import AetherFlowHero from './components/ui/aether-flow-hero';
import Workflow from './components/Workflow';
import Showcase from './components/Showcase';
import FeatureGrid from './components/FeatureGrid';
import { motion } from 'framer-motion';

function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md border-b border-white/5 bg-black/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold text-white">N</div>
          <span className="text-xl font-bold tracking-tight">NestVR</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() =>
              document.getElementById("workflow")?.scrollIntoView({
                behavior: "smooth",
              })
            }
            className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Workflow
          </button>
          <button
            onClick={() => {
              document.getElementById("showcase")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Showcase
          </button>
          <button
            onClick={() => {
              document.getElementById("features")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Features
          </button>

        </div>

        <div className="flex items-center gap-4">
          <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Log in</button>
          <button className="px-5 py-2 rounded-full bg-white text-black text-sm font-bold hover:bg-gray-200 transition-colors">Get Started</button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <AetherFlowHero />

        {/* Workflow Section */}
        <section id="workflow">
          <Workflow />
        </section>

        {/* Showcase Section */}
        <section id="showcase">
          <Showcase />
        </section>

        {/* Feature Grid */}
        <section id="features">
          <FeatureGrid />
        </section>

        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent" />
          <div className="container mx-auto px-6 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-bold mb-8">Ready to transform your workflow?</h2>
              <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-12">
                Built For Fast Architectural Iteration
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="px-12 py-5 bg-white text-black font-bold rounded-xl text-lg hover:bg-gray-200 transition-all transform hover:scale-105">
                  Start for Free
                </button>
                <button className="px-12 py-5 bg-zinc-900 text-white border border-white/10 font-bold rounded-xl text-lg hover:bg-zinc-800 transition-all transform hover:scale-105">
                  Book a Demo
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-[10px] font-bold text-white">N</div>
            <span className="text-sm font-bold tracking-tight">NestVR © 2026</span>
          </div>

          <div className="flex items-center gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
