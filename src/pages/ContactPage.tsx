import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <p className="mt-1 text-muted-foreground">Have questions? Reach out to the events team.</p>

        <div className="mt-8 space-y-5">
          <ContactItem icon={<Mail className="h-5 w-5" />} label="Email" value="events@college.edu" />
          <ContactItem icon={<Phone className="h-5 w-5" />} label="Phone" value="+91 98765 43210" />
          <ContactItem icon={<MapPin className="h-5 w-5" />} label="Address" value="Student Activity Center, Main Campus, Bangalore - 560001" />
        </div>
      </motion.div>
    </main>
  );
}

function ContactItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4 rounded-xl border bg-card p-5 card-shadow">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">{icon}</div>
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-sm text-muted-foreground">{value}</p>
      </div>
    </div>
  );
}
