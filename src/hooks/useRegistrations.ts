import { useState } from "react";
import { Registration, MOCK_REGISTRATIONS } from "@/lib/data";

export function useRegistrations() {
  const [registrations, setRegistrations] = useState<Registration[]>(MOCK_REGISTRATIONS);

  const addRegistration = (reg: Omit<Registration, "id" | "registeredAt">) => {
    const newReg: Registration = {
      ...reg,
      id: crypto.randomUUID(),
      registeredAt: new Date(),
    };
    setRegistrations((prev) => [newReg, ...prev]);
    return newReg;
  };

  return { registrations, addRegistration, totalCount: registrations.length };
}
