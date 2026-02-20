import { motion } from "framer-motion";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { EVENTS } from "@/lib/data";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center py-16 sm:py-24"
      >
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
          College Event
          <br />
          <span className="text-gradient">Registration Portal</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover upcoming events, register in seconds, and never miss out on what's happening on campus.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="hero-gradient border-0 text-primary-foreground font-semibold shadow-lg hover:opacity-90 transition-opacity">
            <Link to="/register">
              Register Now <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/dashboard">View Dashboard</Link>
          </Button>
        </div>
      </motion.section>

      {/* Events */}
      <section className="pb-16">
        <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group rounded-xl border bg-card p-6 card-shadow transition-shadow hover:card-shadow-hover"
            >
              <h3 className="text-lg font-semibold">{event.name}</h3>
              <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-primary" />
                  {event.date}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  {event.location}
                </p>
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{event.description}</p>
              <Button asChild variant="ghost" size="sm" className="mt-4 -ml-2 text-primary font-medium">
                <Link to="/register">
                  Register <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
