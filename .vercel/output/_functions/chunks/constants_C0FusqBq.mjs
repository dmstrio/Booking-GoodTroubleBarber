const MAIN_SERVICES = [
  {
    id: "skin-fade",
    name: "Skin Fade",
    price: 5e4,
    priceLabel: "IDR 50K",
    duration: "45 min",
    badge: "MOST BOOKED",
    description: "Smooth and precise burst & taper fade."
  },
  {
    id: "scissor-cut",
    name: "Scissor Cut",
    price: 5e4,
    priceLabel: "IDR 50K",
    duration: "45 min",
    description: "Full scissor cut, textured & natural finish."
  },
  {
    id: "classic-cut",
    name: "Classic Cut",
    price: 45e3,
    priceLabel: "IDR 45K",
    duration: "45 min",
    description: "Timeless style, clipper & scissor combo."
  },
  {
    id: "clipper-cut",
    name: "Clipper Cut",
    price: 45e3,
    priceLabel: "IDR 45K",
    duration: "35 min",
    description: "Buzz cut or practical clipper grading."
  },
  {
    id: "student-haircut",
    name: "Student Haircut",
    price: 4e4,
    priceLabel: "IDR 40K",
    duration: "40 min",
    badge: "STUDENT SPECIAL",
    description: "Show valid student ID / KTM."
  }
];
const ADDON_SERVICES = [
  {
    id: "beard-trim",
    name: "Beard Trim",
    price: 35e3,
    priceLabel: "+IDR 35K",
    duration: "30 min",
    description: "Shape & groom"
  },
  {
    id: "head-shave",
    name: "Head Shave",
    price: 35e3,
    priceLabel: "+IDR 35K",
    duration: "30 min",
    description: "Clean razor finish"
  },
  {
    id: "line-up",
    name: "Line Up",
    price: 3e4,
    priceLabel: "+IDR 30K",
    duration: "15 min",
    description: "Edge & hairline cleanup"
  }
];
const NIGHT_SESSIONS = [
  { time: "19:00", label: "19:00 WIB", sessionNumber: "Session 01" },
  { time: "20:00", label: "20:00 WIB", sessionNumber: "Session 02" },
  { time: "21:00", label: "21:00 WIB", sessionNumber: "Session 03" },
  { time: "22:00", label: "22:00 WIB", sessionNumber: "Session 04" }
];
const JAKARTA_TZ = "Asia/Jakarta";
function getJakartaDates(days = 7) {
  const now = /* @__PURE__ */ new Date();
  const jakartaNowStr = now.toLocaleDateString("en-CA", { timeZone: JAKARTA_TZ });
  const [year, month, day] = jakartaNowStr.split("-").map(Number);
  const dates = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(Date.UTC(year, month - 1, day + i));
    const dateStr = d.toISOString().slice(0, 10);
    const dayLabel = i === 0 ? "Hari Ini" : i === 1 ? "Besok" : new Intl.DateTimeFormat("id-ID", {
      weekday: "short",
      timeZone: "UTC"
    }).format(d);
    const shortDate = new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      timeZone: "UTC"
    }).format(d);
    const fullLabel = new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    }).format(d);
    dates.push({
      dateStr,
      dayLabel,
      shortDate,
      fullLabel,
      isToday: i === 0
    });
  }
  return dates;
}
function formatIDR(amount) {
  return `IDR ${amount.toLocaleString("id-ID")}`;
}

export { ADDON_SERVICES as A, MAIN_SERVICES as M, NIGHT_SESSIONS as N, formatIDR as f, getJakartaDates as g };
