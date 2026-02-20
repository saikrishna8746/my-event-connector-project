import { motion } from "framer-motion";
import { CalendarDays, MapPin, ArrowRight, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { EVENTS, COLLEGE_NAME, COLLEGE_LOCATION, FEST_NAME, FEST_TAGLINE } from "@/lib/data";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cultural.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
};

const categoryColors: Record<string, string> = {
  Performance: "bg-primary/10 text-primary",
  Music: "bg-accent/10 text-accent",
  Lifestyle: "bg-[hsl(var(--gold))]/10 text-[hsl(var(--gold))]",
  Arts: "bg-success/10 text-success",
};

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Cultural fest" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="py-20 sm:py-32 text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-sm text-white/90 mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {COLLEGE_NAME}, {COLLEGE_LOCATION}
            </motion.div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight">
              {FEST_NAME}
            </h1>
            <p className="mt-3 text-lg sm:text-xl text-white/70 font-medium">
              {FEST_TAGLINE}
            </p>
            <p className="mt-2 text-sm text-white/50">
              March 15–17, 2026 • CMR CET Campus, Hyderabad
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="hero-gradient animated-gradient border-0 text-primary-foreground font-bold shadow-lg glow-primary hover:scale-105 transition-transform">
                <Link to="/register">
                  Register Now <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 text-white bg-white/10 backdrop-blur-sm hover:bg-white/20 hover:text-white">
                <Link to="/dashboard">
                  <Star className="mr-2 h-4 w-4" /> View Dashboard
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Cultural Events <span className="text-gradient">Lineup</span>
          </h2>
          <p className="mt-2 text-muted-foreground">8 electrifying events across 3 days. Pick yours!</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group relative rounded-2xl border bg-card p-5 card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-1"
            >
              <div className="text-4xl mb-3">{event.emoji}</div>
              <span className={`inline-block text-[10px] font-semibold uppercase tracking-wider rounded-full px-2 py-0.5 mb-2 ${categoryColors[event.category] || ""}`}>
                {event.category}
              </span>
              <h3 className="text-base font-bold leading-tight">{event.name}</h3>
              <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                <p className="flex items-center gap-1.5">
                  <CalendarDays className="h-3 w-3 text-primary" />
                  {event.date}
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-accent" />
                  {event.location}
                </p>
              </div>
              <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed line-clamp-2">{event.description}</p>
              <Button asChild variant="ghost" size="sm" className="mt-3 -ml-2 text-primary font-semibold text-xs hover:text-accent">
                <Link to="/register">
                  Register <ArrowRight className="ml-1 h-3 w-3" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Band */}
      <section className="hero-gradient animated-gradient py-12">
        <div className="mx-auto max-w-3xl px-4 text-center text-primary-foreground">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">Don't Miss Out!</h2>
          <p className="mt-2 text-primary-foreground/80">Registrations are filling up fast. Secure your spot today.</p>
          <Button asChild size="lg" className="mt-6 bg-white text-foreground font-bold hover:bg-white/90 shadow-lg">
            <Link to="/register">Register Now</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 {COLLEGE_NAME}. All rights reserved.</p>
          <p>Built for {FEST_NAME} • Hyderabad, Telangana</p>
        </div>
      </footer>
    </main>
  );
}
