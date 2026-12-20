export type Role = "student" | "business";
export type ApplicationStatus = "Në pritje" | "Në shqyrtim" | "Intervistë" | "Pranuar" | "Refuzuar";
export type Job = {
  id: string;
  title: string;
  company: string;
  initials: string;
  category: string;
  location: string;
  salary: string;
  hours: string;
  days: string[];
  type: string;
  skills: string[];
  field: string;
  description: string;
  verified: boolean;
  color: string;
  posted: string;
  active?: boolean;
};
export type Application = { id: string; jobId: string; status: ApplicationStatus; date: string };
export type ScheduleEntry = { id: string; title: string; day: string; start: string; end: string; kind: "Ligjëratë" | "Disponueshmëri" | "Punë" };
export type User = {
  role: Role;
  name: string;
  email: string;
  university?: string;
  program?: string;
  year?: string;
  business?: string;
  entityType?: string;
  industry?: string;
  location: string;
  skills: string[];
  preferredCategories: string[];
};

export const initialJobs: Job[] = [
  {
    id: "job-1", title: "Asistent/e IT", company: "TechKosovo", initials: "TK", category: "Teknologji",
    location: "Prishtinë", salary: "€5–7 / orë", hours: "15:00–19:00", days: ["Hënë", "Martë", "Mërkurë", "Enjte", "Premte"],
    type: "Part-time", skills: ["IT bazik", "Komunikim"], field: "Informatikë",
    description: "Ndihmo ekipin tonë me mbështetje teknike dhe zgjidhje të përditshme për klientët. Përvojë e mëparshme nuk kërkohet — rëndësi ka dëshira për të mësuar.",
    verified: true, color: "blue", posted: "Sot",
  },
  {
    id: "job-2", title: "Krijues/e i përmbajtjes", company: "Studio Dardania", initials: "SD", category: "Marketing",
    location: "Prishtinë", salary: "€250–350 / muaj", hours: "16:00–20:00", days: ["Hënë", "Mërkurë", "Premte"],
    type: "Fleksibile", skills: ["Rrjete sociale", "Shkrim", "Canva"], field: "Marketing",
    description: "Krijo përmbajtje kreative për brende lokale. Orari përshtatet me ligjëratat dhe mund të punohet pjesërisht nga distanca.",
    verified: true, color: "violet", posted: "Dje",
  },
  {
    id: "job-3", title: "Asistent/e në shitje", company: "Buka Bakery", initials: "BB", category: "Shitje", location: "Prishtinë",
    salary: "€4.50 / orë", hours: "17:00–21:00", days: ["Premte", "Shtunë", "Diel"], type: "Fundjavë",
    skills: ["Komunikim", "Shërbim ndaj klientit"], field: "Biznes", description: "Bëhu pjesë e ekipit tonë miqësor në pikën e re në qendër. Turnet e fundjavës dhe mbrëmjes janë ideale për studentë.",
    verified: true, color: "orange", posted: "2 ditë më parë",
  },
  {
    id: "job-4", title: "Tutor/e i matematikës", company: "Akademia Horizont", initials: "AH", category: "Arsim",
    location: "Prishtinë", salary: "€8–12 / orë", hours: "16:00–19:00", days: ["Martë", "Enjte", "Shtunë"],
    type: "Fleksibile", skills: ["Matematikë", "Komunikim", "Mësimdhënie"], field: "Matematikë",
    description: "Mbështet nxënësit e shkollës së mesme me mësime individuale. Ne i përshtatim oraret sipas provimeve dhe obligimeve të tua.",
    verified: true, color: "green", posted: "3 ditë më parë",
  },
  {
    id: "job-5", title: "Praktikant/e i financave", company: "ProCredit Kosova", initials: "PC", category: "Financa",
    location: "Prishtinë", salary: "€300 / muaj", hours: "13:00–17:00", days: ["Hënë", "Martë", "Enjte", "Premte"],
    type: "Part-time", skills: ["Excel", "Analizë", "Komunikim"], field: "Financa",
    description: "Fillo karrierën tënde me përvojë praktike në një ekip profesional. Program i paguar për studentët e ekonomisë dhe financave.",
    verified: true, color: "teal", posted: "4 ditë më parë",
  },
  {
    id: "job-6", title: "Recepsionist/e fundjave", company: "Hotel Prishtina", initials: "HP", category: "Hoteleri",
    location: "Prishtinë", salary: "€5 / orë", hours: "14:00–22:00", days: ["Shtunë", "Diel"],
    type: "Fundjavë", skills: ["Anglisht", "Komunikim", "Shërbim ndaj klientit"], field: "Hoteleri",
    description: "Mirëprit mysafirë nga e gjithë bota dhe ndihmo në punët e recepsionit gjatë fundjavës. Trajnimi ofrohet nga hoteli.",
    verified: false, color: "rose", posted: "1 javë më parë",
  },
  {
    id: "job-7", title: "Dizajner/e junior", company: "Pixel Studio", initials: "PS", category: "Dizajn",
    location: "Prizren", salary: "€250–400 / muaj", hours: "15:00–19:00", days: ["Hënë", "Mërkurë", "Enjte"],
    type: "Fleksibile", skills: ["Figma", "Dizajn", "Kreativitet"], field: "Dizajn",
    description: "Puno me dizajnerë me përvojë në projekte digjitale për klientë në Kosovë dhe Evropë. Portofoli vlerësohet më shumë se përvoja.",
    verified: true, color: "pink", posted: "1 javë më parë",
  },
  {
    id: "job-8", title: "Asistent/e për klientë", company: "Dukagjini Group", initials: "DG", category: "Shërbim ndaj klientit",
    location: "Pejë", salary: "€5.50 / orë", hours: "16:00–20:00", days: ["Hënë", "Martë", "Mërkurë", "Enjte"],
    type: "Part-time", skills: ["Komunikim", "Anglisht", "Organizim"], field: "Biznes",
    description: "Ndihmo klientët tanë të gjejnë zgjidhjen e duhur. Orar i qëndrueshëm pas ligjëratave dhe ekip që të mbështet.",
    verified: true, color: "navy", posted: "2 javë më parë",
  },
];

export const weekdays = ["Hënë", "Martë", "Mërkurë", "Enjte", "Premte", "Shtunë", "Diel"];
export const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];
export const categories = ["Të gjitha", "Teknologji", "Marketing", "Shitje", "Arsim", "Financa", "Hoteleri", "Dizajn", "Shërbim ndaj klientit"];
export const cities = ["Të gjitha", "Prishtinë", "Prizren", "Pejë", "Mitrovicë", "Ferizaj", "Gjilan", "Vushtrri"];
export const initialSchedule: ScheduleEntry[] = [
  { id: "s1", title: "Programim II", day: "Hënë", start: "09:00", end: "11:00", kind: "Ligjëratë" },
  { id: "s2", title: "Struktura të të dhënave", day: "Hënë", start: "12:00", end: "14:00", kind: "Ligjëratë" },
  { id: "s3", title: "Bazat e të dhënave", day: "Martë", start: "10:00", end: "12:00", kind: "Ligjëratë" },
  { id: "s4", title: "Inxhinieri softuerike", day: "Mërkurë", start: "09:00", end: "11:00", kind: "Ligjëratë" },
  { id: "s5", title: "Programim II", day: "Enjte", start: "12:00", end: "14:00", kind: "Ligjëratë" },
  { id: "s6", title: "Kohë e lirë", day: "Hënë", start: "15:00", end: "20:00", kind: "Disponueshmëri" },
  { id: "s7", title: "Kohë e lirë", day: "Martë", start: "14:00", end: "20:00", kind: "Disponueshmëri" },
  { id: "s8", title: "Kohë e lirë", day: "Mërkurë", start: "13:00", end: "20:00", kind: "Disponueshmëri" },
  { id: "s9", title: "Kohë e lirë", day: "Enjte", start: "15:00", end: "20:00", kind: "Disponueshmëri" },
  { id: "s10", title: "Kohë e lirë", day: "Premte", start: "14:00", end: "20:00", kind: "Disponueshmëri" },
  { id: "s11", title: "Kohë e lirë", day: "Shtunë", start: "10:00", end: "20:00", kind: "Disponueshmëri" },
];

export function compatibility(job: Job, user: User, schedule: ScheduleEntry[]) {
  const skillSet = user.skills.map((skill) => skill.toLocaleLowerCase());
  const skillMatches = job.skills.filter((skill) => skillSet.some((own) => own.includes(skill.toLocaleLowerCase()) || skill.toLocaleLowerCase().includes(own))).length;
  const skillScore = job.skills.length ? Math.round((skillMatches / job.skills.length) * 30) : 0;
  const fieldScore = user.program?.toLocaleLowerCase().includes(job.field.toLocaleLowerCase()) || job.field.toLocaleLowerCase().includes(user.program?.split(" ")[0]?.toLocaleLowerCase() ?? "")
    ? 20
    : job.field === "Biznes" || user.program?.toLocaleLowerCase().includes("shkenca kompjuterike") ? 10 : 5;
  const locationScore = user.location === job.location ? 15 : user.location === "Prishtinë" && job.location === "Prishtinë" ? 15 : 5;
  const daySlots = job.days.map((day) => {
    const availability = schedule.filter((entry) => entry.day === day && entry.kind === "Disponueshmëri");
    const lectures = schedule.filter((entry) => entry.day === day && entry.kind === "Ligjëratë");
    const [jobStart = 0, jobEnd = 24] = job.hours.split("–").map((hour) => Number(hour.split(":")[0]));
    const hasAvailability = availability.some((entry) => {
      const start = Number(entry.start.split(":")[0]);
      const end = Number(entry.end.split(":")[0]);
      return start <= jobStart && end >= jobEnd;
    });
    const hasConflict = lectures.some((entry) => {
      const start = Number(entry.start.split(":")[0]);
      const end = Number(entry.end.split(":")[0]);
      return jobStart < end && jobEnd > start;
    });
    return hasAvailability && !hasConflict;
  });
  const scheduleScore = job.days.length ? Math.round((daySlots.filter(Boolean).length / job.days.length) * 35) : 0;
  const categoryScore = user.preferredCategories.includes(job.category) ? 5 : 0;
  return Math.min(99, skillScore + fieldScore + locationScore + scheduleScore + categoryScore);
}
