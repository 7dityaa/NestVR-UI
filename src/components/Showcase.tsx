"use client";

import { motion } from 'framer-motion';

const Showcase = () => {
  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">From Sketch to <span className="text-purple-400">Instant Reality</span></h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Traditional CAD tools are slow and complex. ArchFlow bridges the gap between a rough idea and a professional presentation. Upload a photo of your hand-drawn sketch, and watch it transform into a perfectly scaled 2D layout and an immersive 3D walkthrough.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Automatic wall & opening detection",
                  "AI-powered scaling and normalization",
                  "One-click 3D visualization",
                  "Export to DXF, PDF, and high-res renders"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-purple-500" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-500/10"
            >
              {/* Before/After Overlay Effect */}
              <div className="absolute inset-0 flex">
                <div className="w-1/2 h-full relative group cursor-pointer overflow-hidden">
                  <img
                    src="src/assets/2-Bedroom-Home-Plan-With-Dimensions.jpg"
                    alt="Hand drawn sketch"
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded text-xs font-bold uppercase tracking-widest">Rough Sketch</div>
                </div>
                <div className="w-1/2 h-full relative group cursor-pointer overflow-hidden border-l border-white/20">
                  <img
                    src="src\assets\3D image.png"
                    alt="Clean 3D visualization"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-purple-600/80 backdrop-blur-md rounded text-xs font-bold uppercase tracking-widest">3D Visualization</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
