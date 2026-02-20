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

export const COLLEGE_NAME = "CMR College of Engineering & Technology";
export const COLLEGE_LOCATION = "Hyderabad, Telangana";
export const FEST_NAME = "Sargam 2026";
export const FEST_TAGLINE = "Unleash Your Talent. Own The Stage.";

export const EVENTS = [
  {
    id: "dance",
    name: "Dance Battle",
    emoji: "💃",
    date: "March 15, 2026",
    location: "Main Auditorium, CMR CET",
    description: "Solo, duet & group dance competition across classical, western, and freestyle categories. Show your moves and win big!",
    category: "Performance",
  },
  {
    id: "singing",
    name: "Sur Sangam – Singing",
    emoji: "🎤",
    date: "March 15, 2026",
    location: "Open Air Theatre, CMR CET",
    description: "Solo & duet singing contest covering classical, playback, western vocals and beatboxing. Bring the crowd to their feet!",
    category: "Performance",
  },
  {
    id: "drama",
    name: "Natya Rang – Drama",
    emoji: "🎭",
    date: "March 16, 2026",
    location: "Mini Auditorium, CMR CET",
    description: "Street play, skit & one-act play competition. Express powerful stories through theatre and acting.",
    category: "Performance",
  },
  {
    id: "fashion",
    name: "Runway Blaze – Fashion Show",
    emoji: "👗",
    date: "March 16, 2026",
    location: "Main Auditorium, CMR CET",
    description: "Theme-based fashion walk showcasing creativity, style, and confidence. Dazzle the judges on the runway!",
    category: "Lifestyle",
  },
  {
    id: "band",
    name: "Battle of Bands",
    emoji: "🎸",
    date: "March 17, 2026",
    location: "Open Air Stage, CMR CET",
    description: "Live band performance competition — rock, indie, fusion, Bollywood. Plug in, turn up, and rock the campus!",
    category: "Music",
  },
  {
    id: "standup",
    name: "LOL Nights – Stand-up Comedy",
    emoji: "😂",
    date: "March 17, 2026",
    location: "Seminar Hall, CMR CET",
    description: "Open mic stand-up comedy showdown. Got jokes? Get on stage and make the audience roar with laughter!",
    category: "Performance",
  },
  {
    id: "art",
    name: "Canvas & Clay – Art Exhibition",
    emoji: "🎨",
    date: "March 15-17, 2026",
    location: "Art Gallery, CMR CET",
    description: "Painting, sketching, rangoli, pottery & sculpture. Display your artistic brilliance across multiple mediums.",
    category: "Arts",
  },
  {
    id: "photography",
    name: "ShutterStory – Photography",
    emoji: "📸",
    date: "March 15-17, 2026",
    location: "Campus-wide, CMR CET",
    description: "Theme-based photography contest. Capture moments, tell stories through your lens, and win exciting prizes.",
    category: "Arts",
  },
] as const;

export const BRANCHES = [
  "Computer Science & Engineering",
  "Electronics & Communication",
  "Electrical & Electronics",
  "Mechanical Engineering",
  "Civil Engineering",
  "Information Technology",
  "Artificial Intelligence & ML",
  "Data Science",
  "Cyber Security",
];

export const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

export const MOCK_REGISTRATIONS: Registration[] = [
  { id: "1", fullName: "Aarav Sharma", email: "aarav@cmrcet.org", phone: "9876543210", branch: "Computer Science & Engineering", year: "3rd Year", event: "Dance Battle", registeredAt: new Date("2026-02-18T10:30:00") },
  { id: "2", fullName: "Priya Reddy", email: "priya@cmrcet.org", phone: "9876543211", branch: "Electronics & Communication", year: "2nd Year", event: "Sur Sangam – Singing", registeredAt: new Date("2026-02-18T11:15:00") },
  { id: "3", fullName: "Rohan Gupta", email: "rohan@cmrcet.org", phone: "9876543212", branch: "Mechanical Engineering", year: "4th Year", event: "Battle of Bands", registeredAt: new Date("2026-02-19T09:00:00") },
  { id: "4", fullName: "Sneha Kulkarni", email: "sneha@cmrcet.org", phone: "9876543213", branch: "Artificial Intelligence & ML", year: "1st Year", event: "ShutterStory – Photography", registeredAt: new Date("2026-02-19T14:20:00") },
  { id: "5", fullName: "Vikram Singh", email: "vikram@cmrcet.org", phone: "9876543214", branch: "Data Science", year: "3rd Year", event: "Natya Rang – Drama", registeredAt: new Date("2026-02-20T08:45:00") },
  { id: "6", fullName: "Ananya Desai", email: "ananya@cmrcet.org", phone: "9876543215", branch: "Information Technology", year: "2nd Year", event: "Runway Blaze – Fashion Show", registeredAt: new Date("2026-02-20T10:00:00") },
  { id: "7", fullName: "Karthik Nair", email: "karthik@cmrcet.org", phone: "9876543216", branch: "Cyber Security", year: "1st Year", event: "LOL Nights – Stand-up Comedy", registeredAt: new Date("2026-02-20T11:30:00") },
  { id: "8", fullName: "Meera Joshi", email: "meera@cmrcet.org", phone: "9876543217", branch: "Civil Engineering", year: "4th Year", event: "Canvas & Clay – Art Exhibition", registeredAt: new Date("2026-02-20T13:00:00") },
];
