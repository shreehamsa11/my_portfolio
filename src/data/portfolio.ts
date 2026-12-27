import data from "./site.json";
export type Entry = {
  title: string;
  description: string;
  image?: string;
  url?: string;
  date?: string;
  tags?: string;
  download?: string;
  technology?: string;
  status?: string;
  draft?: boolean;
};
export const site: {
  [K in keyof typeof data]: (typeof data)[K] extends unknown[]
    ? Entry[]
    : string;
} = data;
export const nav: Record<string, string> = {
  about: "About",
  "womens-health": "Women’s Health",
  ayurveda: "Ayurveda",
  experience: "Experience",
  research: "Research",
  "ai-projects": "AI & Projects",
  articles: "Articles",
  videos: "Videos",
  certifications: "Certifications",
  contact: "Contact",
  privacy: "Privacy",
  "medical-disclaimer": "Medical Disclaimer",
  accessibility: "Accessibility",
};
export const career = [
  [
    "December 2024 – Present",
    "Physician Assistant, OBG",
    "Sanjeevini Heart and Multi Speciality Hospital, Bengaluru",
    "Outpatient and emergency assessment, inpatient monitoring, Pap smear collection and surgical assistance.",
  ],
  [
    "January 2022 – October 2024",
    "Physician Assistant, OBG",
    "People Tree Hospital, Bengaluru",
    "Patient histories, clinical documentation, ward rounds and assistance during surgery.",
  ],
  [
    "November 2021",
    "MS (Ayu) · Prasooti Tantra Evam Stree Roga",
    "Sri Kalabyraveshwara Swamy Ayurvedic Medical College Hospital and Research Centre, RGUHS",
    "Ayurvedic obstetrics and gynaecology.",
  ],
  [
    "May 2017 – May 2018",
    "Rotatory internship",
    "Sri Sri College of Ayurvedic Science and Research Hospital, Bengaluru",
    "Supervised rotations across hospital departments.",
  ],
  [
    "February 2017",
    "BAMS",
    "Sri Sri College of Ayurvedic Science and Research Hospital, RGUHS",
    "Bachelor of Ayurvedic Medicine and Surgery.",
  ],
];
export const conditions = [
  [
    "pcos",
    "PCOS / PCOD",
    "Polycystic ovary syndrome is a hormonal condition that can affect ovulation, periods and skin.",
    "In Ayurveda, I consider changes in Artava (menstrual function) alongside Kapha and Agni (digestion). I review your cycle pattern, metabolic health and fertility goals to personalise nutrition, movement and care for irregular periods.",
  ],
  [
    "period-pain",
    "Dysmenorrhoea",
    "Dysmenorrhoea means painful cramps during or just before a period.",
    "Ayurveda describes painful menstruation in the context of Udavartini Yonivyapat and Apana Vata, associated with downward movement. I look at when cramps begin, how they affect you and whether further assessment is needed, then tailor food choices, warmth and gentle movement to your comfort.",
  ],
  [
    "heavy-bleeding",
    "Heavy menstrual bleeding",
    "Heavy menstrual bleeding is menstrual blood loss that interferes with daily life.",
    "In Ayurveda, excessive menstrual flow is discussed as Asrigdara. I assess the duration and volume of bleeding, review your blood count and investigate possible causes before tailoring care and iron-rich food choices to your needs.",
  ],
  [
    "irregular-periods",
    "Irregular periods",
    "Irregular periods occur when the time between cycles varies considerably.",
    "I consider the timing and character of Artava (menstrual flow) and the role of Apana Vata. I review your cycle records, stress, sleep and hormonal history to guide individualised nutrition, lifestyle changes and follow-up.",
  ],
  [
    "amenorrhoea",
    "Amenorrhoea",
    "Periods do not begin as expected or stop for several months.",
    "The Ayurvedic term Anartava describes absent menstruation. I first explore possible causes, including pregnancy when relevant, then consider nourishment of the body’s tissues (Dhatu) and adapt nutrition and activity to your health history.",
  ],
  [
    "pms",
    "Premenstrual symptoms",
    "Premenstrual symptoms are recurring mood or physical changes before a period.",
    "I consider the balance of Vata, Pitta and Kapha in relation to your particular pattern of irritability, tenderness or bloating. Together we track symptoms across cycles and adapt meals, rest and movement to the days you need support most.",
  ],
  [
    "fertility",
    "Fertility concerns",
    "Difficulty conceiving can involve either partner.",
    "Ayurveda describes four factors in conception, Ritu (timing), Kshetra (reproductive environment), Ambu (nourishment) and Bija (reproductive cells). I use this framework alongside assessment of both partners to personalise preconception care and coordinate fertility referrals when appropriate.",
  ],
  [
    "preconception",
    "Preconception health",
    "Preconception care helps you prepare for pregnancy.",
    "In Ayurveda, Garbhadhana preparations include attention to nutrition and reproductive health before conception. I review your menstrual history, medical conditions and medicines, then tailor food choices and discuss folic acid and preconception screening.",
  ],
  [
    "pregnancy",
    "Pregnancy-related support",
    "Antenatal care monitors maternal health and fetal development.",
    "Garbhini Paricharya is the Ayurvedic tradition of caring for a woman throughout pregnancy. I adapt dietary and comfort measures to your stage of pregnancy, appetite and symptoms, alongside antenatal visits and obstetric monitoring.",
  ],
  [
    "postpartum",
    "Postpartum wellbeing",
    "Recovery after birth includes physical and emotional changes.",
    "Sutika Paricharya describes Ayurvedic care after childbirth. I listen to your birth experience and consider feeding, sleep and emotional wellbeing when planning nourishing meals, rest and a gradual return to movement with your maternity team.",
  ],
  [
    "menopause",
    "Perimenopause and menopause",
    "Perimenopause is the transition leading up to menopause, when menstrual periods end.",
    "Ayurveda calls the cessation of periods Rajonivritti. I consider changes in Vata and Pitta alongside your experience of hot flushes, sleep and mood, then personalise food choices, activity and support for bone health.",
  ],
  [
    "discharge",
    "Leucorrhoea / white discharge",
    "Clear or white vaginal discharge can be normal.",
    "Ayurvedic texts discuss white discharge as Shweta Pradara. I ask about changes in amount, colour, odour and discomfort and arrange examination or testing when indicated. Care is tailored to the cause, with guidance on gentle hygiene and individual needs.",
  ],
  [
    "wellness",
    "General reproductive wellness",
    "Reproductive wellness includes preventive care across every stage of life.",
    "In Ayurveda, Swasthavritta refers to practices that help maintain health. I consider your Prakriti (individual constitution), stage of life and personal goals when discussing nutrition, movement and appropriate preventive screening.",
  ],
].map(([slug, title, description, plan], i) => ({
  slug,
  title,
  description,
  plan,
  scope: [0, 1, 2, 6, 7, 8, 9].includes(i)
    ? "Hospital clinical exposure"
    : "Educational topic",
}));
export const therapies = [
  [
    "panchakarma",
    "Panchakarma",
    "A group of traditional procedures used in Ayurveda for purification.",
    "Panchakarma is a group of five traditional Ayurvedic cleansing procedures, including nasal administration of medicated preparations and medicated enemas.",
  ],
  [
    "sthanika-chikitsa",
    "Sthanika Chikitsa",
    "Local therapies directed at a specific area of discomfort.",
    "Sthanika Chikitsa is the local application of Ayurvedic preparations to a specific part of the body using methods such as washes, pastes or dressings.",
  ],
  [
    "yoni-prakshalana",
    "Yoni Prakshalana",
    "Traditional vaginal cleansing with prepared liquids.",
    "Yoni Prakshalana is a traditional vaginal wash that uses a prepared herbal liquid.",
  ],
  [
    "yoni-pichu",
    "Yoni Pichu",
    "Traditional local application using a medicated swab.",
    "Yoni Pichu involves placing a soft cotton pad soaked in a medicated oil or other Ayurvedic preparation in the vagina.",
  ],
  [
    "yoni-kshara-karma",
    "Yoni Kshara Karma",
    "A traditional use of alkaline preparations on selected lesions.",
    "Yoni Kshara Karma is the precise application of a plant-derived alkaline preparation, called Kshara, to a small area of affected tissue.",
  ],
  [
    "uttara-basti",
    "Uttara Basti",
    "An invasive traditional instillation procedure described in reproductive care.",
    "Uttara Basti involves introducing a medicated liquid into the uterus or urinary tract through a narrow tube.",
  ],
  [
    "dinacharya",
    "Dinacharya",
    "Daily routines for meals, movement, sleep and hygiene.",
    "Dinacharya is the Ayurvedic practice of organising daily activities such as waking, personal hygiene, meals, movement and rest into a regular routine.",
  ],
].map(([slug, title, description, brief], i) => ({
  slug,
  title,
  description,
  brief,
  scope: i === 6 ? "Education" : "Training background",
}));
export const papers = [
  [
    "conceptual-review",
    "Garbhopaghatakara Bhava – A Conceptual Review",
    "2021",
    "International Journal of Modern Pharmaceutical Research",
    "A review of traditional concepts concerning factors that may affect pregnancy.",
    "https://ijmpronline.com/admin/assets/article_issue/1611973307.pdf",
  ],
  [
    "yoni-arshas",
    "Management of Yoni Arshas (Fibroepithelial Polyp) through Ayurveda – A Case Report",
    "31 December 2020",
    "Journal of Ayurveda and Integrated Medical Sciences",
    "A single clinical case concerning a fibroepithelial polyp.",
    "https://jaims.in/jaims/article/view/1165/1191",
  ],
  [
    "dissertation",
    "A Comparative Clinical Study to Evaluate the Efficacy of Sahachara Taila Matra Basti and Dhanvantaram Taila Matra Basti in the Management of Udavartini Yonivyapat w.s.r. to Primary Dysmenorrhoea.",
    "",
    "Postgraduate dissertation",
    "A comparison of two Ayurvedic oil preparations in the context of primary period pain.",
    "",
  ],
].map(([slug, title, date, scope, description, url]) => ({
  slug,
  title,
  date,
  scope,
  description,
  url,
}));
export const groups = {
  "womens-health": conditions,
  ayurveda: therapies,
  research: papers,
};
export const routes = [
  "",
  ...Object.keys(nav),
  ...Object.entries(groups).flatMap(([key, list]) =>
    list.map((x) => key + "/" + x.slug),
  ),
];
