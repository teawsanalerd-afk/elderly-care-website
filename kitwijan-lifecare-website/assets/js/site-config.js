/* ==========================================================================
   Kitwichan Life Care (ศูนย์ดูแลผู้สูงอายุ กิจวิจารณ์ไลฟ์แคร์)
   Centralized Site Configuration — ข้อมูลจริงของศูนย์ จ.ขอนแก่น
   ========================================================================== */

window.SITE_CONFIG = {
  brand: {
    nameTh: 'ศูนย์ดูแลผู้สูงอายุ กิจวิจารณ์ไลฟ์แคร์',
    shortNameTh: 'กิจวิจารณ์ไลฟ์แคร์',
    nameEn: 'Kitwichan Life Care',
    taglineTh: 'ดูแลดุจญาติมิตร เอื้อคุณภาพชีวิต แด่คนที่คุณรัก • ผ่านการรับรองมาตรฐานกระทรวงสาธารณสุข',
    taglineEn: 'Holistic Elderly & Bedridden Care • Certified by the Ministry of Public Health, Khon Kaen',
  },
  contact: {
    phoneDisplay: '093-228-6141',
    phoneHref: 'tel:+66932286141',
    hotlineDisplay: '062-915-4661',
    hotlineHref: 'tel:+66629154661',
    phonesCombined: '093-228-6141 / 062-915-4661',
    lineId: 'kitwichan_admin',
    lineUrl: 'https://line.me/ti/p/~kitwichan_admin',
    email: 'kitwichanlifecare@gmail.com',
    website: 'https://kitwichanlifecare.com/',
    facebookName: 'Kitwichan Life Care (กิจวิจารณ์ ไลฟ์ แคร์)',
    facebookUrl: 'https://www.facebook.com/KitwichanLifeCare/',
    addressTh: '428 ม.16 อำเภอเมืองขอนแก่น จังหวัดขอนแก่น 40000',
    addressEn: '428 Moo 16, Mueang Khon Kaen, Khon Kaen 40000, Thailand',
    visitingHoursTh: 'ดูแลตลอด 24 ชม. • สะอาด ปลอดภัย ใกล้สถานพยาบาลชั้นนำของจังหวัดขอนแก่น',
    visitingHoursEn: '24/7 Clinical Care • Clean, Safe & Near Leading Hospitals in Khon Kaen',
  },
  pricing: {
    rooms: [
      {
        id: 'shared-monthly',
        nameTh: 'ห้องพักรวม (รายเดือน — ราคาเริ่มต้น)',
        nameEn: 'Shared Ward (Monthly — Starting Rate)',
        basePrice: 18000,
        priceNoteTh: 'เริ่มต้น 18,000 บาท/เดือน',
        priceNoteEn: 'From 18,000 THB/month',
        isQuote: false,
      },
      {
        id: 'daily-care',
        nameTh: 'บริการดูแลรายวัน / พักฟื้นระยะสั้น (30 วัน)',
        nameEn: 'Daily Care Rate (30-Day Reference)',
        basePrice: 21000,
        priceNoteTh: 'เริ่มต้น 700 บาท/วัน',
        priceNoteEn: 'From 700 THB/day',
        isQuote: false,
      },
      {
        id: 'double-bed',
        nameTh: 'ห้องพักคู่ (Double-Bed)',
        nameEn: 'Double-Bed Room',
        basePrice: null,
        priceNoteTh: 'สอบถามเพิ่มเติมกับทางศูนย์',
        priceNoteEn: 'Contact center for rate',
        isQuote: true,
      },
      {
        id: 'single-bed',
        nameTh: 'ห้องพักเดี่ยว (Single-Bed)',
        nameEn: 'Single-Bed Private Room',
        basePrice: null,
        priceNoteTh: 'สอบถามเพิ่มเติมกับทางศูนย์',
        priceNoteEn: 'Contact center for rate',
        isQuote: true,
      },
    ],
    careLevels: [
      {
        id: 'general',
        nameTh: 'ผู้สูงอายุทั่วไป / ต้องการคนดูแลกิจวัตร 24 ชม.',
        nameEn: 'General Senior Care / 24h Daily Support',
        noteTh: 'รวมในอัตราเริ่มต้น',
        noteEn: 'Base care included',
      },
      {
        id: 'recovery',
        nameTh: 'ระยะพักฟื้นหลังผ่าตัด / อัมพฤกษ์ อัมพาต / สมองเสื่อม',
        nameEn: 'Post-Surgery / Stroke / Alzheimer’s & Dementia Care',
        noteTh: 'ประเมินตามอาการแรกรับ',
        noteEn: 'Assessed upon intake',
      },
      {
        id: 'intensive',
        nameTh: 'ผู้ป่วยติดเตียง / สายยาง / เจาะคอ / สวนปัสสาวะ / แผลกดทับ',
        nameEn: 'Bedridden / NG Tube / Tracheostomy / Foley / Bedsore',
        noteTh: 'ประเมินอุปกรณ์และเวชภัณฑ์ตามจริง',
        noteEn: 'Assessed by clinical needs',
      },
    ],
    amenities: [
      { id: 'ac', nameTh: 'เครื่องปรับอากาศ (แอร์)', nameEn: 'Air Conditioning' },
      { id: 'heater', nameTh: 'เครื่องทำน้ำอุ่น', nameEn: 'Water Heater' },
      { id: 'fan', nameTh: 'พัดลม', nameEn: 'Wall Fan' },
      { id: 'fridge', nameTh: 'ตู้เย็น', nameEn: 'Refrigerator' },
      { id: 'shelf', nameTh: 'ชั้นวางของส่วนตัว', nameEn: 'Personal Storage Cabinet' },
      { id: 'medical', nameTh: 'เตียงผู้ป่วย & อุปกรณ์การแพทย์ที่จำเป็น', nameEn: 'Medical Bed & Essential Equipment' },
    ],
  },
};
