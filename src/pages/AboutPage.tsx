import { motion } from "framer-motion";
import { COLLEGE_NAME, FEST_NAME } from "@/lib/data";
import { GraduationCap, Target, Lightbulb } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold">
          About <span className="text-gradient">{FEST_NAME}</span>
        </h1>
        <p className="mt-2 text-muted-foreground">{COLLEGE_NAME}, Hyderabad</p>

        <div className="mt-8 space-y-5">
          <InfoCard
            icon={<GraduationCap className="h-5 w-5" />}
            title="Our College"
            text={`${COLLEGE_NAME} is a premier engineering institution in Hyderabad, Telangana, known for academic excellence and vibrant campus life. Our students consistently excel in academics, sports, and cultural activities.`}
          />
          <InfoCard
            icon={<Target className="h-5 w-5" />}
            title="About the Fest"
            text={`${FEST_NAME} is our annual cultural extravaganza — 3 days of dance, music, drama, art, fashion, and entertainment. It brings together 2000+ students from all departments to celebrate creativity and talent.`}
          />
          <InfoCard
            icon={<Lightbulb className="h-5 w-5" />}
            title="This Portal"
            text="This registration portal is designed for seamless event sign-ups with real-time monitoring and cloud-ready deployment. It ensures every student can register quickly and participate without hassle."
          />
        </div>
      </motion.div>
    </main>
  );
}

function InfoCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border bg-card p-6 card-shadow hover:card-shadow-hover transition-shadow"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">{icon}</div>
        <div>
          <h3 className="font-bold text-base">{title}</h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{text}</p>
        </div>
      </div>
    </motion.div>
  );
}
