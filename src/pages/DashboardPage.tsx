import { motion } from "framer-motion";
import { Users, CalendarCheck, TrendingUp } from "lucide-react";
import { Registration } from "@/lib/data";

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
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">Overview of event registrations.</p>
      </motion.div>

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Users className="h-5 w-5" />} label="Total Registrations" value={totalCount} delay={0} />
        <StatCard icon={<CalendarCheck className="h-5 w-5" />} label="Events" value={Object.keys(eventCounts).length} delay={0.1} />
        <StatCard icon={<TrendingUp className="h-5 w-5" />} label="This Week" value={totalCount} delay={0.2} />
      </div>

      {/* Recent registrations */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-4">Recent Registrations</h2>
        <div className="rounded-xl border bg-card overflow-hidden card-shadow">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Name</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Branch</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Event</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden md:table-cell">Year</th>
                </tr>
              </thead>
              <tbody>
                {registrations.slice(0, 10).map((reg, i) => (
                  <motion.tr
                    key={reg.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="px-4 py-3 font-medium">{reg.fullName}</td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{reg.branch}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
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

function StatCard({ icon, label, value, delay }: { icon: React.ReactNode; label: string; value: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="rounded-xl border bg-card p-5 card-shadow"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-primary">{icon}</div>
        <div>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </div>
    </motion.div>
  );
}
