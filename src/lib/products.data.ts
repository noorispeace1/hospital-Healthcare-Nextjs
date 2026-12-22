export interface PharmaProduct {
  id: string;
  name: string;
  generic: string;
  therapeutic: string;
  dosage: string;
  strength: string;
  packSize: string;
  indications: string;
  precautions: string;
  boxStyle: "tall" | "duo" | "box" | "strips";
  primaryColor: string;
  accentColor: string;
  code: string;
  image: string;
}

export interface NewsroomItem {
  id: string;
  title: string;
  date: string;
  category: "Launch" | "Milestone" | "Research" | "Event";
  summary: string;
  details: string;
  image: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  author: string;
  role: string;
  date: string;
  readTime: string;
  category: "Heart Care" | "Digestive Health" | "Pediatrics" | "Wellness";
  excerpt: string;
  content: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Facilities" | "Specialists" | "Diagnostics" | "Care";
  image: string;
  caption: string;
}

export const THERAPEUTIC_CLASSES = [
  "All",
  "Gastrointestinal",
  "Cardiovascular",
  "Antibiotic",
  "Bone & Supplement",
  "Respiratory",
] as const;

export const DOSAGE_FORMS = [
  "All",
  "Suspension",
  "Tablet",
  "Capsule",
  "Sachet",
] as const;

export const PHARMA_PRODUCTS: PharmaProduct[] = [
  {
    id: "abicon-plus",
    name: "Abicon Plus®",
    generic: "Sodium Alginate USP, Sodium Bicarbonate BP & Calcium Carbonate USP",
    therapeutic: "Gastrointestinal",
    dosage: "Suspension",
    strength: "500 mg + 267 mg + 160 mg / 10 ml",
    packSize: "200 ml PET Bottle",
    indications:
      "Fast relief from acid reflux, heartburn, indigestion, and gastroesophageal reflux disease (GERD) symptoms.",
    precautions:
      "Follow prescribed dose after meals and at bedtime. Consult a registered physician if pregnant, nursing, or on renal medication.",
    boxStyle: "tall",
    primaryColor: "#0284c7",
    accentColor: "#facc15",
    code: "AB+",
    image: "/images/products/suspension-antacid.jpg",
  },
  {
    id: "abicon",
    name: "Abicon®",
    generic: "Sodium Alginate & Potassium Bicarbonate",
    therapeutic: "Gastrointestinal",
    dosage: "Suspension",
    strength: "500 mg + 100 mg / 5 ml",
    packSize: "200 ml Bottle & Sachet Box",
    indications:
      "Forms a protective barrier over stomach contents to calm regurgitation, gastric burning, and post-meal discomfort.",
    precautions:
      "Shake well before use. Store below 30°C away from direct sunlight. Use only as advised by a registered doctor.",
    boxStyle: "duo",
    primaryColor: "#0369a1",
    accentColor: "#fb923c",
    code: "AB",
    image: "/images/products/suspension-antacid.jpg",
  },
  {
    id: "abicon-max",
    name: "Abicon® Max",
    generic: "Sodium Alginate USP, Sodium Bicarbonate BP & Calcium Carbonate",
    therapeutic: "Gastrointestinal",
    dosage: "Sachet",
    strength: "1000 mg / 10 ml Dual Action",
    packSize: "12 x 10 ml Oral Sachets",
    indications:
      "Double-strength soothing therapy for persistent nighttime acidity, esophageal irritation, and acute reflux.",
    precautions:
      "Do not exceed recommended daily dosage. Maintain a 2-hour interval from other oral medicines.",
    boxStyle: "box",
    primaryColor: "#0ea5e9",
    accentColor: "#22d3ee",
    code: "MAX",
    image: "/images/products/sachet-oral.jpg",
  },
  {
    id: "acecard",
    name: "Acecard®",
    generic: "Ramipril BP",
    therapeutic: "Cardiovascular",
    dosage: "Tablet",
    strength: "2.5 mg / 5 mg / 10 mg",
    packSize: "3 x 10 Blister Strips",
    indications:
      "Management of hypertension, heart failure, and reduction of cardiovascular risk under specialist supervision.",
    precautions:
      "Monitor blood pressure and kidney function regularly. Strictly prescription-only medication.",
    boxStyle: "strips",
    primaryColor: "#2563eb",
    accentColor: "#f59e0b",
    code: "AC",
    image: "/images/products/tablet-cardiac.jpg",
  },
  {
    id: "amlocard",
    name: "Amlocard®",
    generic: "Amlodipine Besylate USP",
    therapeutic: "Cardiovascular",
    dosage: "Tablet",
    strength: "5 mg / 10 mg",
    packSize: "5 x 10 Blister Strips",
    indications:
      "Calcium channel blocker indicated for high blood pressure and chronic stable angina management.",
    precautions:
      "Take at the same time each day. Do not discontinue abruptly without cardiologist guidance.",
    boxStyle: "duo",
    primaryColor: "#1d4ed8",
    accentColor: "#38bdf8",
    code: "AM",
    image: "/images/products/tablet-cardiac.jpg",
  },
  {
    id: "pantosync-40",
    name: "PantoSync® 40",
    generic: "Pantoprazole Sodium USP",
    therapeutic: "Gastrointestinal",
    dosage: "Tablet",
    strength: "40 mg Enteric Coated",
    packSize: "3 x 10 Blister Strips",
    indications:
      "Proton pump inhibitor for peptic ulcer healing, erosive esophagitis, and acid hypersecretion control.",
    precautions:
      "Swallow whole 30–60 minutes before breakfast. Do not crush or chew enteric-coated tablets.",
    boxStyle: "strips",
    primaryColor: "#4f46e5",
    accentColor: "#2dd4bf",
    code: "P40",
    image: "/images/products/tablet-gastro.jpg",
  },
  {
    id: "azithrosync",
    name: "AzithroSync®",
    generic: "Azithromycin Dihydrate USP",
    therapeutic: "Antibiotic",
    dosage: "Capsule",
    strength: "500 mg",
    packSize: "1 x 6 Blister Pack",
    indications:
      "Broad-spectrum macrolide antibiotic prescribed for targeted respiratory, ENT, and soft-tissue infections.",
    precautions:
      "Complete the full prescribed course. Never self-medicate with antibiotics.",
    boxStyle: "box",
    primaryColor: "#0f766e",
    accentColor: "#5eead4",
    code: "AZ",
    image: "/images/products/capsule-rx.jpg",
  },
  {
    id: "calcicare-d",
    name: "CalciCare D®",
    generic: "Calcium Carbonate + Vitamin D3",
    therapeutic: "Bone & Supplement",
    dosage: "Tablet",
    strength: "500 mg + 400 IU",
    packSize: "30 Film-Coated Tablets",
    indications:
      "Supports bone mineral density, calcium balance, and preventive care for osteopenia and aging adults.",
    precautions:
      "Take with meals for optimal absorption. Consult your doctor if you have a history of kidney stones.",
    boxStyle: "tall",
    primaryColor: "#0284c7",
    accentColor: "#14b8a6",
    code: "CD3",
    image: "/images/products/supplement-bottle.jpg",
  },
  {
    id: "montesync-10",
    name: "MonteSync® 10",
    generic: "Montelukast Sodium USP",
    therapeutic: "Respiratory",
    dosage: "Tablet",
    strength: "10 mg",
    packSize: "3 x 10 Blister Strips",
    indications:
      "Preventive management of asthma, seasonal allergic rhinitis, and exercise-induced bronchoconstriction.",
    precautions:
      "Take once daily in the evening. Not intended for relief of acute asthma attacks.",
    boxStyle: "strips",
    primaryColor: "#0d9488",
    accentColor: "#38bdf8",
    code: "MS",
    image: "/images/products/tablet-gastro.jpg",
  },
  {
    id: "esosync-20",
    name: "EsoSync® 20",
    generic: "Esomeprazole Magnesium Trihydrate USP",
    therapeutic: "Gastrointestinal",
    dosage: "Capsule",
    strength: "20 mg / 40 mg Delayed-Release",
    packSize: "5 x 10 Blister Strips",
    indications:
      "Sustained acid suppression for GERD, NSAID-associated ulcer protection, and Zollinger-Ellison syndrome.",
    precautions:
      "Take at least one hour before meals. Long-term therapy should be reviewed by a physician.",
    boxStyle: "box",
    primaryColor: "#0284c7",
    accentColor: "#2dd4bf",
    code: "ES",
    image: "/images/products/capsule-rx.jpg",
  },
  {
    id: "cefurosync-500",
    name: "CefuroSync® 500",
    generic: "Cefuroxime Axetil USP",
    therapeutic: "Antibiotic",
    dosage: "Tablet",
    strength: "250 mg / 500 mg",
    packSize: "2 x 7 Blister Strips",
    indications:
      "Second-generation cephalosporin antibiotic for respiratory, sinus, ear, and urinary tract infections.",
    precautions:
      "Take after food for better absorption. Prescription required; inform doctor of penicillin allergy.",
    boxStyle: "duo",
    primaryColor: "#0d9488",
    accentColor: "#0284c7",
    code: "CF",
    image: "/images/products/tablet-gastro.jpg",
  },
  {
    id: "vitasync-zinc",
    name: "VitaSync® Zinc",
    generic: "Elemental Zinc + Multivitamin Complex",
    therapeutic: "Bone & Supplement",
    dosage: "Suspension",
    strength: "20 mg / 5 ml",
    packSize: "100 ml Amber Bottle",
    indications:
      "Supports immune function, pediatric recovery after acute diarrhea, and nutritional supplementation.",
    precautions:
      "Follow age-appropriate dosing provided by your pediatrician or registered physician.",
    boxStyle: "tall",
    primaryColor: "#0284c7",
    accentColor: "#14b8a6",
    code: "VZ",
    image: "/images/products/supplement-bottle.jpg",
  },
];

export const NEWSROOM_ITEMS: NewsroomItem[] = [
  {
    id: "news-1",
    title: "Sync Healthcare Expands Next-Gen GI & Cardiac Formulation Line",
    date: "December 18, 2026",
    category: "Launch",
    summary:
      "Four upgraded suspension and blister-strip formulations introduced with enhanced bioavailability and temperature stability.",
    details:
      "Our pharmaceutical quality assurance team completed multi-stage clinical validation for Abicon® Max and Acecard® XR lines. Designed for rapid patient comfort and strict GMP compliance, every batch is tracked digitally from production to verified hospital pharmacies.",
    image: "/images/hero/slide-diagnostics.jpg",
  },
  {
    id: "news-2",
    title: "AI-Assisted Prescription Verification Now Live Across 210+ Doctors",
    date: "December 10, 2026",
    category: "Milestone",
    summary:
      "Digital drug-interaction alerts now assist specialists directly during video and in-clinic consultations.",
    details:
      "Sync Healthcare integrated smart dosage and allergy cross-checks into doctor consultation workflows, reducing prescription errors and helping patients receive safer, evidence-based medication plans.",
    image: "/images/hero/slide-emergency.jpg",
  },
  {
    id: "news-3",
    title: "Pediatric Care Awareness Week & Free Wellness Screening",
    date: "November 28, 2026",
    category: "Event",
    summary:
      "Over 1,200 families joined our pediatric nutrition, vaccination, and early growth tracking sessions.",
    details:
      "Led by board-certified pediatricians, the week-long program highlighted safe OTC practices, hydration protocols, and timely specialist consultations for infants and school-age children.",
    image: "/images/hero/slide-pediatric-2.jpg",
  },
  {
    id: "news-4",
    title: "ISO-Certified Cold Chain Distribution Network Upgraded",
    date: "November 14, 2026",
    category: "Research",
    summary:
      "Automated IoT thermal monitoring now safeguards sensitive biologics and pediatric suspensions nationwide.",
    details:
      "Real-time sensors track humidity and temperature across storage depots and hospital delivery vans, guaranteeing peak efficacy and full regulatory transparency.",
    image: "/images/departments/microbiology.jpg",
  },
];

export const ARTICLE_ITEMS: ArticleItem[] = [
  {
    id: "art-1",
    title: "Understanding Acid Reflux: When to Use Alginate Therapy vs. PPIs",
    author: "Dr. Rashed Miah",
    role: "Gastroenterology Consultant",
    date: "December 15, 2026",
    readTime: "5 min read",
    category: "Digestive Health",
    excerpt:
      "Learn how raft-forming alginate suspensions relieve sudden heartburn within minutes, and when longer-acting acid suppressants are recommended.",
    content:
      "Occasional heartburn after heavy or spicy meals often responds quickly to sodium alginate combinations that create a gentle floating barrier on stomach acid. Persistent symptoms occurring more than twice a week warrant evaluation by a gastroenterologist, who may prescribe targeted proton pump inhibitors alongside dietary adjustments.",
    image: "/images/departments/pathology.jpg",
  },
  {
    id: "art-2",
    title: "Daily Blood Pressure Habits That Strengthen Long-Term Heart Health",
    author: "Dr. Tanvir Ahmed",
    role: "Senior Cardiologist",
    date: "December 06, 2026",
    readTime: "6 min read",
    category: "Heart Care",
    excerpt:
      "Consistent medication timing, sodium awareness, and home BP logging can dramatically lower cardiovascular risks.",
    content:
      "Hypertension is often silent, making regular monitoring essential. Patients prescribed ACE inhibitors or calcium channel blockers should maintain consistent dosing times, pair treatment with 30 minutes of brisk daily walking, and share weekly blood pressure logs during follow-up telehealth visits.",
    image: "/images/departments/surgery.jpg",
  },
  {
    id: "art-3",
    title: "Safe Medication Storage & Dosing Tips for Parents",
    author: "Dr. Olivia Lawrence",
    role: "Pediatric Specialist",
    date: "November 22, 2026",
    readTime: "4 min read",
    category: "Pediatrics",
    excerpt:
      "Simple rules every family should follow when measuring liquid suspensions, checking expiry dates, and storing pediatric medicines.",
    content:
      "Always use the calibrated dosing syringe or cup provided inside the medicine box rather than household spoons. Keep every liquid suspension tightly sealed away from heat and moisture, label opening dates clearly, and verify weight-based doses with your pediatrician.",
    image: "/images/specialists/doc-child.jpg",
  },
  {
    id: "art-4",
    title: "Antibiotic Stewardship: Why Finishing Your Prescribed Course Matters",
    author: "Dr. Farzana Akter",
    role: "Internal Medicine Physician",
    date: "November 09, 2026",
    readTime: "5 min read",
    category: "Wellness",
    excerpt:
      "Preventing antimicrobial resistance starts with taking antibiotics only when clinically indicated and completing every prescribed dose.",
    content:
      "Stopping an antibiotic course early once symptoms fade allows resilient bacteria to survive and multiply. Viral colds and most seasonal sore throats do not require antibiotics. Always consult a BMDC-verified doctor before starting any antimicrobial medicine.",
    image: "/images/specialists/lab-sample.jpg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Advanced Clinical Diagnostics Lab",
    category: "Diagnostics",
    image: "/images/departments/pathology.jpg",
    caption: "Automated molecular pathology and same-day precision lab reporting.",
  },
  {
    id: "gal-2",
    title: "Sterile Microbiology Suite",
    category: "Diagnostics",
    image: "/images/departments/microbiology.jpg",
    caption: "Quality-controlled testing ensuring safe, accurate clinical results.",
  },
  {
    id: "gal-3",
    title: "Modern Surgical & Procedure Wing",
    category: "Facilities",
    image: "/images/departments/surgery.jpg",
    caption: "Fully equipped operating theaters staffed by specialist teams.",
  },
  {
    id: "gal-4",
    title: "24/7 Rapid Emergency Response",
    category: "Care",
    image: "/images/hero/slide-emergency.jpg",
    caption: "Dedicated triage and resuscitation readiness around the clock.",
  },
  {
    id: "gal-5",
    title: "Gentle Pediatric Consultation Wing",
    category: "Care",
    image: "/images/hero/slide-pediatric-2.jpg",
    caption: "Child-friendly spaces led by experienced pediatricians.",
  },
  {
    id: "gal-6",
    title: "Verified Senior Medical Consultants",
    category: "Specialists",
    image: "/images/specialists/doc-1.jpg",
    caption: "210+ BMDC-verified doctors across 15+ medical specialties.",
  },
  {
    id: "gal-7",
    title: "Sample Collection & Rapid Screening",
    category: "Facilities",
    image: "/images/specialists/lab-sample.jpg",
    caption: "Hygienic diagnostic sample handling with strict cold-chain control.",
  },
  {
    id: "gal-8",
    title: "High-Tesla Diagnostic Imaging",
    category: "Diagnostics",
    image: "/images/hero/slide-diagnostics.jpg",
    caption: "AI-supported imaging suites delivering rapid clinical insights.",
  },
];
