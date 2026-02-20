export interface Registration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  branch: string;
  year: string;
  event: string;
  registeredAt: Date;
}

export const EVENTS = [
  { id: "techfest", name: "TechFest 2026", date: "March 15, 2026", location: "Main Auditorium", description: "Annual technology festival featuring hackathons, workshops, and tech talks." },
  { id: "culturama", name: "Culturama", date: "April 5, 2026", location: "Open Air Theatre", description: "A celebration of art, music, dance, and drama from across the campus." },
  { id: "sportsmeet", name: "Sports Meet", date: "April 20, 2026", location: "College Stadium", description: "Inter-department sports competition with over 15 disciplines." },
] as const;

export const BRANCHES = [
  "Computer Science",
  "Electronics",
  "Mechanical",
  "Civil",
  "Electrical",
  "Information Technology",
  "Chemical",
  "Biotechnology",
];

export const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

export const MOCK_REGISTRATIONS: Registration[] = [
  { id: "1", fullName: "Aarav Sharma", email: "aarav@college.edu", phone: "9876543210", branch: "Computer Science", year: "3rd Year", event: "TechFest 2026", registeredAt: new Date("2026-02-18T10:30:00") },
  { id: "2", fullName: "Priya Patel", email: "priya@college.edu", phone: "9876543211", branch: "Electronics", year: "2nd Year", event: "Culturama", registeredAt: new Date("2026-02-18T11:15:00") },
  { id: "3", fullName: "Rohan Gupta", email: "rohan@college.edu", phone: "9876543212", branch: "Mechanical", year: "4th Year", event: "Sports Meet", registeredAt: new Date("2026-02-19T09:00:00") },
  { id: "4", fullName: "Sneha Reddy", email: "sneha@college.edu", phone: "9876543213", branch: "Information Technology", year: "1st Year", event: "TechFest 2026", registeredAt: new Date("2026-02-19T14:20:00") },
  { id: "5", fullName: "Vikram Singh", email: "vikram@college.edu", phone: "9876543214", branch: "Civil", year: "3rd Year", event: "Culturama", registeredAt: new Date("2026-02-20T08:45:00") },
];
