import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { COLLEGE_NAME } from "@/lib/data";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold">Contact Us</h1>
        <p className="mt-2 text-muted-foreground">Reach out to the {COLLEGE_NAME} Events Committee.</p>

        <div className="mt-8 space-y-4">
          <ContactItem icon={<Mail className="h-5 w-5" />} label="Email" value="events@cmrcet.ac.in" />
          <ContactItem icon={<Phone className="h-5 w-5" />} label="Phone" value="+91 40 2255 3344" />
          <ContactItem icon={<Globe className="h-5 w-5" />} label="Website" value="www.cmrcet.ac.in" />
          <ContactItem icon={<MapPin className="h-5 w-5" />} label="Address" value="CMR College of Engineering & Technology, Kandlakoya, Medchal Road, Hyderabad - 501401, Telangana" />
        </div>
      </motion.div>
    </main>
  );
}

function ContactItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex items-start gap-4 rounded-2xl border bg-card p-5 card-shadow hover:card-shadow-hover transition-shadow"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">{icon}</div>
      <div>
        <p className="text-sm font-semibold">{label}</p>
        <p className="text-sm text-muted-foreground">{value}</p>
      </div>
    </motion.div>
  );
}
