import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import { EVENTS, BRANCHES, YEARS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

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
    toast.success("Registration successful!", { description: `Welcome, ${result.data.fullName}!` });
    setSubmitted(true);
    console.log("[Registration]", result.data);
  };

  if (submitted) {
    return (
      <main className="mx-auto max-w-lg px-4 py-20 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 200 }}>
          <CheckCircle2 className="mx-auto h-16 w-16 text-success" />
          <h2 className="mt-4 text-2xl font-bold">You're Registered!</h2>
          <p className="mt-2 text-muted-foreground">We've received your registration. Check your email for confirmation details.</p>
          <Button className="mt-6" onClick={() => { setSubmitted(false); setForm({}); }}>Register Another</Button>
        </motion.div>
      </main>
    );
  }

  const setField = (key: keyof FormData, value: string) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <main className="mx-auto max-w-lg px-4 sm:px-6 py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <h1 className="text-3xl font-bold">Event Registration</h1>
        <p className="mt-1 text-muted-foreground">Fill in your details to register for an upcoming event.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <FieldWrap label="Full Name" error={errors.fullName}>
            <Input placeholder="John Doe" value={form.fullName || ""} onChange={(e) => setField("fullName", e.target.value)} />
          </FieldWrap>

          <FieldWrap label="Email" error={errors.email}>
            <Input type="email" placeholder="john@college.edu" value={form.email || ""} onChange={(e) => setField("email", e.target.value)} />
          </FieldWrap>

          <FieldWrap label="Phone Number (optional)" error={errors.phone}>
            <Input type="tel" placeholder="9876543210" value={form.phone || ""} onChange={(e) => setField("phone", e.target.value)} />
          </FieldWrap>

          <FieldWrap label="Branch / Department" error={errors.branch}>
            <Select value={form.branch} onValueChange={(v) => setField("branch", v)}>
              <SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger>
              <SelectContent>
                {BRANCHES.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
              </SelectContent>
            </Select>
          </FieldWrap>

          <FieldWrap label="Year" error={errors.year}>
            <Select value={form.year} onValueChange={(v) => setField("year", v)}>
              <SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger>
              <SelectContent>
                {YEARS.map((y) => <SelectItem key={y} value={y}>{y}</SelectItem>)}
              </SelectContent>
            </Select>
          </FieldWrap>

          <FieldWrap label="Event" error={errors.event}>
            <Select value={form.event} onValueChange={(v) => setField("event", v)}>
              <SelectTrigger><SelectValue placeholder="Select event" /></SelectTrigger>
              <SelectContent>
                {EVENTS.map((e) => <SelectItem key={e.id} value={e.name}>{e.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </FieldWrap>

          <Button type="submit" size="lg" className="w-full hero-gradient border-0 text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
            Submit Registration
          </Button>
        </form>
      </motion.div>
    </main>
  );
}

function FieldWrap({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
