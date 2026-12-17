(function () {
  "use strict";

  const STORAGE_DRAFT_KEY = "ptech_kk_draft_v2";
  const STORAGE_SUBMISSIONS_KEY = "ptech_kk_submissions_v2";
  const cfg = window.PTECH_CONFIG || {};

  const I18N = {
    th: {
      universityTitle: "วิทยาลัยเทคโนโลยีขอนแก่น",
      portalSubtitle: "KHONKAEN TECHNOLOGY COLLEGE",
      mainSiteLink: "เว็บไซต์หลัก ↗",
      navSubmit: "ขออนุญาตออกจากวิทยาลัย",
      navTrack: "ติดตามสถานะ",
      navGuide: "ระเบียบและขั้นตอน",
      heroEyebrow: "#สายอาชีพพรีเมียมขอนแก่น • งานปกครองและทะเบียน",
      heroHeadingTop: "ระบบคำร้องขออนุญาตออกจากวิทยาลัย",
      heroHeadingHighlight: "วิทยาลัยเทคโนโลยีขอนแก่น",
      heroDesc:
        "ทักษะเด่น เน้นคุณธรรม นำเทคโนโลยี — บริการยื่นคำร้องขออนุญาตออกจากวิทยาลัยสำหรับนักเรียน/นักศึกษา (ปวช. / ปวส.) และบุคลากร ตรวจสอบการรับรอง และพิมพ์บัตร/เอกสารขออนุญาตได้ทันที",
      heroCtaSubmit: "ยื่นคำร้องขออนุญาต",
      heroCtaTrack: "ติดตามสถานะคำร้อง",
      heroStep1: "กรอกข้อมูลคำร้อง",
      heroStep2: "ตรวจสอบภาระผูกพัน",
      heroStep3: "ลงนามอิเล็กทรอนิกส์",
      heroStep4: "พิมพ์ PDF / ติดตามผล",
      noticeBadge: "คำแนะนำ",
      staticNotice:
        "ข้อมูลคำร้องจะถูกบันทึกไว้ในเบราว์เซอร์ของคุณเพื่อติดตามสถานะ และสามารถสั่งพิมพ์เป็นเอกสาร PDF ทางการเพื่อยื่นต่อฝ่ายงานทะเบียนและวัดผล วิทยาลัยเทคโนโลยีขอนแก่น",
      webhookNotice:
        "เชื่อมต่อระบบส่งข้อมูลออนไลน์แล้ว คำร้องที่ยื่นจะถูกส่งไปยังหน่วยงานและบันทึกในเครื่องเพื่อติดตามสถานะและพิมพ์เอกสาร PDF",
      selectRoleHeading: "1. เลือกประเภทคำร้องขออนุญาตออกจากวิทยาลัย",
      selectRoleDesc:
        "กรุณาเลือกว่าคุณต้องการยื่นคำร้องในฐานะนักเรียน/นักศึกษา (ปวช. / ปวส.) หรือบุคลากร/ครูผู้สอน",
      roleStudentTitle: "นักเรียน / นักศึกษา — ขออนุญาตออกจากวิทยาลัย",
      roleStudentSub: "ระดับประกาศนียบัตรวิชาชีพ (ปวช.) และ ปวส.",
      roleStaffTitle: "ครูผู้สอน / บุคลากร — ขออนุญาตออกจากวิทยาลัย",
      roleStaffSub: "คณาจารย์ ครูผู้สอน และเจ้าหน้าที่สายสนับสนุน",
      step1Title: "ข้อมูลผู้ยื่นคำร้อง",
      step2Title: "รายละเอียดการขออนุญาต",
      step3Title: "การรับรองและลงนาม",
      step4Title: "ตรวจสอบและยื่นคำร้อง",
      sec1Heading: "ข้อมูลผู้ยื่นคำร้อง",
      sec1Sub: "ระบุรหัสประจำตัว สาขาวิชา และข้อมูลติดต่อของคุณให้ถูกต้อง",
      lblFullName: "ชื่อ–นามสกุล (พร้อมคำนำหน้า)",
      lblStudentId: "รหัสนักศึกษา",
      lblStaffId: "รหัสประจำตัวบุคลากร",
      lblNationalId: "เลขบัตรประชาชน / หนังสือเดินทาง (4 หลักท้ายหรืออ้างอิง)",
      lblFaculty: "สาขาวิชา / ฝ่ายงาน",
      lblProgram: "สาขางาน / กลุ่มเรียน",
      lblPosition: "ตำแหน่งงาน / หน้าที่รับผิดชอบ",
      lblLevel: "ระดับชั้น / ชั้นปี",
      lblEmpType: "ประเภทบุคลากร",
      lblEmail: "อีเมลติดต่อ",
      lblPhone: "เบอร์โทรศัพท์มือถือ",
      sec2Heading: "รายละเอียดการขออนุญาตออกจากวิทยาลัย",
      sec2Sub: "ระบุวันที่ เวลาที่ขออนุญาต เหตุผล และผู้ติดต่อประสานงาน",
      lblEffectiveDate: "วันที่ขออนุญาตออกจากวิทยาลัย",
      lblTerm: "ช่วงเวลาที่ขออนุญาต / เวลากลับ",
      lblNotice: "ช่วงเวลาที่ขออนุญาต / การปฏิบัติงาน",
      lblReasonCat: "เหตุผลหลักในการขออนุญาตออกจากวิทยาลัย",
      lblReasonDetail: "คำชี้แจงเพิ่มเติม / รายละเอียดสถานที่ปลายทาง",
      lblAdvisor: "ชื่อครูที่ปรึกษา",
      lblSupervisor: "ชื่อหัวหน้าแผนก / ผู้บังคับบัญชา",
      lblGuardian: "ชื่อผู้ปกครองและเบอร์โทรติดต่อ",
      lblEmergency: "ผู้ติดต่อฉุกเฉินและเบอร์โทร (ถ้ามี)",
      lblAddress: "ที่อยู่หรือสถานที่ติดต่อระหว่างออกนอกวิทยาลัย",
      sec3Heading: "การรับรองก่อนออกจากวิทยาลัยและลงลายมือชื่อ",
      sec3Sub: "ยืนยันการแจ้งผู้เกี่ยวข้องและลงนามอิเล็กทรอนิกส์เพื่อออกเอกสารอนุญาต",
      clearanceTitle: "รายการตรวจสอบก่อนออกจากวิทยาลัย",
      clearanceHint: "ทำเครื่องหมายในรายการที่คุณดำเนินการเรียบร้อยแล้วหรือรับทราบก่อนยื่นคำร้อง",
      chkLibraryTitle: "การแจ้งครูที่ปรึกษา / ครูประจำวิชา",
      chkLibraryDesc: "ได้แจ้งเหตุผลและความจำเป็นต่อครูที่ปรึกษาหรือครูผู้สอนในคาบเรียนแล้ว",
      chkFinanceTitle: "การแจ้งผู้ปกครองรับทราบ",
      chkFinanceDesc: "ผู้ปกครองหรือผู้ติดต่อฉุกเฉินรับทราบการขออนุญาตออกจากวิทยาลัยแล้ว",
      chkAssetsTitle: "การแสดงบัตรประจำตัว / จุดตรวจรักษาความปลอดภัย",
      chkAssetsDesc: "พร้อมแสดงเอกสารคำร้องและบัตรประจำตัวต่อเจ้าหน้าที่ป้อมยามก่อนออกจากวิทยาลัย",
      chkConsultTitle: "ความรับผิดชอบด้านการเรียน / งานที่ได้รับมอบหมาย",
      chkConsultDesc: "ได้ตรวจสอบคาบเรียน หรืองานที่รับผิดชอบก่อนออกจากบริเวณวิทยาลัยแล้ว",
      uploadTitle: "เอกสารแนบประกอบคำร้อง (ถ้ามี)",
      uploadDesc:
        "เลือกไฟล์ PDF/JPG/PNG เพื่อบันทึกชื่อเอกสารอ้างอิง (เช่น หนังสือยินยอมผู้ปกครอง ใบนัดแพทย์)",
      sigTitle: "ลายมือชื่อผู้ยื่นคำร้อง",
      sigHint: "ลงลายมือชื่อในกรอบด้านล่างด้วยเมาส์หรือหน้าจอสัมผัส",
      btnClearSig: "ล้างลายเซ็น",
      sec4Heading: "ตรวจสอบข้อมูลและคำรับรอง",
      sec4Sub: "กรุณาตรวจสอบความถูกต้องของข้อมูลทั้งหมดก่อนกดยื่นคำร้อง",
      declarationText:
        "ข้าพเจ้าขอรับรองว่าข้อมูลทั้งหมดในคำร้องขออนุญาตออกจากวิทยาลัยฉบับนี้เป็นความจริงทุกประการ และจะปฏิบัติตามระเบียบของวิทยาลัยเทคโนโลยีขอนแก่น (P.TECH) รวมถึงแสดงเอกสารต่อจุดตรวจก่อนออกนอกสถานศึกษา",
      btnNext: "ถัดไป →",
      btnBack: "← ย้อนกลับ",
      btnReview: "ตรวจสอบสรุป →",
      btnClearDraft: "ล้างแบบฟอร์ม",
      btnSubmitFinal: "ยื่นคำร้องขออนุญาต",
      successHeading: "ยื่นคำร้องขออนุญาตออกจากวิทยาลัยเรียบร้อยแล้ว",
      successDesc:
        "ระบบได้บันทึกคำร้องขออนุญาตออกจากวิทยาลัยของคุณสำหรับวิทยาลัยเทคโนโลยีขอนแก่น (P.TECH) เรียบร้อยแล้ว กรุณาบันทึกรหัสอ้างอิงและพิมพ์แบบฟอร์มทางการแสดงต่อเจ้าหน้าที่",
      lblRefCode: "รหัสอ้างอิงคำร้อง",
      btnPreviewForm: "ดูตัวอย่างเอกสารทางการ",
      btnPrintPdf: "พิมพ์ / บันทึกเป็น PDF",
      btnTrackThis: "ติดตามสถานะคำร้องนี้",
      btnNewRequest: "ยื่นคำร้องใหม่",
      trackHeading: "ติดตามสถานะคำร้อง",
      trackSub:
        "กรอกรหัสอ้างอิง (เช่น PTU-KK-2569-1042) หรือรหัสนักศึกษา/รหัสบุคลากร เพื่อตรวจสอบความคืบหน้า",
      btnSearchTrack: "ตรวจสอบสถานะ",
      recentAndDemo: "รหัสอ้างอิงที่บันทึกไว้และตัวอย่าง:",
      guideTitle: "ระเบียบและขั้นตอนการขออนุญาตออกจากวิทยาลัย",
      guideIntro: "แนวปฏิบัติสำหรับวิทยาลัยเทคโนโลยีขอนแก่น (P.TECH) จังหวัดขอนแก่น",
      g1Title: "การขออนุญาตออกจากวิทยาลัยของนักเรียน/นักศึกษา (ปวช. / ปวส.)",
      g1Body:
        "นักเรียน/นักศึกษาที่ประสงค์จะออกนอกบริเวณวิทยาลัยในเวลาเรียน ต้องแจ้งครูที่ปรึกษาและผู้ปกครองรับทราบ พร้อมยื่นเอกสารคำร้องต่อฝ่ายปกครองหรืองานทะเบียนก่อนออกจากวิทยาลัย",
      g2Title: "การขออนุญาตออกจากวิทยาลัยของครูผู้สอนและบุคลากร",
      g2Body:
        "ครูผู้สอนและเจ้าหน้าที่ที่ออกปฏิบัติงานนอกสถานที่หรือมีธุระจำเป็นในเวลาราชการ ควรแจ้งหัวหน้าแผนกหรือผู้บังคับบัญชาทราบล่วงหน้าและบันทึกเวลาเข้า–ออกให้เรียบร้อย",
      g3Title: "การตรวจสอบและแสดงบัตรอนุญาตหน้าประตูวิทยาลัย",
      g3Body:
        "เมื่อได้รับอนุมัติครบทุกขั้นตอน สามารถแสดงรหัสอ้างอิงหรือแบบฟอร์มที่สั่งพิมพ์จากระบบต่อเจ้าหน้าที่รักษาความปลอดภัยบริเวณทางออกของวิทยาลัยได้ทันที",
      contactTitle: "ติดต่อวิทยาลัยเทคโนโลยีขอนแก่น",
      contactSub: "ต้องการความช่วยเหลือเรื่องการเคลียร์ภาระหรือเอกสารด่วน",
      cOfficeLbl: "หน่วยงาน",
      cCampusLbl: "ที่ตั้ง",
      cEmailLbl: "อีเมล",
      cPhoneLbl: "โทรศัพท์",
      cHoursLbl: "เวลาทำการ",
      ctaHeading: "ต้องการคำปรึกษาหรือติดต่อฝ่ายทะเบียน?",
      ctaSub: "ติดต่องานทะเบียนและวัดผล วิทยาลัยเทคโนโลยีขอนแก่น (P.TECH) ในวันและเวลาราชการ",
      ctaCall: "โทร 043-237463",
      ctaContact: "ติดต่อวิทยาลัย",
      footerOrg: "วิทยาลัยเทคโนโลยีขอนแก่น",
      footerMotto: "ทักษะเด่น เน้นคุณธรรม นำเทคโนโลยี — สถานศึกษาอาชีวศึกษาชั้นนำจังหวัดขอนแก่น",
      footerLinksTitle: "เมนูลัด",
      fLinkHome: "หน้าแรกวิทยาลัย",
      fLinkAbout: "รู้จักวิทยาลัย",
      fLinkCalendar: "ปฏิทินการศึกษา",
      fLinkContact: "ติดต่อเรา",
      footerContactTitle: "ติดต่อวิทยาลัย",
      footerSocialTitle: "ติดตาม P.TECH",
      footerMap: "ดูแผนที่ Google Maps ↗",
      footerCopyright: "© 2569 วิทยาลัยเทคโนโลยีขอนแก่น (P.TECH). สงวนลิขสิทธิ์.",
      footerSub: "งานทะเบียนและวัดผล / ฝ่ายทรัพยากรบุคคล • จังหวัดขอนแก่น",
      previewModalTitle: "ตัวอย่างเอกสารราชการ (ขนาด A4)",
      draftSaved: "บันทึกร่างอัตโนมัติแล้ว",
      errRequired: "กรุณากรอกข้อมูลในช่องนี้",
      errEmail: "กรุณากรอกรูปแบบอีเมลให้ถูกต้อง",
      errSignature: "กรุณาลงลายมือชื่อในช่องลายเซ็น",
      errDeclaration: "กรุณายอมรับคำรับรองก่อนยื่นคำร้อง",
      notFound: "ไม่พบข้อมูลคำร้องสำหรับรหัสอ้างอิงหรือรหัสประจำตัวนี้",
      sampleBadge: "ตัวอย่าง",
      statusPending: "อยู่ระหว่างพิจารณา",
      statusApproved: "อนุมัติแล้ว",
      statusWithdrawn: "ยกเลิกคำร้องแล้ว",
      stage1: "ยื่นคำร้องเรียบร้อย",
      stage2: "ครูที่ปรึกษา / หัวหน้าแผนกพิจารณา",
      stage3: "ตรวจสอบการรับรอง / ผู้ปกครอง",
      stage4: "ฝ่ายปกครอง / ผู้บริหาร อนุมัติให้ออก",
      btnWithdrawReq: "ยกเลิกคำร้องนี้",
      confirmWithdraw: "คุณต้องการยกเลิกคำร้องขออนุญาตออกจากวิทยาลัยนี้ใช่หรือไม่?",
      docFormTitleStudent: "แบบฟอร์มขออนุญาตออกจากวิทยาลัย — นักเรียน / นักศึกษา (วิทยาลัยเทคโนโลยีขอนแก่น)",
      docFormTitleStaff: "แบบฟอร์มขออนุญาตออกจากวิทยาลัย — ครูผู้สอน / บุคลากร (วิทยาลัยเทคโนโลยีขอนแก่น)",
      docCampusLine: "123 หมู่ 14 ถนนมิตรภาพ ต.ในเมือง อ.เมือง จ.ขอนแก่น 40000 • โทร 043-237463",
      yes: "ดำเนินการแล้ว",
      no: "รอการตรวจสอบ",
      none: "ไม่มีเอกสารแนบ"
    },
    en: {
      universityTitle: "Khonkaen Technology College",
      portalSubtitle: "P.TECH KHON KAEN • COLLEGE EXIT PERMISSION PORTAL",
      mainSiteLink: "Main Website ↗",
      navSubmit: "Leave College Request",
      navTrack: "Track Status",
      navGuide: "Guidelines & FAQ",
      heroEyebrow: "#KhonKaenPremiumVocational • Student Affairs & Registrar",
      heroHeadingTop: "Permission to Leave College",
      heroHeadingHighlight: "Khonkaen Technology College (P.TECH)",
      heroDesc:
        "Distinct Skills, Strong Ethics, Leading Technology — Submit requests for permission to leave college campus for students (Voc. Cert. / High Voc. Cert.) and staff, verify approvals, and print an official gate pass.",
      heroCtaSubmit: "Submit Request",
      heroCtaTrack: "Track Request Status",
      heroStep1: "Complete Form",
      heroStep2: "Verification Check",
      heroStep3: "E-Signature",
      heroStep4: "Print PDF / Track",
      noticeBadge: "Notice",
      staticNotice:
        "Requests are saved securely in your browser for status tracking and exported as an official printable PDF gate pass to present to Student Affairs or Security at Khonkaen Technology College (P.TECH).",
      webhookNotice:
        "Connected to college submission endpoint. Submitted requests are transmitted online and saved locally for tracking and PDF printing.",
      selectRoleHeading: "1. Select Permission Request Category",
      selectRoleDesc:
        "Choose whether you are requesting permission to leave college as a student (ปวช. / ปวส.) or as faculty/staff.",
      roleStudentTitle: "Student — Permission to Leave College",
      roleStudentSub: "Vocational Certificate (ปวช.) & High Vocational Certificate (ปวส.)",
      roleStaffTitle: "Faculty & Staff — Permission to Leave College",
      roleStaffSub: "Instructors, department heads, and administrative staff",
      step1Title: "Applicant Details",
      step2Title: "Leave Details",
      step3Title: "Approval & Signature",
      step4Title: "Review & Submit",
      sec1Heading: "Applicant Information",
      sec1Sub: "Enter your official college identification, program, and contact details.",
      lblFullName: "Full Name (Title, First & Last Name)",
      lblStudentId: "Student ID",
      lblStaffId: "Employee / Personnel ID",
      lblNationalId: "National ID / Passport (Last 4 Digits or Ref)",
      lblFaculty: "Department / Division",
      lblProgram: "Program Track / Class Group",
      lblPosition: "Position / Role",
      lblLevel: "Program Level / Year",
      lblEmpType: "Employment Category",
      lblEmail: "Email Address",
      lblPhone: "Mobile Phone Number",
      sec2Heading: "College Exit Permission Details",
      sec2Sub: "Specify date, time window, primary reason, and emergency contact.",
      lblEffectiveDate: "Date of Leaving College",
      lblTerm: "Requested Time Window / Return Time",
      lblNotice: "Requested Time Window / Duty Note",
      lblReasonCat: "Primary Reason for Leaving College",
      lblReasonDetail: "Detailed Explanation / Destination",
      lblAdvisor: "Homeroom Advisor Name",
      lblSupervisor: "Department Head / Supervisor",
      lblGuardian: "Parent / Guardian Name & Phone",
      lblEmergency: "Emergency Contact Name & Phone (Optional)",
      lblAddress: "Contact Address / Destination",
      sec3Heading: "Pre-Exit Verification & Digital Signature",
      sec3Sub: "Confirm notifications and provide your signature for the official exit pass.",
      clearanceTitle: "Pre-Exit Verification Checklist",
      clearanceHint: "Check the items you have already completed or acknowledged prior to leaving campus.",
      chkLibraryTitle: "Advisor / Subject Instructor Notification",
      chkLibraryDesc: "Informed my homeroom advisor or class instructor about the reason for leaving.",
      chkFinanceTitle: "Parent / Guardian Acknowledgment",
      chkFinanceDesc: "Parent or emergency contact has been notified of this campus exit request.",
      chkAssetsTitle: "Student / Staff ID & Security Checkpoint",
      chkAssetsDesc: "Ready to present this signed pass and college ID at the security gate.",
      chkConsultTitle: "Class Schedule / Assigned Duties Checked",
      chkConsultDesc: "Reviewed class sessions or duties before leaving the college premises.",
      uploadTitle: "Supporting Documents (Optional)",
      uploadDesc:
        "Attach PDF/JPG/PNG metadata (e.g., parent consent letter, appointment slip). Stored locally as reference filenames.",
      sigTitle: "Applicant E-Signature",
      sigHint: "Sign inside the box below using your mouse or touchscreen.",
      btnClearSig: "Clear Signature",
      sec4Heading: "Review & Official Declaration",
      sec4Sub: "Verify all details carefully before generating your official exit pass.",
      declarationText:
        "I hereby certify that all information provided in this request for permission to leave college is true and accurate, and I will comply with Khonkaen Technology College (P.TECH) campus exit procedures.",
      btnNext: "Continue →",
      btnBack: "← Back",
      btnReview: "Review Summary →",
      btnClearDraft: "Reset Form",
      btnSubmitFinal: "Submit Exit Request",
      successHeading: "Exit Permission Request Submitted",
      successDesc:
        "Your request for permission to leave Khonkaen Technology College (P.TECH) has been recorded. Keep your Reference ID and print the pass to present at the gate.",
      lblRefCode: "Reference Code",
      btnPreviewForm: "Preview Official Form",
      btnPrintPdf: "Print / Save as PDF",
      btnTrackThis: "Track Request Status",
      btnNewRequest: "Submit Another",
      trackHeading: "Track Request Status",
      trackSub:
        "Enter your Reference ID (e.g., PTU-KK-2569-1042) or Student/Employee ID to check approval progress.",
      btnSearchTrack: "Check Status",
      recentAndDemo: "Saved & Sample References:",
      guideTitle: "College Exit Permission Policy Overview",
      guideIntro: "Key procedures for Khonkaen Technology College (P.TECH), Khon Kaen Province.",
      g1Title: "Student Exit Permission (Voc. Cert. / High Voc. Cert.)",
      g1Body:
        "Students leaving the campus during school hours must notify their Homeroom Advisor and Parent/Guardian and present the approved form at Student Affairs or the security gate.",
      g2Title: "Faculty & Staff Exit Permission",
      g2Body:
        "Instructors and staff leaving for off-campus duties or urgent matters during working hours should notify their Department Head and log their departure and return times.",
      g3Title: "Security Gate Verification",
      g3Body:
        "Once approved, present your Reference ID or printed official form to the college security officer when exiting the campus.",
      contactTitle: "Khonkaen Technology College Support",
      contactSub: "Need assistance with clearance or urgent academic records?",
      cOfficeLbl: "Office",
      cCampusLbl: "Location",
      cEmailLbl: "Email",
      cPhoneLbl: "Telephone",
      cHoursLbl: "Service Hours",
      ctaHeading: "Need guidance or Registrar support?",
      ctaSub: "Contact the Office of the Registrar at Khonkaen Technology College (P.TECH) during office hours.",
      ctaCall: "Call 043-237463",
      ctaContact: "Contact College",
      footerOrg: "Khonkaen Technology College",
      footerMotto: "Distinct Skills, Strong Ethics, Leading Technology — Vocational Education Leader in Khon Kaen.",
      footerLinksTitle: "Quick Links",
      fLinkHome: "College Home",
      fLinkAbout: "About P.TECH",
      fLinkCalendar: "Academic Calendar",
      fLinkContact: "Contact Us",
      footerContactTitle: "Contact College",
      footerSocialTitle: "Follow P.TECH",
      footerMap: "View Google Maps ↗",
      footerCopyright: "© 2026 Khonkaen Technology College (P.TECH). All rights reserved.",
      footerSub: "Office of the Registrar & HR • Khon Kaen Province, Thailand",
      previewModalTitle: "Official Document Preview (A4)",
      draftSaved: "Draft auto-saved",
      errRequired: "This field is required.",
      errEmail: "Please enter a valid email address.",
      errSignature: "Please provide your signature in the signature pad.",
      errDeclaration: "You must agree to the official declaration before submitting.",
      notFound: "No request matched that Reference ID or ID number.",
      sampleBadge: "Sample",
      statusPending: "In Review",
      statusApproved: "Approved",
      statusWithdrawn: "Cancelled by Applicant",
      stage1: "Request Submitted",
      stage2: "Advisor / Dept Head Review",
      stage3: "Parent / Duty Verification",
      stage4: "Exit Permission Approved",
      btnWithdrawReq: "Cancel This Request",
      confirmWithdraw: "Are you sure you want to cancel this college exit request?",
      docFormTitleStudent: "Official Student Exit Permission Form (Khonkaen Technology College)",
      docFormTitleStaff: "Official Faculty & Staff Exit Permission Form (Khonkaen Technology College)",
      docCampusLine: "123 Moo 14, Mittraphap Rd., Mueang Khon Kaen 40000 • Tel 043-237463",
      yes: "Completed / Verified",
      no: "Pending Verification",
      none: "None attached"
    }
  };

  const ROLE_OPTIONS = {
    student: {
      levels: [
        { value: "ปวช. 1", th: "ปวช. 1 (ประกาศนียบัตรวิชาชีพ ปีที่ 1)", en: "Voc. Cert. Year 1 (ปวช. 1)" },
        { value: "ปวช. 2", th: "ปวช. 2 (ประกาศนียบัตรวิชาชีพ ปีที่ 2)", en: "Voc. Cert. Year 2 (ปวช. 2)" },
        { value: "ปวช. 3", th: "ปวช. 3 (ประกาศนียบัตรวิชาชีพ ปีที่ 3)", en: "Voc. Cert. Year 3 (ปวช. 3)" },
        { value: "ปวส. 1", th: "ปวส. 1 (ประกาศนียบัตรวิชาชีพชั้นสูง ปีที่ 1)", en: "High Voc. Cert. Year 1 (ปวส. 1)" },
        { value: "ปวส. 2", th: "ปวส. 2 (ประกาศนียบัตรวิชาชีพชั้นสูง ปีที่ 2)", en: "High Voc. Cert. Year 2 (ปวส. 2)" }
      ],
      reasons: [
        { value: "medical", th: "พบแพทย์ / ปัญหาด้านสุขภาพ", en: "Medical appointment / health reasons" },
        { value: "family", th: "ธุระส่วนตัวหรือธุระครอบครัวเร่งด่วน", en: "Personal or urgent family matter" },
        { value: "official", th: "ติดต่อราชการ / หน่วยงานภายนอก", en: "Official business / external agency" },
        { value: "activity", th: "ฝึกงาน / กิจกรรมนอกสถานศึกษา", en: "Internship / off-campus college activity" },
        { value: "other", th: "อื่นๆ (โปรดระบุรายละเอียดด้านล่าง)", en: "Other (specify below)" }
      ]
    },
    staff: {
      levels: [
        { value: "ครูผู้สอนประจำ", th: "ครูผู้สอนประจำ", en: "Full-Time Instructor / Lecturer" },
        { value: "เจ้าหน้าที่ฝ่ายสนับสนุน", th: "เจ้าหน้าที่ฝ่ายสนับสนุน / ธุรการ", en: "Administrative / Support Staff" },
        { value: "หัวหน้าแผนก", th: "หัวหน้าแผนกวิชา / หัวหน้าฝ่าย", en: "Department Head / Division Lead" },
        { value: "บุคลากรตามสัญญาจ้าง", th: "บุคลากรตามสัญญาจ้าง", en: "Contract Personnel" }
      ],
      reasons: [
        { value: "off-campus-duty", th: "ปฏิบัติงานนอกสถานที่ / ประชุมภายนอก", en: "Off-campus duty / external meeting" },
        { value: "official-errand", th: "ติดต่อราชการ / นิเทศนักศึกษาฝึกงาน", en: "Official business / internship supervision" },
        { value: "medical", th: "พบแพทย์ / เหตุผลด้านสุขภาพ", en: "Medical appointment / health reasons" },
        { value: "family", th: "ธุระส่วนตัวหรือดูแลครอบครัว", en: "Personal or family matter" },
        { value: "other", th: "อื่นๆ (โปรดระบุรายละเอียดด้านล่าง)", en: "Other (specify below)" }
      ]
    }
  };

  const SAMPLE_SUBMISSIONS = [
    {
      refId: "PTU-KK-2569-1042",
      isSample: true,
      role: "student",
      status: "pending",
      stageIndex: 2,
      submittedAt: "2026-12-10T09:30:00+07:00",
      fullName: "นางสาวพิมพ์ชนก ศรีใส",
      universityId: "6620108821",
      nationalId: "XXXX-XXXX-4910",
      faculty: "it",
      programOrPosition: "เทคโนโลยีสารสนเทศ (IT)",
      academicLevel: "ปวส. 1",
      email: "pimchanok.s@tkk.ac.th",
      phone: "089-555-0142",
      effectiveDate: "2026-12-17",
      termOrNotice: "10:30–13:00 น.",
      reasonCategory: "medical",
      reasonDetail: "ขออนุญาตออกไปพบแพทย์ตามนัดที่โรงพยาบาลขอนแก่น และจะกลับเข้าเรียนในช่วงบ่าย",
      advisorName: "อ.วิโรจน์ ขอนแก่น",
      guardianContact: "นายสมพงษ์ ศรีใส (081-555-0199)",
      forwardingAddress: "โรงพยาบาลขอนแก่น ถ.ศรีจันทร์ อ.เมือง จ.ขอนแก่น 40000",
      clearance: { library: true, finance: true, assets: false, consultation: true },
      attachments: ["ใบนัดแพทย์.pdf"],
      signatureDataUrl: ""
    },
    {
      refId: "PTU-KK-2569-0891",
      isSample: true,
      role: "staff",
      status: "approved",
      stageIndex: 3,
      submittedAt: "2026-12-15T08:45:00+07:00",
      fullName: "นายอนุวัฒน์ ชัยภูมิ",
      universityId: "EMP-KK-0318",
      nationalId: "XXXX-XXXX-7721",
      faculty: "mech",
      programOrPosition: "ครูผู้สอนแผนกช่างกลโรงงาน",
      academicLevel: "ครูผู้สอนประจำ",
      email: "anuwat.c@tkk.ac.th",
      phone: "086-444-8910",
      effectiveDate: "2026-12-16",
      termOrNotice: "13:00–16:30 น.",
      reasonCategory: "official-errand",
      reasonDetail: "ออกนิเทศนักศึกษาฝึกงาน ณ สถานประกอบการในเขตอำเภอเมืองขอนแก่น",
      advisorName: "ผอ.ชัยวัฒน์ พงษ์พัฒน์",
      guardianContact: "นางสุนีย์ ชัยภูมิ (081-444-7722)",
      forwardingAddress: "นิคมอุตสาหกรรมขอนแก่น อ.เมือง จ.ขอนแก่น 40000",
      clearance: { library: true, finance: true, assets: true, consultation: true },
      attachments: ["บันทึกข้อความออกนิเทศ.pdf"],
      signatureDataUrl: ""
    }
  ];

  // State — Thai is default!
  let currentLang = "th";
  let currentRole = "student";
  let currentStep = 1;
  let lastCreatedRecord = null;
  let hasSignature = false;

  const form = document.getElementById("resignation-form");
  const canvas = document.getElementById("signature-pad");
  const ctx = canvas.getContext("2d");

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.th[key] || key;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getFacultyLabel(id) {
    const found = (cfg.faculties || []).find((f) => f.id === id);
    if (!found) return id || "-";
    return currentLang === "th" ? found.th : found.en;
  }

  function getOptionLabel(group, value) {
    const list = (ROLE_OPTIONS[group] && ROLE_OPTIONS[group].levels) || [];
    const reasons = (ROLE_OPTIONS[group] && ROLE_OPTIONS[group].reasons) || [];
    const found = [...list, ...reasons].find((item) => item.value === value);
    return found ? (currentLang === "th" ? found.th : found.en) : value;
  }

  function formatDateDisplay(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString(currentLang === "th" ? "th-TH" : "en-GB", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  function applyConfig() {
    const officeEl = document.getElementById("cfg-office");
    const campusEl = document.getElementById("cfg-campus");
    const emailEl = document.getElementById("cfg-email");
    const phoneEl = document.getElementById("cfg-phone");
    const hoursEl = document.getElementById("cfg-hours");
    const noticeEl = document.getElementById("mode-notice-text");
    const footerAddrEl = document.getElementById("footer-address");

    if (officeEl) officeEl.textContent = currentLang === "th" ? cfg.officeTh : cfg.officeEn;
    if (campusEl) campusEl.textContent = currentLang === "th" ? cfg.campusTh : cfg.campusEn;
    if (footerAddrEl) footerAddrEl.textContent = currentLang === "th" ? cfg.campusTh : cfg.campusEn;
    if (emailEl && cfg.supportEmail) {
      emailEl.textContent = cfg.supportEmail;
      emailEl.href = `mailto:${cfg.supportEmail}`;
    }
    if (phoneEl && cfg.supportPhone) phoneEl.textContent = cfg.supportPhone;
    if (hoursEl) hoursEl.textContent = currentLang === "th" ? cfg.officeHoursTh : cfg.officeHoursEn;
    if (noticeEl) {
      noticeEl.textContent = cfg.submissionEndpoint ? t("webhookNotice") : t("staticNotice");
    }
  }

  function populateDropdowns(preserveValues = true) {
    const facultySelect = document.getElementById("faculty");
    const levelSelect = document.getElementById("academicLevel");
    const reasonSelect = document.getElementById("reasonCategory");

    const prevFaculty = preserveValues ? facultySelect.value : "";
    const prevLevel = preserveValues ? levelSelect.value : "";
    const prevReason = preserveValues ? reasonSelect.value : "";

    const placeholderOpt = currentLang === "th" ? "-- กรุณาเลือก --" : "-- Please Select --";

    facultySelect.innerHTML =
      `<option value="">${placeholderOpt}</option>` +
      (cfg.faculties || [])
        .map((f) => `<option value="${escapeHtml(f.id)}">${escapeHtml(currentLang === "th" ? f.th : f.en)}</option>`)
        .join("");

    const roleCfg = ROLE_OPTIONS[currentRole];
    levelSelect.innerHTML =
      `<option value="">${placeholderOpt}</option>` +
      roleCfg.levels
        .map((l) => `<option value="${escapeHtml(l.value)}">${escapeHtml(currentLang === "th" ? l.th : l.en)}</option>`)
        .join("");

    reasonSelect.innerHTML =
      `<option value="">${placeholderOpt}</option>` +
      roleCfg.reasons
        .map((r) => `<option value="${escapeHtml(r.value)}">${escapeHtml(currentLang === "th" ? r.th : r.en)}</option>`)
        .join("");

    if (prevFaculty) facultySelect.value = prevFaculty;
    if (prevLevel) levelSelect.value = prevLevel;
    if (prevReason) reasonSelect.value = prevReason;
  }

  function updateRoleDependentLabels() {
    const isStaff = currentRole === "staff";
    document.getElementById("lbl-univ-id").textContent = t(isStaff ? "lblStaffId" : "lblStudentId");
    document.getElementById("lbl-program").textContent = t(isStaff ? "lblPosition" : "lblProgram");
    document.getElementById("lbl-level").textContent = t(isStaff ? "lblEmpType" : "lblLevel");
    document.getElementById("lbl-term").textContent = t(isStaff ? "lblNotice" : "lblTerm");
    document.getElementById("lbl-advisor").textContent = t(isStaff ? "lblSupervisor" : "lblAdvisor");
    document.getElementById("lbl-guardian").textContent = t(isStaff ? "lblEmergency" : "lblGuardian");

    const guardianInput = document.getElementById("guardianContact");
    const guardianReqMark = document.querySelector("#field-guardian .req");
    if (isStaff) {
      guardianInput.removeAttribute("required");
      if (guardianReqMark) guardianReqMark.style.display = "none";
    } else {
      guardianInput.setAttribute("required", "required");
      if (guardianReqMark) guardianReqMark.style.display = "inline";
    }

    document.getElementById("fullName").placeholder =
      currentLang === "th" ? "เช่น นายสมชาย ใจดี" : "e.g., Mr. Somchai Jaidee";
    document.getElementById("universityId").placeholder = isStaff
      ? (currentLang === "th" ? "เช่น EMP-KK-0421" : "e.g., EMP-KK-0421")
      : (currentLang === "th" ? "เช่น 6620101045" : "e.g., 6620101045");
    document.getElementById("programOrPosition").placeholder = isStaff
      ? (currentLang === "th" ? "เช่น ครูผู้สอนแผนกเทคโนโลยีสารสนเทศ" : "e.g., IT Instructor / Admin Officer")
      : (currentLang === "th" ? "เช่น เทคโนโลยีสารสนเทศ (IT) ห้อง 1" : "e.g., Information Technology (IT)");
    document.getElementById("termOrNotice").placeholder = isStaff
      ? (currentLang === "th" ? "เช่น 13:00–16:30 น. (ออกปฏิบัติงาน)" : "e.g., 13:00–16:30 (Off-campus duty)")
      : (currentLang === "th" ? "เช่น 10:30–13:00 น. หรือตลอดวัน" : "e.g., 10:30–13:00 or Full Day");

    populateDropdowns(true);
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });
    updateRoleDependentLabels();
    applyConfig();
    if (currentStep === 4) renderReviewSummary();
    renderQuickRefPills();
  }

  function switchView(viewName) {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `view-${viewName}`);
    });
    if (viewName === "track") {
      renderQuickRefPills();
    }
  }

  function goToStep(stepNumber) {
    currentStep = stepNumber;
    document.querySelectorAll(".form-step").forEach((stepEl) => {
      stepEl.classList.toggle("active", Number(stepEl.dataset.step) === stepNumber);
    });
    document.querySelectorAll(".stepper-item").forEach((item) => {
      const s = Number(item.dataset.step);
      item.classList.toggle("active", s === stepNumber);
      item.classList.toggle("completed", s < stepNumber);
    });
    if (stepNumber === 4) {
      renderReviewSummary();
    }
    const workspace = document.getElementById("portal-workspace");
    if (workspace) {
      window.scrollTo({ top: Math.max(0, workspace.offsetTop - 80), behavior: "smooth" });
    }
  }

  function clearStepErrors(stepEl) {
    stepEl.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
    stepEl.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
  }

  function validateStep(stepNumber) {
    const stepEl = document.querySelector(`.form-step[data-step="${stepNumber}"]`);
    clearStepErrors(stepEl);
    let valid = true;

    const requiredFields = stepEl.querySelectorAll("[required]");
    requiredFields.forEach((field) => {
      const errEl = document.querySelector(`[data-error-for="${field.name || field.id}"]`);
      const val = field.type === "checkbox" ? field.checked : field.value.trim();

      if (!val) {
        valid = false;
        field.classList.add("invalid");
        if (errEl) {
          errEl.textContent = field.id === "declaration" ? t("errDeclaration") : t("errRequired");
        }
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
        valid = false;
        field.classList.add("invalid");
        if (errEl) errEl.textContent = t("errEmail");
      }
    });

    if (stepNumber === 3 && !hasSignature) {
      valid = false;
      const sigErr = document.querySelector('[data-error-for="signature"]');
      if (sigErr) sigErr.textContent = t("errSignature");
    }

    return valid;
  }

  function setupSignaturePad() {
    let drawing = false;

    function getPoint(evt) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (evt.clientX - rect.left) * scaleX,
        y: (evt.clientY - rect.top) * scaleY
      };
    }

    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#0f172a";

    canvas.addEventListener("pointerdown", (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const pt = getPoint(e);
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y);
      hasSignature = true;
      const sigErr = document.querySelector('[data-error-for="signature"]');
      if (sigErr) sigErr.textContent = "";
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      const pt = getPoint(e);
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();
    });

    const stopDraw = () => {
      drawing = false;
      ctx.closePath();
    };

    canvas.addEventListener("pointerup", stopDraw);
    canvas.addEventListener("pointercancel", stopDraw);

    document.getElementById("clear-signature").addEventListener("click", () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasSignature = false;
    });
  }

  function collectFormData() {
    const fileInput = document.getElementById("supportingFiles");
    const attachments = Array.from(fileInput.files || []).map(
      (f) => `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`
    );

    return {
      role: currentRole,
      fullName: document.getElementById("fullName").value.trim(),
      universityId: document.getElementById("universityId").value.trim(),
      nationalId: document.getElementById("nationalId").value.trim(),
      faculty: document.getElementById("faculty").value,
      programOrPosition: document.getElementById("programOrPosition").value.trim(),
      academicLevel: document.getElementById("academicLevel").value,
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      effectiveDate: document.getElementById("effectiveDate").value,
      termOrNotice: document.getElementById("termOrNotice").value.trim(),
      reasonCategory: document.getElementById("reasonCategory").value,
      reasonDetail: document.getElementById("reasonDetail").value.trim(),
      advisorName: document.getElementById("advisorName").value.trim(),
      guardianContact: document.getElementById("guardianContact").value.trim(),
      forwardingAddress: document.getElementById("forwardingAddress").value.trim(),
      clearance: {
        library: document.getElementById("clearLibrary").checked,
        finance: document.getElementById("clearFinance").checked,
        assets: document.getElementById("clearAssets").checked,
        consultation: document.getElementById("clearConsultation").checked
      },
      attachments,
      signatureDataUrl: hasSignature ? canvas.toDataURL("image/png") : ""
    };
  }

  function renderReviewSummary() {
    const data = collectFormData();
    const isStaff = data.role === "staff";
    const items = [
      { label: t("selectRoleHeading"), value: t(isStaff ? "roleStaffTitle" : "roleStudentTitle") },
      { label: t("lblFullName"), value: data.fullName },
      { label: t(isStaff ? "lblStaffId" : "lblStudentId"), value: data.universityId },
      { label: t("lblNationalId"), value: data.nationalId },
      { label: t("lblFaculty"), value: getFacultyLabel(data.faculty) },
      { label: t(isStaff ? "lblPosition" : "lblProgram"), value: data.programOrPosition },
      { label: t(isStaff ? "lblEmpType" : "lblLevel"), value: getOptionLabel(data.role, data.academicLevel) },
      { label: `${t("lblEmail")} / ${t("lblPhone")}`, value: `${data.email} • ${data.phone}` },
      { label: t("lblEffectiveDate"), value: formatDateDisplay(data.effectiveDate) },
      { label: t(isStaff ? "lblNotice" : "lblTerm"), value: data.termOrNotice },
      { label: t("lblReasonCat"), value: getOptionLabel(data.role, data.reasonCategory), full: true },
      { label: t("lblReasonDetail"), value: data.reasonDetail, full: true },
      { label: t(isStaff ? "lblSupervisor" : "lblAdvisor"), value: data.advisorName },
      { label: t(isStaff ? "lblEmergency" : "lblGuardian"), value: data.guardianContact || "-" },
      { label: t("lblAddress"), value: data.forwardingAddress, full: true }
    ];

    const summaryEl = document.getElementById("review-summary");
    summaryEl.innerHTML = items
      .map(
        (item) => `
        <div class="review-item ${item.full ? "full" : ""}">
          <span>${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.value || "-")}</strong>
        </div>`
      )
      .join("");
  }

  function saveDraft() {
    const data = collectFormData();
    delete data.signatureDataUrl;
    delete data.attachments;
    try {
      localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(data));
      const statusEl = document.getElementById("draft-status");
      if (statusEl) statusEl.textContent = t("draftSaved");
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(STORAGE_DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw);
      if (draft.role && (draft.role === "student" || draft.role === "staff")) {
        setRole(draft.role, false);
      }
      const fieldIds = [
        "fullName",
        "universityId",
        "nationalId",
        "faculty",
        "programOrPosition",
        "academicLevel",
        "email",
        "phone",
        "effectiveDate",
        "termOrNotice",
        "reasonCategory",
        "reasonDetail",
        "advisorName",
        "guardianContact",
        "forwardingAddress"
      ];
      fieldIds.forEach((id) => {
        if (draft[id]) document.getElementById(id).value = draft[id];
      });
      if (draft.clearance) {
        document.getElementById("clearLibrary").checked = Boolean(draft.clearance.library);
        document.getElementById("clearFinance").checked = Boolean(draft.clearance.finance);
        document.getElementById("clearAssets").checked = Boolean(draft.clearance.assets);
        document.getElementById("clearConsultation").checked = Boolean(draft.clearance.consultation);
      }
    } catch (_) {
      // Ignore malformed draft
    }
  }

  function getStoredSubmissions() {
    let userSubs = [];
    try {
      const raw = localStorage.getItem(STORAGE_SUBMISSIONS_KEY);
      if (raw) userSubs = JSON.parse(raw);
    } catch (_) {
      userSubs = [];
    }
    return [...userSubs, ...SAMPLE_SUBMISSIONS];
  }

  function saveUserSubmission(record) {
    let userSubs = [];
    try {
      const raw = localStorage.getItem(STORAGE_SUBMISSIONS_KEY);
      if (raw) userSubs = JSON.parse(raw);
    } catch (_) {
      userSubs = [];
    }
    userSubs.unshift(record);
    localStorage.setItem(STORAGE_SUBMISSIONS_KEY, JSON.stringify(userSubs));
  }

  function updateUserSubmissionStatus(refId, newStatus) {
    try {
      const raw = localStorage.getItem(STORAGE_SUBMISSIONS_KEY);
      if (!raw) return;
      const userSubs = JSON.parse(raw);
      const target = userSubs.find((r) => r.refId === refId);
      if (target) {
        target.status = newStatus;
        localStorage.setItem(STORAGE_SUBMISSIONS_KEY, JSON.stringify(userSubs));
      }
    } catch (_) {
      // Ignore
    }
  }

  function generateRefId() {
    const beYear = new Date().getFullYear() + 543;
    const num = Math.floor(1000 + Math.random() * 9000);
    return `PTU-KK-${beYear}-${num}`;
  }

  function setRole(role, persist = true) {
    currentRole = role;
    document.querySelectorAll(".role-option").forEach((btn) => {
      const active = btn.dataset.role === role;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    updateRoleDependentLabels();
    if (persist) saveDraft();
  }

  function buildOfficialDocumentHtml(record) {
    const isStaff = record.role === "staff";
    const docTitle = t(isStaff ? "docFormTitleStaff" : "docFormTitleStudent");
    const chk = (val) => (val ? `☑ ${t("yes")}` : `☐ ${t("no")}`);

    return `
      <div class="official-sheet">
        <div class="sheet-header">
          <div class="sheet-brand">
            <img src="assets/ptech-logo.png" alt="ตราวิทยาลัยเทคโนโลยีขอนแก่น" width="52" height="52" style="object-fit:contain;border-radius:50%;" />
            <div>
              <h2>${escapeHtml(currentLang === "th" ? cfg.universityNameTh : cfg.universityNameEn)}</h2>
              <p>${escapeHtml(t("docCampusLine"))}</p>
              <p>${escapeHtml(currentLang === "th" ? cfg.officeTh : cfg.officeEn)}</p>
            </div>
          </div>
          <div class="sheet-ref">
            <span>${escapeHtml(t("lblRefCode"))}</span>
            <strong>${escapeHtml(record.refId)}</strong>
            <span>${escapeHtml(formatDateDisplay(record.submittedAt))}</span>
          </div>
        </div>

        <h3 class="sheet-title">${escapeHtml(docTitle)}</h3>

        <table class="sheet-table">
          <tbody>
            <tr>
              <th>${escapeHtml(t("lblFullName"))}</th>
              <td>${escapeHtml(record.fullName)}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t(isStaff ? "lblStaffId" : "lblStudentId"))}</th>
              <td>${escapeHtml(record.universityId)} &nbsp;|&nbsp; ${escapeHtml(t("lblNationalId"))}: ${escapeHtml(record.nationalId)}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t("lblFaculty"))}</th>
              <td>${escapeHtml(getFacultyLabel(record.faculty))}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t(isStaff ? "lblPosition" : "lblProgram"))}</th>
              <td>${escapeHtml(record.programOrPosition)} (${escapeHtml(getOptionLabel(record.role, record.academicLevel))})</td>
            </tr>
            <tr>
              <th>${escapeHtml(t("lblEmail"))} / ${escapeHtml(t("lblPhone"))}</th>
              <td>${escapeHtml(record.email)} &nbsp;|&nbsp; ${escapeHtml(record.phone)}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t("lblEffectiveDate"))}</th>
              <td>${escapeHtml(formatDateDisplay(record.effectiveDate))} &nbsp;|&nbsp; ${escapeHtml(record.termOrNotice)}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t("lblReasonCat"))}</th>
              <td>${escapeHtml(getOptionLabel(record.role, record.reasonCategory))}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t("lblReasonDetail"))}</th>
              <td>${escapeHtml(record.reasonDetail)}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t(isStaff ? "lblSupervisor" : "lblAdvisor"))}</th>
              <td>${escapeHtml(record.advisorName)}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t(isStaff ? "lblEmergency" : "lblGuardian"))}</th>
              <td>${escapeHtml(record.guardianContact || "-")}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t("lblAddress"))}</th>
              <td>${escapeHtml(record.forwardingAddress)}</td>
            </tr>
            <tr>
              <th>${escapeHtml(t("clearanceTitle"))}</th>
              <td>
                <div>${escapeHtml(t("chkLibraryTitle"))}: ${escapeHtml(chk(record.clearance.library))}</div>
                <div>${escapeHtml(t("chkFinanceTitle"))}: ${escapeHtml(chk(record.clearance.finance))}</div>
                <div>${escapeHtml(t("chkAssetsTitle"))}: ${escapeHtml(chk(record.clearance.assets))}</div>
                <div>${escapeHtml(t("chkConsultTitle"))}: ${escapeHtml(chk(record.clearance.consultation))}</div>
              </td>
            </tr>
            <tr>
              <th>${escapeHtml(t("uploadTitle"))}</th>
              <td>${escapeHtml(record.attachments && record.attachments.length ? record.attachments.join(", ") : t("none"))}</td>
            </tr>
          </tbody>
        </table>

        <p style="font-size:0.8rem;color:#334155;margin:0 0 10px;">${escapeHtml(t("declarationText"))}</p>

        <div class="sheet-signatures">
          <div class="sig-box">
            ${record.signatureDataUrl ? `<img src="${record.signatureDataUrl}" alt="Applicant Signature" />` : `<div style="height:46px"></div>`}
            <div class="sig-box-label">${escapeHtml(t("sigTitle"))}: ${escapeHtml(record.fullName)}</div>
          </div>
          <div class="sig-box">
            <div style="height:46px"></div>
            <div class="sig-box-label">${escapeHtml(t(isStaff ? "lblSupervisor" : "lblAdvisor"))}: ${escapeHtml(record.advisorName)}</div>
          </div>
          <div class="sig-box">
            <div style="height:46px"></div>
            <div class="sig-box-label">${escapeHtml(t("chkLibraryTitle"))} / ${escapeHtml(t("chkFinanceTitle"))}</div>
          </div>
          <div class="sig-box">
            <div style="height:46px"></div>
            <div class="sig-box-label">${escapeHtml(currentLang === "th" ? cfg.officeTh : cfg.officeEn)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function openDocumentModal(record) {
    document.getElementById("modal-doc-container").innerHTML = buildOfficialDocumentHtml(record);
    document.getElementById("print-root").innerHTML = buildOfficialDocumentHtml(record);
    document.getElementById("doc-modal").classList.remove("hidden");
  }

  function printDocument(record) {
    document.getElementById("print-root").innerHTML = buildOfficialDocumentHtml(record);
    window.print();
  }

  function renderQuickRefPills() {
    const pillsWrap = document.getElementById("quick-ref-pills");
    if (!pillsWrap) return;
    const all = getStoredSubmissions();
    pillsWrap.innerHTML = all
      .slice(0, 6)
      .map(
        (rec) => `
        <button type="button" class="ref-pill" data-ref="${escapeHtml(rec.refId)}">
          ${escapeHtml(rec.refId)}${rec.isSample ? ` (${escapeHtml(t("sampleBadge"))})` : ""}
        </button>`
      )
      .join("");
  }

  function renderTrackResult(query) {
    const resultEl = document.getElementById("track-result");
    const q = (query || "").trim().toLowerCase();
    if (!q) {
      resultEl.classList.add("hidden");
      return;
    }

    const all = getStoredSubmissions();
    const record = all.find(
      (r) => r.refId.toLowerCase() === q || (r.universityId && r.universityId.toLowerCase() === q)
    );

    resultEl.classList.remove("hidden");

    if (!record) {
      resultEl.innerHTML = `<p class="muted">${escapeHtml(t("notFound"))}</p>`;
      return;
    }

    const statusClass =
      record.status === "approved" ? "approved" : record.status === "withdrawn" ? "withdrawn" : "pending";
    const statusText =
      record.status === "approved"
        ? t("statusApproved")
        : record.status === "withdrawn"
        ? t("statusWithdrawn")
        : t("statusPending");

    const stages = [t("stage1"), t("stage2"), t("stage3"), t("stage4")];
    const currentIdx = record.status === "approved" ? 3 : record.stageIndex || 0;

    const timelineHtml = stages
      .map((label, idx) => {
        let cls = "";
        if (record.status !== "withdrawn") {
          if (idx < currentIdx || (record.status === "approved" && idx <= currentIdx)) cls = "done";
          else if (idx === currentIdx) cls = "current";
        }
        return `
          <div class="timeline-step ${cls}">
            <strong>0${idx + 1}. ${escapeHtml(label)}</strong>
            <span>${cls === "done" ? "✓" : cls === "current" ? "●" : "○"}</span>
          </div>`;
      })
      .join("");

    resultEl.innerHTML = `
      <div class="status-header">
        <div>
          <h3 style="margin:0 0 4px;color:var(--slate-900);">${escapeHtml(record.refId)} — ${escapeHtml(record.fullName)}</h3>
          <p class="muted small">
            ${escapeHtml(record.universityId)} • ${escapeHtml(getFacultyLabel(record.faculty))} • ${escapeHtml(t("lblEffectiveDate"))}: ${escapeHtml(formatDateDisplay(record.effectiveDate))}
          </p>
        </div>
        <span class="status-pill ${statusClass}">${escapeHtml(statusText)}</span>
      </div>

      <div class="timeline">${timelineHtml}</div>

      <div class="form-actions" style="margin-top:16px;">
        <div class="action-group">
          <button type="button" class="btn btn-primary btn-sm" id="track-preview-btn">${escapeHtml(t("btnPreviewForm"))}</button>
          <button type="button" class="btn btn-gold btn-sm" id="track-print-btn">${escapeHtml(t("btnPrintPdf"))}</button>
        </div>
        ${
          !record.isSample && record.status === "pending"
            ? `<button type="button" class="btn btn-danger btn-sm" id="track-cancel-btn">${escapeHtml(t("btnWithdrawReq"))}</button>`
            : ""
        }
      </div>
    `;

    document.getElementById("track-preview-btn").addEventListener("click", () => openDocumentModal(record));
    document.getElementById("track-print-btn").addEventListener("click", () => printDocument(record));

    const cancelBtn = document.getElementById("track-cancel-btn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        if (window.confirm(t("confirmWithdraw"))) {
          updateUserSubmissionStatus(record.refId, "withdrawn");
          renderTrackResult(record.refId);
        }
      });
    }
  }

  function init() {
    const header = document.getElementById("site-header");
    const onScroll = () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const dateInput = document.getElementById("effectiveDate");
    if (dateInput && !dateInput.value) {
      dateInput.value = new Date().toISOString().slice(0, 10);
    }

    setupSignaturePad();
    applyTranslations();
    loadDraft();

    // Hero buttons
    document.getElementById("hero-start-btn").addEventListener("click", () => {
      switchView("submit");
      const ws = document.getElementById("portal-workspace");
      if (ws) window.scrollTo({ top: ws.offsetTop - 70, behavior: "smooth" });
    });

    document.getElementById("hero-track-btn").addEventListener("click", () => {
      switchView("track");
      const ws = document.getElementById("portal-workspace");
      if (ws) window.scrollTo({ top: ws.offsetTop - 70, behavior: "smooth" });
    });

    // Language switch
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentLang = btn.dataset.lang;
        document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b === btn));
        applyTranslations();
      });
    });

    // Nav tabs
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        switchView(tab.dataset.view);
        const ws = document.getElementById("portal-workspace");
        if (ws && window.scrollY < 100) {
          window.scrollTo({ top: ws.offsetTop - 70, behavior: "smooth" });
        }
      });
    });

    // Role selector
    document.querySelectorAll(".role-option").forEach((btn) => {
      btn.addEventListener("click", () => setRole(btn.dataset.role));
    });

    // Stepper clicks
    document.querySelectorAll(".stepper-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = Number(btn.dataset.step);
        if (target <= currentStep) {
          goToStep(target);
        } else {
          let ok = true;
          for (let s = currentStep; s < target; s += 1) {
            if (!validateStep(s)) {
              goToStep(s);
              ok = false;
              break;
            }
          }
          if (ok) goToStep(target);
        }
      });
    });

    document.querySelectorAll(".next-step").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = Number(btn.dataset.next);
        if (validateStep(currentStep)) {
          goToStep(next);
        }
      });
    });

    document.querySelectorAll(".prev-step").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToStep(Number(btn.dataset.prev));
      });
    });

    document.getElementById("supportingFiles").addEventListener("change", (e) => {
      const list = document.getElementById("file-list");
      list.innerHTML = Array.from(e.target.files || [])
        .map((f) => `<li>${escapeHtml(f.name)} (${Math.max(1, Math.round(f.size / 1024))} KB)</li>`)
        .join("");
    });

    form.addEventListener("input", saveDraft);
    form.addEventListener("change", saveDraft);

    document.getElementById("btn-reset-form").addEventListener("click", () => {
      form.reset();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasSignature = false;
      document.getElementById("file-list").innerHTML = "";
      localStorage.removeItem(STORAGE_DRAFT_KEY);
      document.getElementById("draft-status").textContent = "";
      goToStep(1);
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validateStep(4)) return;

      const data = collectFormData();
      const record = {
        ...data,
        refId: generateRefId(),
        isSample: false,
        status: "pending",
        stageIndex: 0,
        submittedAt: new Date().toISOString()
      };

      if (cfg.submissionEndpoint) {
        try {
          await fetch(cfg.submissionEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(record)
          });
        } catch (_) {
          // Proceed with local save & print fallback
        }
      }

      saveUserSubmission(record);
      localStorage.removeItem(STORAGE_DRAFT_KEY);
      document.getElementById("draft-status").textContent = "";
      lastCreatedRecord = record;

      document.getElementById("generated-ref-id").textContent = record.refId;
      form.classList.add("hidden");
      document.querySelector(".stepper").classList.add("hidden");
      document.querySelector(".role-card").classList.add("hidden");
      document.getElementById("submission-success").classList.remove("hidden");
      renderQuickRefPills();
    });

    document.getElementById("btn-preview-doc").addEventListener("click", () => {
      if (lastCreatedRecord) openDocumentModal(lastCreatedRecord);
    });

    document.getElementById("btn-print-doc").addEventListener("click", () => {
      if (lastCreatedRecord) printDocument(lastCreatedRecord);
    });

    document.getElementById("btn-go-track").addEventListener("click", () => {
      if (lastCreatedRecord) {
        document.getElementById("track-query").value = lastCreatedRecord.refId;
        switchView("track");
        renderTrackResult(lastCreatedRecord.refId);
      }
    });

    document.getElementById("btn-new-request").addEventListener("click", () => {
      form.reset();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      hasSignature = false;
      document.getElementById("file-list").innerHTML = "";
      document.getElementById("submission-success").classList.add("hidden");
      form.classList.remove("hidden");
      document.querySelector(".stepper").classList.remove("hidden");
      document.querySelector(".role-card").classList.remove("hidden");
      goToStep(1);
    });

    document.getElementById("track-search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      renderTrackResult(document.getElementById("track-query").value);
    });

    document.getElementById("quick-ref-pills").addEventListener("click", (e) => {
      const btn = e.target.closest(".ref-pill");
      if (!btn) return;
      const ref = btn.dataset.ref;
      document.getElementById("track-query").value = ref;
      renderTrackResult(ref);
    });

    document.getElementById("modal-close-btn").addEventListener("click", () => {
      document.getElementById("doc-modal").classList.add("hidden");
    });

    document.getElementById("doc-modal").addEventListener("click", (e) => {
      if (e.target.id === "doc-modal") {
        document.getElementById("doc-modal").classList.add("hidden");
      }
    });

    document.getElementById("modal-print-btn").addEventListener("click", () => {
      window.print();
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
