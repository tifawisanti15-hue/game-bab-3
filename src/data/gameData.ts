export type ScreenState = "TITLE" | "DASHBOARD" | "MISSION" | "RESULT";
export type MissionId = 1 | 2 | 3 | 4 | 5;
export type MissionStage = "MATERI" | "TANTANGAN";

export const ASSETS = {
  timelineMap: "/assets/aistudio/ChatGPT_Image_Nov_29__2026__07_51_42_AM_290a6db2.png",
  adventureMap: "/assets/aistudio/Gemini_Generated_Image_fqo9hrfqo9hrfqo9_77db018f.jpeg",
  studentsPhoto: "/assets/aistudio/Gemini_Generated_Image_h6ji7yh6ji7yh6ji_cd72d6e3.jpeg",
} as const;

export const NARRATIONS = {
  title:
    "Selamat datang, Petualang! Mari kita menjelajahi perjalanan pembangunan bangsa Indonesia dari masa ke masa. Siapkan dirimu untuk menyelesaikan setiap misi dan temukan jejak pembangunan Indonesia!",
  dashboard:
    "Kamu akan melewati lima misi perjalanan. Setiap misi menyimpan pengetahuan dan tantangan tentang pembangunan Indonesia. Selesaikan satu misi untuk membuka perjalanan berikutnya!",
  misi1A:
    "Kita mulai perjalanan pada masa Orde Lama. Setelah merdeka, Indonesia berfokus pada konsolidasi politik, mempertahankan kemerdekaan, dan membangun identitas nasional. Beberapa jejak pembangunan pada masa ini adalah Monas, Gelora Bung Karno, dan Konferensi Asia Afrika.",
  misi1B:
    "Saatnya menguji pengetahuanmu! Cocokkan peristiwa pembangunan pada masa Orde Lama dengan keterangan yang tepat.",
  misi2A:
    "Selamat datang di masa Orde Baru. Pembangunan diarahkan pada pertumbuhan ekonomi dan stabilitas politik. Pemerintah melaksanakan Repelita, Revolusi Hijau, program Keluarga Berencana, serta membuka investasi asing. Indonesia mencapai swasembada beras pada 1984. Namun, pembangunan juga menghadapi permasalahan KKN, kesenjangan wilayah, kerusakan lingkungan, dan keterbatasan kebebasan berpendapat.",
  misi2B:
    "Pembangunan memiliki kebijakan, pencapaian, dan tantangan. Kelompokkan setiap informasi ke dalam kategori yang tepat!",
  misi3A:
    "Kita tiba pada masa Reformasi. Pembangunan diarahkan pada desentralisasi atau otonomi daerah, pembangunan infrastruktur, dan peningkatan kualitas sumber daya manusia. Pemerintah juga mengembangkan program pendidikan dan kesehatan serta menyusun Visi Indonesia 2045 menuju Indonesia yang maju, berdaulat, adil, dan makmur.",
  misi3B:
    "Sekarang buktikan bahwa kamu memahami arah pembangunan masa Reformasi. Pilih jawaban yang paling tepat!",
  misi4A:
    "Kamu telah menjelajahi tiga masa pembangunan. Setiap masa memiliki fokus, pencapaian, dan permasalahan yang berbeda. Sekarang, mari kita bandingkan agar kamu dapat memahami perjalanan pembangunan Indonesia secara utuh.",
  misi4B:
    "Jadilah peneliti sejarah! Susun informasi yang tepat untuk membandingkan pembangunan pada masa Orde Lama, Orde Baru, dan Reformasi.",
  misi5A:
    "Petualangan hampir selesai. Pembangunan Indonesia bukan hanya tentang masa lalu, tetapi juga tentang masa depan. Visi Indonesia 2045 menjadi arah untuk mewujudkan Indonesia yang maju, berdaulat, adil, dan makmur. Generasi muda memiliki peran penting dalam mewujudkannya.",
  misi5B:
    "Ini adalah tantangan terakhirmu! Setelah mempelajari perjalanan pembangunan Indonesia, tuliskan kesimpulanmu. Bagaimana pembangunan dari masa ke masa memengaruhi masyarakat dan lingkungan? Apa peranmu untuk masa depan Indonesia?",
  result:
    "Selamat, Petualang! Kamu telah menyelesaikan seluruh misi Jelajah Pembangunan Indonesia. Kini kamu telah mengenal perjalanan pembangunan bangsa Indonesia dari masa Orde Lama, Orde Baru, hingga Reformasi. Teruslah belajar dan jadilah generasi yang berkontribusi untuk Indonesia 2045!",
} as const;

export interface MissionMeta {
  id: MissionId;
  shortTitle: string;
  fullTitle: string;
  period: string;
  subtitle: string;
  region: string;
  accentHex: string;
  badgeBg: string;
  mapPin: { xPercent: number; yPercent: number };
}

export const MISSIONS: MissionMeta[] = [
  {
    id: 1,
    shortTitle: "Gerbang Kemerdekaan",
    fullTitle: "Misi 1 – Gerbang Kemerdekaan: Orde Lama (1945–1965)",
    period: "1945–1965",
    subtitle: "Konsolidasi politik, identitas nasional, dan infrastruktur awal",
    region: "Jakarta · Jawa Barat",
    accentHex: "#B91C1C",
    badgeBg: "bg-red-700",
    mapPin: { xPercent: 20.5, yPercent: 60.5 },
  },
  {
    id: 2,
    shortTitle: "Jejak Pembangunan",
    fullTitle: "Misi 2 – Jejak Pembangunan: Orde Baru (1966–1998)",
    period: "1966–1998",
    subtitle: "Repelita, Revolusi Hijau, KB, dan swasembada beras",
    region: "Kalimantan",
    accentHex: "#D97706",
    badgeBg: "bg-amber-600",
    mapPin: { xPercent: 45.2, yPercent: 36.5 },
  },
  {
    id: 3,
    shortTitle: "Era Perubahan",
    fullTitle: "Misi 3 – Era Perubahan: Reformasi (1998–sekarang)",
    period: "1998–Sekarang",
    subtitle: "Otonomi daerah, tol Trans-Jawa/Sumatra, SDM, dan Visi 2045",
    region: "Surabaya · Jawa Timur",
    accentHex: "#059669",
    badgeBg: "bg-emerald-600",
    mapPin: { xPercent: 37.8, yPercent: 68.5 },
  },
  {
    id: 4,
    shortTitle: "Peneliti Sejarah",
    fullTitle: "Misi 4 – Peneliti Sejarah: Membandingkan Pembangunan",
    period: "Analisis 3 Masa",
    subtitle: "Membandingkan fokus, pencapaian, masalah, dan dampak lingkungan",
    region: "Nusa Tenggara",
    accentHex: "#0D9488",
    badgeBg: "bg-teal-600",
    mapPin: { xPercent: 52.5, yPercent: 70.0 },
  },
  {
    id: 5,
    shortTitle: "Masa Depan Indonesia",
    fullTitle: "Misi 5 – Masa Depan Indonesia: Verifikasi dan Simpulan",
    period: "Visi 2045",
    subtitle: "Empat pilar Indonesia Emas 2045 dan refleksi generasi muda",
    region: "Papua",
    accentHex: "#1D4ED8",
    badgeBg: "bg-blue-700",
    mapPin: { xPercent: 77.5, yPercent: 41.5 },
  },
];

// Misi 1 Data
export interface OrdeLamaCard {
  id: string;
  year: string;
  title: string;
  summary: string;
  detail: string;
  visualKey: "monas" | "gbk" | "kaa" | "ekonomi";
}

export const MISI_1_CARDS: OrdeLamaCard[] = [
  {
    id: "konsolidasi",
    year: "1945–1959",
    title: "Konsolidasi Politik & Ekonomi Terpimpin",
    summary:
      "Fokus mempertahankan kemerdekaan, menata pemerintahan baru, dan menerapkan Ekonomi Terpimpin.",
    detail:
      "Setelah proklamasi 17 Agustus 1945, Indonesia membentuk Badan Perancang Ekonomi (1947), menyelenggarakan Pemilu Pertama (1955), serta menerapkan Demokrasi & Ekonomi Terpimpin (1959) dan membentuk Bappenas (1963).",
    visualKey: "ekonomi",
  },
  {
    id: "kaa",
    year: "1955",
    title: "Konferensi Asia Afrika (KAA) di Bandung",
    summary:
      "Pertemuan bersejarah bangsa-bangsa Asia dan Afrika yang memperkuat posisi Indonesia di dunia.",
    detail:
      "Diselenggarakan di Gedung Merdeka Bandung pada April 1955, menghasilkan Dasasila Bandung yang menentang kolonialisme dan mempererat solidaritas negara berkembang.",
    visualKey: "kaa",
  },
  {
    id: "monas",
    year: "1961",
    title: "Monumen Nasional (Monas)",
    summary:
      "Simbol perjuangan rakyat Indonesia, kebanggaan bangsa, dan identitas nasional.",
    detail:
      "Pembangunan Monas di Jakarta dimulai pada 17 Agustus 1961 sebagai proyek mercusuar untuk mengenang kegigihan perjuangan kemerdekaan Indonesia.",
    visualKey: "monas",
  },
  {
    id: "gbk",
    year: "1962",
    title: "Kompleks Gelora Bung Karno (GBK)",
    summary:
      "Stadion megah berstandar internasional yang dibangun untuk mendukung Asian Games IV tahun 1962.",
    detail:
      "Berdirinya Stadion Utama Gelora Bung Karno beserta Jembatan Ampera (1962–1965) dan Bendungan Jatiluhur menunjukkan tekad pembangunan identitas serta infrastruktur awal bangsa.",
    visualKey: "gbk",
  },
];

export interface MatchPair {
  id: string;
  event: string;
  description: string;
}

export const MISI_1_PAIRS: MatchPair[] = [
  {
    id: "gbk",
    event: "Gelora Bung Karno",
    description: "Dibangun untuk mendukung Asian Games 1962",
  },
  {
    id: "monas",
    event: "Monumen Nasional",
    description: "Simbol perjuangan dan identitas nasional",
  },
  {
    id: "kaa",
    event: "Konferensi Asia Afrika",
    description: "Diselenggarakan di Bandung pada 1955",
  },
  {
    id: "ekonomi",
    event: "Ekonomi Terpimpin",
    description: "Salah satu kebijakan ekonomi pada masa Orde Lama",
  },
];

// Misi 2 Data
export type OrdeBaruCategory = "Kebijakan" | "Pencapaian" | "Permasalahan";

export interface OrdeBaruMateriSection {
  category: OrdeBaruCategory;
  heading: string;
  lead: string;
  points: { title: string; desc: string }[];
}

export const MISI_2_MATERI: OrdeBaruMateriSection[] = [
  {
    category: "Kebijakan",
    heading: "Kebijakan Pembangunan Orde Baru",
    lead: "Pemerintah memprioritaskan stabilitas politik dan pertumbuhan ekonomi terencana.",
    points: [
      {
        title: "Repelita (Rencana Pembangunan Lima Tahun)",
        desc: "Pembangunan Jangka Panjang (PJP I) 1969–1994 melalui Pelita I hingga VI yang berfokus pada pertanian dan industri.",
      },
      {
        title: "Revolusi Hijau",
        desc: "Modernisasi pertanian melalui penggunaan bibit unggul, pupuk kimia, pestisida, dan perluasan jaringan irigasi sawah.",
      },
      {
        title: "Program Keluarga Berencana (KB) & Investasi Asing",
        desc: "Pengendalian laju pertumbuhan penduduk serta pembukaan pintu modal asing untuk mendorong pertumbuhan industri nasional.",
      },
    ],
  },
  {
    category: "Pencapaian",
    heading: "Pencapaian Utama Pembangunan",
    lead: "Program terencana mendorong kenaikan produksi pangan serta layanan dasar masyarakat.",
    points: [
      {
        title: "Swasembada Beras Tahun 1984",
        desc: "Indonesia berhasil memenuhi kebutuhan beras dalam negeri secara mandiri dan meraih penghargaan dari FAO.",
      },
      {
        title: "Pembangunan Jalan, Sekolah (SD Inpres), dan Puskesmas",
        desc: "Perluasan akses pendidikan dasar lewat program Wajib Belajar & SD Inpres, layanan kesehatan Puskesmas, serta infrastruktur jalan dan industri (IPTN/pesawat N250).",
      },
    ],
  },
  {
    category: "Permasalahan",
    heading: "Permasalahan & Tantangan Pembangunan",
    lead: "Pertumbuhan ekonomi tinggi menyisakan persoalan tata kelola, pemerataan, dan lingkungan.",
    points: [
      {
        title: "Korupsi, Kolusi, dan Nepotisme (KKN)",
        desc: "Penyalahgunaan kekuasaan yang melemahkan ketahanan ekonomi hingga krisis moneter 1997–1998.",
      },
      {
        title: "Kesenjangan Pembangunan Antarwilayah",
        desc: "Pembangunan masih terpusat di Pulau Jawa sehingga daerah lain tertinggal.",
      },
      {
        title: "Kerusakan Lingkungan & Minimnya Kebebasan Berpendapat",
        desc: "Eksploitasi sumber daya alam berlebih merusak ekosistem, sementara kontrol politik membatasi kebebasan berpendapat warga.",
      },
    ],
  },
];

export interface OrdeBaruCard {
  id: string;
  label: string;
  category: OrdeBaruCategory;
}

export const MISI_2_CARDS: OrdeBaruCard[] = [
  { id: "repelita", label: "Repelita", category: "Kebijakan" },
  { id: "revolusi-hijau", label: "Revolusi Hijau", category: "Kebijakan" },
  { id: "kb", label: "Program Keluarga Berencana", category: "Kebijakan" },
  { id: "swasembada", label: "Swasembada beras tahun 1984", category: "Pencapaian" },
  {
    id: "infra-dasar",
    label: "Pembangunan jalan, sekolah, dan puskesmas",
    category: "Pencapaian",
  },
  { id: "kkn", label: "Korupsi, Kolusi, dan Nepotisme (KKN)", category: "Permasalahan" },
  {
    id: "kesenjangan",
    label: "Kesenjangan pembangunan antarwilayah",
    category: "Permasalahan",
  },
  {
    id: "lingkungan",
    label: "Kerusakan lingkungan akibat eksploitasi sumber daya alam",
    category: "Permasalahan",
  },
  {
    id: "kebebasan",
    label: "Minimnya kebebasan berpendapat",
    category: "Permasalahan",
  },
];

// Misi 3 Data
export interface ReformasiTopic {
  id: "infrastruktur" | "sdm" | "visi2045";
  title: string;
  tagline: string;
  summary: string;
  highlights: string[];
}

export const MISI_3_TOPICS: ReformasiTopic[] = [
  {
    id: "infrastruktur",
    title: "Desentralisasi & Infrastruktur Konektivitas",
    tagline: "Otonomi Daerah · Jalan Tol · Bandara · Pelabuhan · IKN",
    summary:
      "Sejak 1998, sistem pemerintahan menerapkan desentralisasi atau otonomi daerah agar pembangunan lebih merata ke seluruh provinsi. Pemerintah mempercepat pembangunan konektivitas fisik untuk menurunkan biaya logistik antarpulau.",
    highlights: [
      "Pembangunan Jalan Tol Trans-Jawa dan Trans-Sumatra",
      "Modernisasi bandara, pelabuhan laut, dan kereta cepat",
      "Pengembangan Ibu Kota Nusantara (IKN) untuk pemerataan Indonesia sentris",
    ],
  },
  {
    id: "sdm",
    title: "Peningkatan Kualitas Sumber Daya Manusia (SDM)",
    tagline: "Kartu Indonesia Pintar · Kartu Indonesia Sehat · Layanan Sosial",
    summary:
      "Pembangunan tidak hanya berfokus pada fisik, tetapi juga menyiapkan manusia Indonesia yang sehat, cerdas, dan terampil menghadapi era digital.",
    highlights: [
      "Kartu Indonesia Pintar (KIP) untuk memperluas akses pendidikan dari SD hingga perguruan tinggi",
      "Kartu Indonesia Sehat (KIS) dan jaminan kesehatan nasional bagi seluruh rakyat",
      "Penguatan literasi digital, riset, dan pelatihan vokasi generasi muda",
    ],
  },
  {
    id: "visi2045",
    title: "Visi Indonesia 2045",
    tagline: "Satu Abad Kemerdekaan Indonesia",
    summary:
      "Pemerintah menyusun Visi Indonesia 2045 sebagai peta jalan jangka panjang menyambut 100 tahun kemerdekaan Indonesia.",
    highlights: [
      "Mewujudkan Indonesia yang maju, berdaulat, adil, dan makmur",
      "Menyeimbangkan pertumbuhan ekonomi, pemerataan wilayah, dan kelestarian lingkungan",
      "Mendorong transformasi hijau dan kemandirian teknologi nasional",
    ],
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: { key: "A" | "B" | "C" | "D"; text: string }[];
  correctKey: "A" | "B" | "C" | "D";
  explanation: string;
}

export const MISI_3_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Apa fokus pembangunan pada masa Reformasi?",
    options: [
      { key: "A", text: "Konsolidasi politik dan mempertahankan kemerdekaan." },
      { key: "B", text: "Desentralisasi, infrastruktur, dan peningkatan kualitas SDM." },
      { key: "C", text: "Ekonomi Terpimpin." },
      { key: "D", text: "Repelita dan Revolusi Hijau." },
    ],
    correctKey: "B",
    explanation:
      "Masa Reformasi menekankan otonomi daerah (desentralisasi), pembangunan infrastruktur konektivitas, dan peningkatan kualitas SDM.",
  },
  {
    id: 2,
    question: "Berikut ini contoh pembangunan infrastruktur masa Reformasi adalah ...",
    options: [
      { key: "A", text: "Monas." },
      { key: "B", text: "Gelora Bung Karno." },
      { key: "C", text: "Jalan Tol Trans-Jawa dan Trans-Sumatra." },
      { key: "D", text: "Program Ekonomi Terpimpin." },
    ],
    correctKey: "C",
    explanation:
      "Jalan Tol Trans-Jawa dan Trans-Sumatra merupakan proyek konektivitas utama pada era Reformasi, sedangkan Monas dan GBK dibangun pada Orde Lama.",
  },
  {
    id: 3,
    question: "Program yang mendukung peningkatan kualitas SDM adalah ...",
    options: [
      { key: "A", text: "Kartu Indonesia Pintar dan Kartu Indonesia Sehat." },
      { key: "B", text: "Ekonomi Terpimpin." },
      { key: "C", text: "Repelita." },
      { key: "D", text: "Konferensi Asia Afrika." },
    ],
    correctKey: "A",
    explanation:
      "KIP dan KIS dirancang untuk meningkatkan akses pendidikan dan kesehatan masyarakat sebagai fondasi kualitas SDM.",
  },
  {
    id: 4,
    question: "Visi Indonesia 2045 diarahkan untuk mewujudkan Indonesia yang ...",
    options: [
      { key: "A", text: "Berdaulat, adil, dan makmur." },
      { key: "B", text: "Bergantung pada negara lain." },
      { key: "C", text: "Hanya berfokus pada pembangunan kota." },
      { key: "D", text: "Mengutamakan pembangunan fisik saja." },
    ],
    correctKey: "A",
    explanation:
      "Visi Indonesia 2045 bertujuan mewujudkan negara Indonesia yang maju, berdaulat, adil, dan makmur.",
  },
];

// Misi 4 Data
export type PeriodName = "Orde Lama" | "Orde Baru" | "Reformasi";
export type AspectKey = "fokus" | "pencapaian" | "permasalahan";

export interface PeriodComparisonMateri {
  period: PeriodName;
  years: string;
  fokus: string;
  pencapaian: string;
  permasalahan: string;
  dampakLingkungan: string;
}

export const MISI_4_COMPARISON: PeriodComparisonMateri[] = [
  {
    period: "Orde Lama",
    years: "1945–1965",
    fokus: "Konsolidasi politik, mempertahankan kemerdekaan, identitas nasional",
    pencapaian: "Monas dan Gelora Bung Karno",
    permasalahan: "Inflasi tinggi dan keterbatasan infrastruktur",
    dampakLingkungan:
      "Pemanfaatan alam masih berskala awal dengan pembangunan proyek mercusuar, waduk, dan pembukaan lahan pertanian terbatas.",
  },
  {
    period: "Orde Baru",
    years: "1966–1998",
    fokus: "Repelita, Revolusi Hijau, stabilitas politik",
    pencapaian: "Swasembada beras tahun 1984 dan pembangunan infrastruktur dasar",
    permasalahan: "KKN, kesenjangan wilayah, dan kerusakan lingkungan",
    dampakLingkungan:
      "Intensifikasi kimia pertanian, penebangan hutan, dan pertambangan intensif menimbulkan polusi serta degradasi ekosistem.",
  },
  {
    period: "Reformasi",
    years: "1998–Sekarang",
    fokus: "Otonomi daerah, infrastruktur, peningkatan SDM",
    pencapaian: "Pembangunan jalan tol, bandara, pelabuhan, serta program KIP dan KIS",
    permasalahan:
      "Tantangan pemerataan antarwilayah, korupsi daerah, alih fungsi lahan, dan adaptasi perubahan iklim",
    dampakLingkungan:
      "Alih fungsi lahan untuk infrastruktur & industri menuntut transisi menuju pembangunan hijau yang berkelanjutan.",
  },
];

export interface MatrixCard {
  id: string;
  period: PeriodName;
  aspect: AspectKey;
  text: string;
}

export const MISI_4_MATRIX_CARDS: MatrixCard[] = [
  {
    id: "ol-fokus",
    period: "Orde Lama",
    aspect: "fokus",
    text: "Konsolidasi politik, mempertahankan kemerdekaan, identitas nasional",
  },
  {
    id: "ol-capai",
    period: "Orde Lama",
    aspect: "pencapaian",
    text: "Monas dan Gelora Bung Karno",
  },
  {
    id: "ol-masalah",
    period: "Orde Lama",
    aspect: "permasalahan",
    text: "Inflasi tinggi dan keterbatasan infrastruktur",
  },
  {
    id: "ob-fokus",
    period: "Orde Baru",
    aspect: "fokus",
    text: "Repelita, Revolusi Hijau, stabilitas politik",
  },
  {
    id: "ob-capai",
    period: "Orde Baru",
    aspect: "pencapaian",
    text: "Swasembada beras tahun 1984 dan pembangunan infrastruktur dasar",
  },
  {
    id: "ob-masalah",
    period: "Orde Baru",
    aspect: "permasalahan",
    text: "KKN, kesenjangan wilayah, dan kerusakan lingkungan",
  },
  {
    id: "rf-fokus",
    period: "Reformasi",
    aspect: "fokus",
    text: "Otonomi daerah, infrastruktur, peningkatan SDM",
  },
  {
    id: "rf-capai",
    period: "Reformasi",
    aspect: "pencapaian",
    text: "Pembangunan jalan tol, bandara, pelabuhan, serta program KIP dan KIS",
  },
  {
    id: "rf-masalah",
    period: "Reformasi",
    aspect: "permasalahan",
    text: "Kesenjangan daerah, alih fungsi lahan, dan tantangan keberlanjutan lingkungan",
  },
];

// Misi 5 Data
export interface PillarItem {
  id: number;
  title: string;
  summary: string;
  detail: string;
}

export const MISI_5_PILLARS: PillarItem[] = [
  {
    id: 1,
    title: "Pembangunan Manusia dan Penguasaan IPTEK",
    summary: "Generasi muda yang cerdas, sehat, berkarakter Pancasila, dan adaptif teknologi.",
    detail:
      "Meningkatkan mutu pendidikan, literasi digital, riset sains, dan kesehatan masyarakat agar SDM Indonesia berdaya saing global.",
  },
  {
    id: 2,
    title: "Pembangunan Ekonomi Berkelanjutan",
    summary: "Pertumbuhan ekonomi hijau yang menjaga kelestarian alam dan energi bersih.",
    detail:
      "Mengembangkan industri bernilai tambah, ekonomi maritim, ekonomi kreatif, serta transisi energi ramah lingkungan.",
  },
  {
    id: 3,
    title: "Pemerataan Pembangunan",
    summary: "Mengurangi kesenjangan antarwilayah dari Sabang hingga Merauke.",
    detail:
      "Membangun konektivitas wilayah terdepan, terluar, dan tertinggal (3T) serta membuka akses layanan publik yang setara.",
  },
  {
    id: 4,
    title: "Ketahanan Nasional dan Tata Kelola Pemerintahan",
    summary: "Pemerintahan yang bersih, demokratis, bebas KKN, dan menjaga kedaulatan.",
    detail:
      "Memperkuat reformasi birokrasi, penegakan hukum yang adil, serta partisipasi aktif warga dalam demokrasi.",
  },
];

export interface ReflectionPrompt {
  id: "q1" | "q2" | "q3";
  number: number;
  question: string;
  guide: string;
  keywords: string[];
}

export const MISI_5_REFLECTIONS: ReflectionPrompt[] = [
  {
    id: "q1",
    number: 1,
    question:
      "Apa perbedaan fokus pembangunan pada masa Orde Lama, Orde Baru, dan Reformasi?",
    guide:
      "Sebutkan fokus utama masing-masing masa: Orde Lama (politik/identitas), Orde Baru (ekonomi/Repelita/stabilitas), Reformasi (desentralisasi/infrastruktur/SDM).",
    keywords: ["orde lama", "orde baru", "reformasi", "politik", "repelita", "sdm", "otonomi", "infrastruktur"],
  },
  {
    id: "q2",
    number: 2,
    question:
      "Mengapa keberhasilan pembangunan perlu memperhatikan kesejahteraan masyarakat dan kelestarian lingkungan?",
    guide:
      "Jelaskan hubungan antara pertumbuhan ekonomi, keadilan sosial bagi masyarakat, dan keberlanjutan alam agar tidak terjadi kerusakan lingkungan.",
    keywords: ["masyarakat", "lingkungan", "sejahtera", "kelestarian", "berkelanjutan", "alam", "generasi"],
  },
  {
    id: "q3",
    number: 3,
    question:
      "Apa kontribusi yang dapat kamu lakukan sebagai generasi muda untuk mendukung pembangunan Indonesia menuju 2045?",
    guide:
      "Tuliskan langkah nyata sebagai pelajar kelas IX, misalnya belajar tekun, menjaga lingkungan sekolah, berinovasi teknologi, atau bersikap jujur.",
    keywords: ["belajar", "lingkungan", "teknologi", "generasi", "2045", "jujur", "kontribusi", "iptek"],
  },
];

export function getPredicate(score: number): { title: string; message: string } {
  if (score >= 90) {
    return {
      title: "Penjelajah Sejarah Hebat",
      message: "Luar biasa! Pemahamanmu tentang perjalanan pembangunan Indonesia sangat tajam dan menyeluruh.",
    };
  }
  if (score >= 80) {
    return {
      title: "Petualang Cerdas",
      message: "Hebat! Kamu mampu menganalisis jejak pembangunan bangsa dengan sangat baik.",
    };
  }
  if (score >= 70) {
    return {
      title: "Penjelajah Andal",
      message: "Bagus! Kamu berhasil menuntaskan setiap tantangan pembangunan bangsa dengan tuntas.",
    };
  }
  return {
    title: "Petualang Muda – Ayo Coba Lagi!",
    message: "Terus semangat! Tinjau kembali materi dan ulangi tantangan untuk meningkatkan skormu.",
  };
}

export function getStarsForScore(score: number): number {
  if (score >= 90) return 3;
  if (score >= 80) return 2;
  if (score >= 70) return 1;
  return 0;
}
