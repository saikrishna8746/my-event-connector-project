import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { EVENTS, BRANCHES, YEARS, COLLEGE_NAME, FEST_NAME } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2, PartyPopper } from "lucide-react";

const schema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(15).optional(),
  branch: z.string().min(1, "Select a branch"),
  year: z.string().min(1, "Select your year"),
  event: z.string().min(1, "Select an event"),
});

type FormData = z.infer<typeof schema>;

interface Props {
  onRegister: (data: FormData) => void;
}

export default function RegisterPage({ onRegister }: Props) {
  const [form, setForm] = useState<Partial<FormData>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    onRegister(result.data);
    toast.success("Registration successful! 🎉", { description: `Welcome to ${FEST_NAME}, ${result.data.fullName}!` });
    setSubmitted(true);
    console.log("[Registration]", result.data);
  };

  if (submitted) {
    return (
      <main className="mx-auto max-w-lg px-4 py-20 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 200 }}>
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full hero-gradient animated-gradient glow-primary">
            <PartyPopper className="h-10 w-10 text-primary-foreground" />
          </div>
          <h2 className="mt-6 text-3xl font-display font-bold">You're In! 🎉</h2>
          <p className="mt-3 text-muted-foreground max-w-sm mx-auto">
            Your registration for <strong className="text-foreground">{FEST_NAME}</strong> at {COLLEGE_NAME} has been confirmed.
          </p>
          <Button className="mt-8 hero-gradient border-0 text-primary-foreground font-bold" onClick={() => { setSubmitted(false); setForm({}); }}>
            Register for Another Event
          </Button>
        </motion.div>
      </main>
    );
  }

  const setField = (key: keyof FormData, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <main className="mx-auto max-w-lg px-4 sm:px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold">
            Register for <span className="text-gradient">{FEST_NAME}</span>
          </h1>
          <p className="mt-2 text-muted-foreground text-sm">{COLLEGE_NAME}, Hyderabad</p>
        </div>

        <div className="rounded-2xl border bg-card p-6 sm:p-8 card-shadow">
          <form onSubmit={handleSubmit} className="space-y-5">
            <FieldWrap label="Full Name" error={errors.fullName} required>
              <Input placeholder="Enter your full name" value={form.fullName || ""} onChange={(e) => setField("fullName", e.target.value)} className="h-11" />
            </FieldWrap>

            <FieldWrap label="Email Address" error={errors.email} required>
              <Input type="email" placeholder="yourname@cmrcet.org" value={form.email || ""} onChange={(e) => setField("email", e.target.value)} className="h-11" />
            </FieldWrap>

            <FieldWrap label="Phone Number" error={errors.phone}>
              <Input type="tel" placeholder="9876543210" value={form.phone || ""} onChange={(e) => setField("phone", e.target.value)} className="h-11" />
            </FieldWrap>

            <div className="grid gap-5 sm:grid-cols-2">
              <FieldWrap label="Branch / Department" error={errors.branch} required>
                <Select value={form.branch} onValueChange={(v) => setField("branch", v)}>
                  <SelectTrigger className="h-11"><SelectValue placeholder="Select branch" /></SelectTrigger>
                  <SelectContent>
                    {BRANCHES.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                  </SelectContent>
                </Select>
              </FieldWrap>

              <FieldWrap label="Year" error={errors.year} required>
                <Select value={form.year} onValueChange={(v) => setField("year", v)}>
                  <SelectTrigger className="h-11"><SelectValue placeholder="Select year" /></SelectTrigger>
                  <SelectContent>
                    {YEARS.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
                  </SelectContent>
                </Select>
              </FieldWrap>
            </div>

            <FieldWrap label="Select Event" error={errors.event} required>
              <Select value={form.event} onValueChange={(v) => setField("event", v)}>
                <SelectTrigger className="h-11"><SelectValue placeholder="Choose an event" /></SelectTrigger>
                <SelectContent>
                  {EVENTS.map((e) => (
                    <SelectItem key={e.id} value={e.name}>
                      {e.emoji} {e.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldWrap>

            <Button type="submit" size="lg" className="w-full hero-gradient animated-gradient border-0 text-primary-foreground font-bold text-base h-12 hover:scale-[1.02] transition-transform glow-primary">
              Submit Registration ✨
            </Button>
          </form>
        </div>
      </motion.div>
    </main>
  );
}

function FieldWrap({ label, error, required, children }: { label: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-semibold">
        {label}
        {required && <span className="text-accent ml-0.5">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive font-medium">{error}</p>}
    </div>
  );
}
