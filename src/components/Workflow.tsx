"use client";

import { motion } from 'framer-motion';
import { Upload, Edit2, DoorOpen, Box } from 'lucide-react';
import RadialOrbitalTimeline, { TimelineItem } from './ui/radial-orbital-timeline';

const architecturalWorkflow: TimelineItem[] = [
  {
    id: 1,
    title: "Upload",
    date: "Phase 1",
    content: "Drop your hand-drawn sketch, PDF, or even a WhatsApp photo of a floor plan.",
    category: "Input",
    icon: Upload,
    relatedIds: [2],
    status: "completed",
    energy: 100,
  },
  {
    id: 2,
    title: "Edit Walls",
    date: "Phase 2",
    content: "Our engine detects walls instantly. Fine-tune thickness and alignment in seconds.",
    category: "Modeling",
    icon: Edit2,
    relatedIds: [1, 3],
    status: "in-progress",
    energy: 85,
  },
  {
    id: 3,
    title: "Add Openings",
    date: "Phase 3",
    content: "Drag and drop doors and windows. They snap to walls automatically with CAD precision.",
    category: "Detailing",
    icon: DoorOpen,
    relatedIds: [2, 4],
    status: "pending",
    energy: 50,
  },
  {
    id: 4,
    title: "Generate 3D",
    date: "Phase 4",
    content: "Switch to 3D mode instantly. Export high-quality visualizations for your clients.",
    category: "Visualization",
    icon: Box,
    relatedIds: [3],
    status: "pending",
    energy: 100,
  }
];

const Workflow = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Interactive Workflow
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Experience the future of architectural drafting. Click on the nodes to explore each phase of our intelligent transformation engine.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative rounded-3xl border border-white/5 bg-zinc-950/50 backdrop-blur-sm overflow-hidden"
        >
          <RadialOrbitalTimeline timelineData={architecturalWorkflow} />
        </motion.div>
      </div>
    </section>
  );
};

export default Workflow;
