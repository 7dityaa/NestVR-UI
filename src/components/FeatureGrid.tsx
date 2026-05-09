"use client";

import { motion } from 'framer-motion';
import { Zap, Cloud, Shield, Users, Smartphone, BarChart } from 'lucide-react';

const features = [
  {
    title: "10x Faster than CAD",
    description: "What takes hours in AutoCAD takes minutes here. No steep learning curve.",
    icon: Zap,
  },
  {
    title: "Cloud Sync",
    description: "Access your projects anywhere. Start on site with a tablet, finish in the office.",
    icon: Cloud,
  },
  {
    title: "Client Sharing",
    description: "Send live interactive links to clients. No more PDF attachments.",
    icon: Users,
  },
  {
    title: "Mobile Ready",
    description: "Take photos of existing floor plans on-site and start editing immediately.",
    icon: Smartphone,
  },
  {
    title: "Project Management",
    description: "Organize projects by client, location, or status with our built-in dashboard.",
    icon: BarChart,
  },
  {
    title: "Secure & Private",
    description: "Your data is encrypted and backed up daily. You own your designs.",
    icon: Shield,
  }
];

const FeatureGrid = () => {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex gap-6"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;
