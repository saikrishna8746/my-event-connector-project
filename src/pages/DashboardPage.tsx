import { motion } from "framer-motion";
import { Users, CalendarCheck, TrendingUp, Sparkles } from "lucide-react";
import { Registration, FEST_NAME, COLLEGE_NAME } from "@/lib/data";

interface Props {
  registrations: Registration[];
  totalCount: number;
}

export default function DashboardPage({ registrations, totalCount }: Props) {
  const eventCounts = registrations.reduce<Record<string, number>>((acc, r) => {
    acc[r.event] = (acc[r.event] || 0) + 1;
    return acc;
  }, {});

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold">
          <span className="text-gradient">{FEST_NAME}</span> Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">{COLLEGE_NAME} • Registration Overview</p>
      </motion.div>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Users className="h-5 w-5" />} label="Total Registrations" value={totalCount} delay={0} color="primary" />
        <StatCard icon={<CalendarCheck className="h-5 w-5" />} label="Active Events" value={Object.keys(eventCounts).length} delay={0.1} color="accent" />
        <StatCard icon={<TrendingUp className="h-5 w-5" />} label="Registered This Week" value={totalCount} delay={0.2} color="success" />
      </div>

      {/* Event breakdown */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold mb-4">Event-wise Breakdown</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(eventCounts).map(([event, count], i) => (
            <motion.div
              key={event}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border bg-card p-4 card-shadow flex items-center justify-between"
            >
              <span className="text-sm font-medium truncate pr-2">{event}</span>
              <span className="flex items-center gap-1 text-sm font-bold text-primary">
                <Sparkles className="h-3 w-3" /> {count}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent registrations */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-4">Recent Registrations</h2>
        <div className="rounded-2xl border bg-card overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider">Name</th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider hidden sm:table-cell">Branch</th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider">Event</th>
                  <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase tracking-wider hidden md:table-cell">Year</th>
                </tr>
              </thead>
              <tbody>
                {registrations.slice(0, 10).map((reg, i) => (
                  <motion.tr
                    key={reg.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-b last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium">{reg.fullName}</td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{reg.branch}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                        {reg.event}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{reg.year}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

function StatCard({ icon, label, value, delay, color }: { icon: React.ReactNode; label: string; value: number; delay: number; color: string }) {
  const bgMap: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    success: "bg-success/10 text-success",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="rounded-2xl border bg-card p-6 card-shadow hover:card-shadow-hover transition-shadow"
    >
      <div className="flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${bgMap[color] || bgMap.primary}`}>{icon}</div>
        <div>
          <p className="text-3xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground font-medium">{label}</p>
        </div>
      </div>
    </motion.div>
  );
}
