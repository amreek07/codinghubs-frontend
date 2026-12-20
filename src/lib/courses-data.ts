export type Course = {
  slug: string;
  name: string;
  duration: string;
  eligibility: string;
  fees: string;
  category: "computer" | "university" | "professional";
  desc: string;
};

export const courses: Course[] = [
  // Computer
  { slug: "dca", name: "DCA — Diploma in Computer Applications", duration: "6 Months", eligibility: "10th Pass", fees: "₹8,500", category: "computer", desc: "Fundamentals of computing, MS Office, Internet, Typing & basic accounting." },
  { slug: "adca", name: "ADCA — Advanced Diploma in Computer Apps", duration: "12 Months", eligibility: "10+2", fees: "₹14,500", category: "computer", desc: "Advanced office, Tally, Photoshop, HTML/CSS, DTP & practical projects." },
  { slug: "pgdca", name: "PGDCA — Post Graduate Diploma", duration: "12 Months", eligibility: "Graduate", fees: "₹18,000", category: "computer", desc: "Programming, DBMS, web tech, project work — university recognised." },
  { slug: "tally", name: "Tally Prime with GST", duration: "3 Months", eligibility: "10+2", fees: "₹6,500", category: "computer", desc: "Complete accounting, GST, payroll & real business books practice." },
  { slug: "web-designing", name: "Web Designing", duration: "4 Months", eligibility: "10+2", fees: "₹9,500", category: "computer", desc: "HTML5, CSS3, Bootstrap, JavaScript & responsive live websites." },
  { slug: "graphic-designing", name: "Graphic Designing", duration: "6 Months", eligibility: "10+2", fees: "₹12,000", category: "computer", desc: "Photoshop, Illustrator, CorelDraw, InDesign & real client work." },
  { slug: "photoshop", name: "Adobe Photoshop", duration: "2 Months", eligibility: "10th", fees: "₹4,500", category: "computer", desc: "Photo editing, retouching, poster & social media design." },
  { slug: "video-editing", name: "Video Editing", duration: "3 Months", eligibility: "10th", fees: "₹8,500", category: "computer", desc: "Premiere Pro, After Effects, reels, wedding films & YouTube edits." },
  { slug: "programming", name: "Programming (C, C++, Python)", duration: "6 Months", eligibility: "10+2", fees: "₹11,000", category: "computer", desc: "Logic building, DSA basics & industry-ready coding practice." },
  { slug: "digital-marketing", name: "Digital Marketing", duration: "4 Months", eligibility: "10+2", fees: "₹14,000", category: "computer", desc: "SEO, Google/Meta Ads, social media, WhatsApp marketing & AI tools." },
  // University
  { slug: "ba", name: "BA — Bachelor of Arts", duration: "3 Years", eligibility: "10+2", fees: "On request", category: "university", desc: "Regular / distance mode from top affiliated universities." },
  { slug: "bca", name: "BCA — Bachelor of Computer Applications", duration: "3 Years", eligibility: "10+2", fees: "On request", category: "university", desc: "IT degree with programming, DBMS & software engineering." },
  { slug: "bcom", name: "B.Com — Bachelor of Commerce", duration: "3 Years", eligibility: "10+2", fees: "On request", category: "university", desc: "Accounting, business, taxation & finance foundation." },
  { slug: "bsc", name: "B.Sc — Bachelor of Science", duration: "3 Years", eligibility: "10+2", fees: "On request", category: "university", desc: "Science streams — IT / Non-Medical / CS options available." },
  { slug: "ma", name: "MA — Master of Arts", duration: "2 Years", eligibility: "Graduate", fees: "On request", category: "university", desc: "Postgraduate arts — multiple subject choices." },
  { slug: "mcom", name: "M.Com — Master of Commerce", duration: "2 Years", eligibility: "Graduate", fees: "On request", category: "university", desc: "Advanced commerce & finance postgraduate degree." },
  { slug: "mca", name: "MCA — Master of Computer Apps", duration: "2 Years", eligibility: "Graduate", fees: "On request", category: "university", desc: "Advanced IT degree — software, AI, cloud focus." },
  { slug: "mba", name: "MBA — Master of Business Admin", duration: "2 Years", eligibility: "Graduate", fees: "On request", category: "university", desc: "Management, HR, marketing, finance — top universities." },
];
