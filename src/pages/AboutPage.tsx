import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold">About</h1>
        <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
          <p>
            The <strong className="text-foreground">College Event Registration Portal</strong> is a streamlined platform built to simplify how students discover and register for campus events.
          </p>
          <p>
            Our mission is to make event participation frictionless — no lengthy forms, no confusion. Just pick your event, fill in the basics, and you're in.
          </p>
          <p>
            Built with modern web technologies, this portal is optimized for speed, accessibility, and reliability. It's designed for cloud deployment with built-in health monitoring.
          </p>
        </div>
      </motion.div>
    </main>
  );
}
