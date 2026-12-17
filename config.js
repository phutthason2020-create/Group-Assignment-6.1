/**
 * วิทยาลัยเทคโนโลยีขอนแก่น (Khonkaen Technology College - P.TECH)
 * Portal Configuration — Customize campus details, departments, and optional submission webhook.
 */
window.PTECH_CONFIG = {
  universityNameTh: "วิทยาลัยเทคโนโลยีขอนแก่น (P.TECH)",
  universityNameEn: "Khonkaen Technology College (P.TECH)",
  shortBrand: "P.TECH",
  mottoTh: "ทักษะเด่น เน้นคุณธรรม นำเทคโนโลยี",
  mottoEn: "Distinct Skills, Strong Ethics, Leading Technology",
  campusTh: "123 หมู่ 14 ถนนมิตรภาพ ต.ในเมือง อ.เมือง จ.ขอนแก่น 40000",
  campusEn: "123 Moo 14, Mittraphap Rd., Mueang Khon Kaen, Khon Kaen 40000, Thailand",
  officeTh: "งานทะเบียนและวัดผล / ฝ่ายทรัพยากรบุคคล",
  officeEn: "Office of the Registrar & Human Resources",
  supportEmail: "sarabun@tkk.ac.th",
  supportPhone: "043-237463",
  officeHoursTh: "จันทร์–ศุกร์ เวลา 08:00–16:30 น.",
  officeHoursEn: "Mon–Fri, 08:00–16:30 ICT",
  mainWebsiteUrl: "https://tkk.ac.th/",
  mapsUrl: "https://maps.app.goo.gl/L2cqhoB7ZVJsXYyr9",
  social: {
    facebook: "https://www.facebook.com/ptechkhonkaen",
    instagram: "https://www.instagram.com/p.techkk/",
    tiktok: "https://www.tiktok.com/@ptechkk"
  },

  /**
   * Optional: Set a POST endpoint (e.g. Formspree, Google Apps Script Web App, or REST API)
   * to transmit submitted requests to a real backend. When empty (""), requests are
   * saved locally in the browser and exported via official printable PDF.
   */
  submissionEndpoint: "",

  faculties: [
    { id: "mech", th: "สาขาวิชาช่างกลโรงงาน / เทคนิคการผลิต", en: "Machine Shop / Production Technology" },
    { id: "elec", th: "สาขาวิชาช่างไฟฟ้า / ไฟฟ้ากำลัง", en: "Electrical Power Technology" },
    { id: "acc", th: "สาขาวิชาการบัญชี", en: "Accounting" },
    { id: "mkt", th: "สาขาวิชาการตลาด", en: "Marketing" },
    { id: "it", th: "สาขาวิชาเทคโนโลยีสารสนเทศ (IT / ICP)", en: "Information Technology (IT / ICP)" },
    { id: "dbiz", th: "สาขาวิชาเทคโนโลยีธุรกิจดิจิทัล", en: "Digital Business Technology" },
    { id: "lang", th: "สาขาวิชาภาษาต่างประเทศธุรกิจบริการ / ภาษาและการจัดการธุรกิจระหว่างประเทศ", en: "Foreign Languages for Service Business & International Business Management" },
    { id: "admin", th: "ฝ่ายบริหารและงานสนับสนุนสถานศึกษา", en: "College Administration & Academic Support" }
  ]
};
