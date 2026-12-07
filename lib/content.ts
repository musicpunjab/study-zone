export type Course = { icon: string; title: string; desc: string };
export type Feature = { icon: string; title: string; text: string };
export type Batch = { name: string; time: string; fee: string };
export type Faq = { q: string; a: string };
export type Testimonial = { name: string; exam: string; text: string };

export type Content = {
  name: string;
  place: string;
  phone: string;
  address: string;
  mapQuery: string;
  timings: string;
  demo: {
    enabled: boolean;
    days: number;
    banner: string;
    note: string;
  };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
  };
  courses: Course[];
  features: Feature[];
  batches: Batch[];
  testimonials: Testimonial[];
  faqs: Faq[];
};

export const defaultContent: Content = {
  name: "STUDY ZONE CLASSES",
  place: "SANGOD",
  phone: "8112291883",
  address: "Holi Ka Chowk, Upadhyay Mohalla, Sangod, Kota (Rajasthan)",
  mapQuery: "Holi Ka Chowk Sangod Kota Rajasthan",
  timings: "Somvar se Shanivar: subah 7 baje se shaam 7 baje tak",
  demo: {
    enabled: true,
    days: 5,
    banner: "FREE DEMO CLASS CHALU HAI!",
    note: "Pehle dekhiye, phir admission lijiye. Koi dabav nahi.",
  },
  hero: {
    badge: "SANGOD KI APNI COACHING",
    title1: "Sarkari Naukri Ka",
    title2: "Sapna Sach Karein",
    subtitle:
      "REET, BSTC, Raj Police, LDC, VDO, Patwar, SSC, Bank, Railway, RPSC aur RAS ki taiyari, ek hi jagah. Pehle free demo lein, phir faisla karein.",
  },
  courses: [
    { icon: "👩‍🏫", title: "REET", desc: "Level 1 & Level 2 teacher eligibility exam ki taiyari." },
    { icon: "📚", title: "BSTC", desc: "Pre-DElEd (BSTC) entrance exam ki taiyari." },
    { icon: "👮", title: "Raj Police", desc: "Rajasthan Police constable bharti ki taiyari." },
    { icon: "🗂️", title: "LDC", desc: "Lower Division Clerk (LDC) exam ki taiyari." },
    { icon: "🌾", title: "VDO", desc: "Gram Vikas Adhikari (VDO) exam ki taiyari." },
    { icon: "📍", title: "Patwar", desc: "Patwari bharti pariksha ki taiyari." },
    { icon: "🎯", title: "SSC", desc: "CGL, CHSL, MTS aadi SSC exams ki taiyari." },
    { icon: "🏦", title: "Bank", desc: "IBPS, SBI aadi Bank exams ki taiyari." },
    { icon: "🚆", title: "Railway", desc: "RRB NTPC, Group D aadi Railway exams ki taiyari." },
    { icon: "🏛️", title: "RPSC / RAS", desc: "RAS aur doosre RPSC exams ki taiyari." },
    { icon: "✨", title: "Aur Bhi Exams", desc: "Dusre sarkari exams ke liye bhi sampark karein." },
  ],
  features: [
    { icon: "🎓", title: "Anubhavi Teachers", text: "Har subject ko aasaan bhasha mein samjhaya jaata hai." },
    { icon: "📝", title: "Regular Test & Practice", text: "Padhai ko pakka karne ke liye regular test aur revision." },
    { icon: "📖", title: "Study Material", text: "Exam ke hisaab se taiyar notes aur practice sawaal." },
    { icon: "🧑‍🤝‍🧑", title: "Personal Attention", text: "Har student par dhyan, doubts ka turant solution." },
    { icon: "📍", title: "Sangod Mein Hi", text: "Kota jaane ki zaroorat nahi, ghar ke paas achhi coaching." },
    { icon: "💰", title: "Sahi Fees", text: "Sabke budget ke andar, jaankari ke liye sampark karein." },
  ],
  batches: [
    { name: "Morning Batch", time: "7:00 AM – 10:00 AM", fee: "Fees ke liye call karein" },
    { name: "Evening Batch", time: "4:00 PM – 7:00 PM", fee: "Fees ke liye call karein" },
    { name: "Sunday Test Series", time: "Har Ravivar", fee: "Fees ke liye call karein" },
  ],
  testimonials: [],
  faqs: [
    {
      q: "Demo class kitne din ki hai?",
      a: "Demo class 5 din ki hai. Is dauran aap padhai ka tareeka dekh sakte hain, uske baad hi admission ka faisla lein.",
    },
    { q: "Demo ke liye koi fees lagti hai?", a: "Demo ki jaankari aur shartein jaanne ke liye kripya call ya WhatsApp karein." },
    { q: "Batch ka time kya hai?", a: "Morning aur Evening dono batch chalte hain. Seats ki jaankari ke liye call ya WhatsApp karein." },
    {
      q: "Kaun se exams ki taiyari hoti hai?",
      a: "REET, BSTC, Raj Police, LDC, VDO, Patwar, SSC, Bank, Railway, RPSC aur RAS aadi.",
    },
    { q: "Coaching kahan hai?", a: "Holi Ka Chowk, Upadhyay Mohalla, Sangod, Kota (Rajasthan)." },
  ],
};

export function mergeContent(data: Partial<Content> | null | undefined): Content {
  if (!data) return defaultContent;
  return {
    ...defaultContent,
    ...data,
    demo: { ...defaultContent.demo, ...(data.demo ?? {}) },
    hero: { ...defaultContent.hero, ...(data.hero ?? {}) },
  };
}

export const phoneDisplay = (p: string) => (p.length === 10 ? `${p.slice(0, 5)} ${p.slice(5)}` : p);
export const waNumber = (p: string) => (p.length === 10 ? `91${p}` : p);