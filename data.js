const STORAGE_KEY = 'rs_seafood_store_v1';

const DEFAULT_DATA = {
  settings: {
    siteName: 'RS-SEAFOOD',
    announcement: 'อาหารทะเลสดใหม่ ส่งตรงจากทะเลทุกวัน เปิดบริการ 10:00 - 22:00 น. • สั่งออนไลน์ส่งไวใน 45 นาที',
    introTitle: 'อาหารทะเลสดใหม่ คัดสรรคุณภาพระดับพรีเมียม',
    introDesc:
      'หากคุณกำลังมองหาร้าน ซีฟู้ดสดใหม่ น้ำจิ้มรสเด็ดถึงเครื่อง — RS-SEAFOOD รวบรวมวัตถุดิบเป็นๆ จากทะเลส่งตรงถึงครัวทุกวัน ทั้งกุ้งแม่น้ำเผา ปูไข่ดอง ปลากะพงนึ่งมะนาว และหอยนางรมสด เลือกสั่งได้ทั้งทานที่ร้านและเดลิเวอรี่ พร้อมระบบสั่งอาหารที่สะดวก รวดเร็ว',
    phone: '089-999-2522',
    hours: '10:00 - 22:00 น. ทุกวัน',
    address: '99 ถนนเลียบชายหาด บางแสน ชลบุรี',
  },
  categories: [
    'กุ้ง',
    'ปู',
    'ปลา',
    'หอย',
    'หมึก',
    'ต้มยำ/แกง',
    'ยำ/พล่า',
    'เซ็ตสุดคุ้ม',
  ],
  heroSlides: [
    {
      id: 'hero-1',
      title: 'ชุดซีฟู้ดพรีเมียมรวมทะเลเผา',
      rating: '4.9',
      typeLabel: 'เมนูแนะนำ',
      tags: 'ล็อบสเตอร์, กุ้งแม่น้ำ, ปูม้า, หอยนางรม',
      description:
        'รวมสุดยอดวัตถุดิบทะเลสดใหม่ คัดไซส์จัมโบ้ ย่างเตาถ่านหอมกรุ่น เสิร์ฟพร้อมน้ำจิ้มซีฟู้ดมะนาวแท้สูตรต้นตำรับของทางร้าน',
      ctaText: 'สั่งเลยตอนนี้ (฿1,490)',
      image: 'images/hero-platter.jpg',
      dishId: 'dish-1',
    },
    {
      id: 'hero-2',
      title: 'ปูไข่ดองน้ำปลาสูตรต้นตำรับ',
      rating: '4.9',
      typeLabel: 'ขายดีอันดับ 1',
      tags: 'ปูทะเล, ไข่แน่น, น้ำปลาแท้, แซ่บซี๊ด',
      description:
        'ปูทะเลไข่แน่นเต็มกระดอง ดองด้วยน้ำปลาแท้เคี่ยวสมุนไพร ไร้กลิ่นคาว ราดพริกกระเทียมและน้ำจิ้มซีฟู้ดรสจัดจ้าน',
      ctaText: 'ดูรายละเอียดเมนู (฿590)',
      image: 'images/pickled-crab.jpg',
      dishId: 'dish-2',
    },
    {
      id: 'hero-3',
      title: 'กุ้งแม่น้ำเผามันเยิ้ม ไซส์จัมโบ้',
      rating: '4.8',
      typeLabel: 'สดจากบ่อ',
      tags: 'กุ้งแม่น้ำ, เตาถ่าน, มันกุ้งเยิ้ม',
      description:
        'กุ้งแม่น้ำคัดพิเศษตัวโตๆ ผ่าหลังย่างด้วยถ่านไม้โกงกาง เนื้อเด้งหวาน มันกุ้งเยิ้มฉ่ำทุกตัว',
      ctaText: 'สั่งทานเลย (฿650)',
      image: 'images/grilled-river-prawns.jpg',
      dishId: 'dish-3',
    },
  ],
  dishes: [
    {
      id: 'dish-1',
      name: 'ชุดซีฟู้ดพรีเมียมรวมทะเลเผา',
      subtitle: 'เซ็ตใหญ่ทานได้ 3-4 ท่าน • พร้อมน้ำจิ้ม 3 สูตร',
      category: 'เซ็ตสุดคุ้ม',
      cookStyle: 'ย่าง/เผา',
      badge: 'BESTSELLER',
      price: 1490,
      oldPrice: 1790,
      rating: 4.9,
      ordersCount: 342,
      image: 'images/hero-platter.jpg',
      description:
        'เซ็ตมหาสมุทรรวมมิตรทะเลเผา ทั้งกุ้งล็อบสเตอร์ กุ้งแม่น้ำเผา ปูม้านึ่ง หอยนางรมสด และปลาหมึกย่าง เสิร์ฟพร้อมน้ำจิ้มซีฟู้ดพริกขี้หนูสวน',
      isFresh: true,
      isRecommended: true,
      isSet: true,
      available: true,
      updatedAt: 'อัปเดตวันนี้',
    },
    {
      id: 'dish-2',
      name: 'ปูไข่ดองน้ำปลาสูตรต้นตำรับ',
      subtitle: 'ไข่แน่นเต็มกระดอง • ดองสดใหม่ทุกวัน',
      category: 'ปู',
      cookStyle: 'ต้ม/นึ่ง/ยำ',
      badge: 'HOT',
      price: 590,
      oldPrice: 650,
      rating: 4.9,
      ordersCount: 418,
      image: 'images/pickled-crab.jpg',
      description:
        'ปูทะเลไข่คัดเกรดเอ ดองน้ำปลาสูตรลับของ RS-SEAFOOD เนื้อหวานฉ่ำ ไม่คาว ทานคู่ข้าวสวยร้อนๆ และน้ำจิ้มซีฟู้ดรสแซ่บ',
      isFresh: true,
      isRecommended: true,
      isSet: false,
      available: true,
      updatedAt: '15 นาทีที่แล้ว',
    },
    {
      id: 'dish-3',
      name: 'กุ้งแม่น้ำเผามันเยิ้ม (2 ตัว/ชุด)',
      subtitle: 'ขนาด 3 ตัวโล • มันกุ้งฉ่ำๆ',
      category: 'กุ้ง',
      cookStyle: 'ย่าง/เผา',
      badge: 'CHEF PICK',
      price: 650,
      oldPrice: 720,
      rating: 4.8,
      ordersCount: 295,
      image: 'images/grilled-river-prawns.jpg',
      description:
        'กุ้งแม่น้ำเป็นๆ ไซส์จัมโบ้ ย่างเตาถ่านไฟกำลังดี เนื้อกรอบเด้ง หัวมันเยิ้ม เสิร์ฟพร้อมน้ำจิ้มซีฟู้ดมะนาวสด',
      isFresh: true,
      isRecommended: true,
      isSet: false,
      available: true,
      updatedAt: '32 นาทีที่แล้ว',
    },
    {
      id: 'dish-4',
      name: 'ปลากะพงนึ่งมะนาวหม้อไฟ',
      subtitle: 'ปลาเป็นๆ ไซส์ 800g • รสจัดจ้าน',
      category: 'ปลา',
      cookStyle: 'ต้ม/นึ่ง/ยำ',
      badge: 'FRESH',
      price: 420,
      oldPrice: 460,
      rating: 4.8,
      ordersCount: 210,
      image: 'images/steamed-sea-bass.jpg',
      description:
        'ปลากะพงขาวสดใหม่ เนื้อฟูแน่น นึ่งในน้ำซุปมะนาวแท้ กระเทียมโทน และพริกขี้หนูสวน เสิร์ฟในหม้อไฟรูปปลาร้อนๆ',
      isFresh: true,
      isRecommended: true,
      isSet: false,
      available: true,
      updatedAt: '1 ชั่วโมงที่แล้ว',
    },
    {
      id: 'dish-5',
      name: 'ต้มยำทะเลรวมมิตรน้ำข้น',
      subtitle: 'หม้อไฟ • กุ้ง หมึก หอยแมลงภู่',
      category: 'ต้มยำ/แกง',
      cookStyle: 'ต้ม/นึ่ง/ยำ',
      badge: 'HOT',
      price: 350,
      oldPrice: null,
      rating: 4.7,
      ordersCount: 264,
      image: 'images/tom-yum-seafood.jpg',
      description:
        'ต้มยำน้ำข้นสูตรโบราณ หอมเครื่องสมุนไพร ข่า ตะไคร้ ใบมะกรูด มันกุ้งเข้มข้น อัดแน่นด้วยกุ้งแชบ๊วย ปลาหมึก และหอยแมลงภู่',
      isFresh: false,
      isRecommended: true,
      isSet: false,
      available: true,
      updatedAt: '2 ชั่วโมงที่แล้ว',
    },
    {
      id: 'dish-6',
      name: 'ปูม้าผัดผงกะหรี่',
      subtitle: 'ซอสไข่ข้นหอมมัน • ปูสดเนื้อหวาน',
      category: 'ปู',
      cookStyle: 'ผัด/ทอด',
      badge: 'POPULAR',
      price: 480,
      oldPrice: 520,
      rating: 4.9,
      ordersCount: 230,
      image: 'images/curry-crab.jpg',
      description:
        'ปูม้าสดผัดซอสผงกะหรี่สูตรเข้มข้น ใส่ไข่ไก่และนมสดจนเนียนนุ่ม หอมขึ้นฉ่ายและพริกชี้ฟ้า ทานคู่ข้าวสวยอร่อยลงตัว',
      isFresh: true,
      isRecommended: true,
      isSet: false,
      available: true,
      updatedAt: '3 ชั่วโมงที่แล้ว',
    },
    {
      id: 'dish-7',
      name: 'กุ้งอบวุ้นเส้นหม้อดิน',
      subtitle: 'กุ้งลายเสือ 4 ตัว • วุ้นเส้นเหนียวนุ่ม',
      category: 'กุ้ง',
      cookStyle: 'ผัด/ทอด',
      badge: 'NEW',
      price: 340,
      oldPrice: null,
      rating: 4.8,
      ordersCount: 189,
      image: 'images/baked-noodles-prawns.jpg',
      description:
        'กุ้งลายเสือตัวโตอบพร้อมวุ้นเส้นเกรดพรีเมียมในหม้อดิน หอมกลิ่นรากผักชี ขิงแก่ และพริกไทยดำเม็ด',
      isFresh: false,
      isRecommended: false,
      isSet: false,
      available: true,
      updatedAt: '4 ชั่วโมงที่แล้ว',
    },
    {
      id: 'dish-8',
      name: 'ยำรวมมิตรทะเลแซ่บ',
      subtitle: 'กุ้ง หมึก หอยเชลล์ • น้ำยำมะนาวแท้',
      category: 'ยำ/พล่า',
      cookStyle: 'ต้ม/นึ่ง/ยำ',
      badge: 'SPICY',
      price: 290,
      oldPrice: null,
      rating: 4.7,
      ordersCount: 175,
      image: 'images/seafood-salad.jpg',
      description:
        'รวมทะเลลวกสุกกำลังดี คลุกเคล้าน้ำยำสูตรแซ่บจัดจ้าน หอมแดง มะเขือเทศ และขึ้นฉ่าย',
      isFresh: false,
      isRecommended: false,
      isSet: false,
      available: true,
      updatedAt: '5 ชั่วโมงที่แล้ว',
    },
    {
      id: 'dish-9',
      name: 'ปลาหมึกศอกย่างเตาถ่าน',
      subtitle: 'หมึกสดตัวโต • เนื้อกรอบหวาน',
      category: 'หมึก',
      cookStyle: 'ย่าง/เผา',
      badge: 'FRESH',
      price: 320,
      oldPrice: null,
      rating: 4.8,
      ordersCount: 158,
      image: 'images/grilled-squid.jpg',
      description:
        'ปลาหมึกศอกสดจากเรือประมง ย่างเตาถ่านหอมๆ หั่นเป็นแว่นพอดีคำ เสิร์ฟบนใบตองพร้อมน้ำจิ้มซีฟู้ดสูตรเด็ด',
      isFresh: true,
      isRecommended: false,
      isSet: false,
      available: true,
      updatedAt: 'วันนี้',
    },
    {
      id: 'dish-10',
      name: 'หอยนางรมสดทรงเครื่อง (6 ตัว)',
      subtitle: 'หอยนางรมสุราษฎร์ • เครื่องเคียงครบชุด',
      category: 'หอย',
      cookStyle: 'ต้ม/นึ่ง/ยำ',
      badge: 'FRESH',
      price: 360,
      oldPrice: 400,
      rating: 4.9,
      ordersCount: 204,
      image: 'images/fresh-oysters.jpg',
      description:
        'หอยนางรมสดตัวอวบขาวแช่น้ำแข็ง เสิร์ฟพร้อมยอดกระถิน หอมเจียวกรอบ น้ำพริกเผา มะนาว และน้ำจิ้มซีฟู้ด',
      isFresh: true,
      isRecommended: true,
      isSet: false,
      available: true,
      updatedAt: 'วันนี้',
    },
  ],
  orders: [
    {
      id: 'ORD-1001',
      customerName: 'คุณกิตติพงษ์',
      customerPhone: '081-456-7890',
      orderType: 'ทานที่ร้าน',
      location: 'โต๊ะ A3',
      note: 'ขอแยกน้ำจิ้มเพิ่ม 1 ถ้วย',
      items: [
        { id: 'dish-2', name: 'ปูไข่ดองน้ำปลาสูตรต้นตำรับ', price: 590, qty: 1 },
        { id: 'dish-3', name: 'กุ้งแม่น้ำเผามันเยิ้ม (2 ตัว/ชุด)', price: 650, qty: 1 },
      ],
      total: 1240,
      status: 'กำลังปรุง',
      createdAt: '2026-12-01 09:05',
    },
    {
      id: 'ORD-1002',
      customerName: 'คุณพลอยไพลิน',
      customerPhone: '092-333-4455',
      orderType: 'เดลิเวอรี่',
      location: '124/8 หมู่บ้านแสนสุข ซอย 4',
      note: 'ส่งถึงแล้วโทรแจ้ง',
      items: [
        { id: 'dish-1', name: 'ชุดซีฟู้ดพรีเมียมรวมทะเลเผา', price: 1490, qty: 1 },
      ],
      total: 1490,
      status: 'รอดำเนินการ',
      createdAt: '2026-12-01 09:12',
    },
  ],
};

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
    return JSON.parse(raw);
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetStoreToDefaults() {
  const fresh = JSON.parse(JSON.stringify(DEFAULT_DATA));
  saveStore(fresh);
  return fresh;
}
