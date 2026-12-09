export const categories = [
  { id: 'all', name: 'Semua', slug: '' },
  { id: 'relatable', name: 'Relatable', slug: 'relatable' },
  { id: 'dank', name: 'Dank Meme', slug: 'dank' },
  { id: 'catmeme', name: 'Catmeme', slug: 'catmeme' },
  { id: 'gaming', name: 'Gaming', slug: 'gaming' },
  { id: 'tech', name: 'Tech', slug: 'tech' },
];

export const users = [
  {
    id: 'u1',
    name: 'Ahmad Fauzi',
    email: 'ahmad@example.com',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=ahmad',
    role: 'Moderator',
    karma: 2840,
    joinedAt: '2024-03-15T10:30:00Z',
  },
  {
    id: 'u2',
    name: 'Siti Nurhaliza',
    email: 'siti@example.com',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=siti',
    role: 'Member',
    karma: 1920,
    joinedAt: '2024-05-22T14:00:00Z',
  },
  {
    id: 'u3',
    name: 'Budi Santoso',
    email: 'budi@example.com',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=budi',
    role: 'Member',
    karma: 1450,
    joinedAt: '2024-07-08T09:15:00Z',
  },
  {
    id: 'u4',
    name: 'Dewi Lestari',
    email: 'dewi@example.com',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=dewi',
    role: 'Veteran',
    karma: 3650,
    joinedAt: '2023-11-30T08:00:00Z',
  },
  {
    id: 'u5',
    name: 'Rizky Pratama',
    email: 'rizky@example.com',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=rizky',
    role: 'Member',
    karma: 890,
    joinedAt: '2025-01-10T16:45:00Z',
  },
  {
    id: 'u6',
    name: 'Maya Sari',
    email: 'maya@example.com',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=maya',
    role: 'Moderator',
    karma: 2310,
    joinedAt: '2024-02-18T11:20:00Z',
  },
];

export const threads = [
  {
    id: 't1',
    title: 'Ketika kamu lupa password tapi inget jawaban keamanan',
    body: 'Ini benar-benar pengalaman yang menegangkan. Kamu duduk di depan laptop, mengetik password yang sudah kamu pakai bertahun-tahun, tapi tiba-tiba sistem menolak. Lalu kamu mulai mempertanyakan siapa dirimu yang sebenarnya. Jawaban keamananmu adalah "nama hewan peliharaan pertama" dan kamu bahkan tidak ingat nama anjingmu dulu.',
    category: 'relatable',
    createdAt: '2025-09-10T08:30:00Z',
    userId: 'u1',
    upVotesBy: ['u2', 'u3', 'u4', 'u5'],
    downVotesBy: ['u6'],
    totalComments: 12,
  },
  {
    id: 't2',
    title: 'Dank meme level 99: Ketika guru bilang "jangan mencontek"',
    body: 'Guru: "Jangan mencontek ya!" Siswa: *mata memindai ruangan* "Oke" *mulai menghitung jumlah siswa di kelas* "Ada 30 orang, berarti aku bisa mencontek dari 29 arah berbeda" *buka 29 tab di laptop*',
    category: 'dank',
    createdAt: '2025-09-08T14:20:00Z',
    userId: 'u2',
    upVotesBy: ['u1', 'u3', 'u4', 'u5', 'u6'],
    downVotesBy: [],
    totalComments: 24,
  },
  {
    id: 't3',
    title: 'Tech support yang benar-benar membantu',
    body: 'Aku sudah mencoba restart komputer 47 kali. Masih tidak jalan. Aku sudah cek kabel, cek monitor, cek keyboard. Aku bahkan sudah cek apakah colokan listrik terpasang dengan benar. Ternyata jawabannya sederhana: laptop perlu di-charge dulu. Terima kasih sudah mengingatkan aku bahwa perangkat elektronik butuh daya.',
    category: 'tech',
    createdAt: '2025-09-05T19:45:00Z',
    userId: 'u3',
    upVotesBy: ['u1', 'u4'],
    downVotesBy: ['u5', 'u6'],
    totalComments: 8,
  },
  {
    id: 't4',
    title: 'Gaming lag yang bikin marah tapi tetap main',
    body: 'Ping 999ms. Karakter aku berlari ke depan, tapi animasinya mundur. Musuh sudah mati tapi kill feed belum update. Aku sudah mati 3 kali tapi layar masih menunjukkan aku hidup. Ini bukan game lag, ini realitas alternatif di mana waktu berjalan lambat.',
    category: 'gaming',
    createdAt: '2025-09-03T21:00:00Z',
    userId: 'u4',
    upVotesBy: ['u1', 'u2', 'u3', 'u5'],
    downVotesBy: ['u6'],
    totalComments: 15,
  },
  {
    id: 't5',
    title: 'Relatable banget: Ketika makan siang tapi lupa beli',
    body: 'Jam 12 siang. Perut mulai keroncongan. Mulai berpikir "ah mungkin aku bisa skip makan". Jam 1 siang. Perut sekarang menggeram seperti hewan liar. Jam 2 siang. Aku sudah mulai melihat makanan di fridge orang lain dengan mata yang berbeda. Jam 3 siang. Aku beli makan siang yang sebenarnya untuk jam 12.',
    category: 'relatable',
    createdAt: '2025-08-28T12:00:00Z',
    userId: 'u5',
    upVotesBy: ['u1', 'u2', 'u3', 'u4', 'u6'],
    downVotesBy: [],
    totalComments: 31,
  },
  {
    id: 't6',
    title: 'Catmeme: Ketika kamu coba masak untuk pertama kali',
    body: 'Resep bilang "tumis bawang sampai harum". Aku tumis bawang. Bau harum muncul. Aku senang. Lalu reseep bilang "masukkan cabai". Aku masukkan cabai. Sekarang dapurnya asap. Alarm kebakaran berbunyi. Tetangga ketawa dari jendela. Ini bukan masak, ini tindakan berani.',
    category: 'catmeme',
    createdAt: '2025-08-25T17:30:00Z',
    userId: 'u6',
    upVotesBy: ['u1', 'u2', 'u4'],
    downVotesBy: ['u3'],
    totalComments: 18,
  },
];

export const comments = [
  {
    id: 'c1',
    threadId: 't1',
    authorId: 'u2',
    body: 'Hahaha ini banget! Aku juga pernah lupa password WiFi rumah sendiri. Sampai sekarang aku pakai password yang sama dengan yang aku pakai 5 tahun lalu.',
    createdAt: '2025-09-10T09:15:00Z',
    upVotesBy: ['u1', 'u3'],
    downVotesBy: [],
  },
  {
    id: 'c2',
    threadId: 't1',
    authorId: 'u3',
    body: 'Jawaban keamanan paling menakutkan adalah "ibu mertua mana". Aku tidak pernah mau tahu jawaban itu.',
    createdAt: '2025-09-10T10:30:00Z',
    upVotesBy: ['u1', 'u4', 'u5'],
    downVotesBy: [],
  },
  {
    id: 'c3',
    threadId: 't2',
    authorId: 'u1',
    body: 'Guru juga pernah bilang "jangan main HP di kelas" tapi aku tetap sembunyi di bawah meja. Strategy winning.',
    createdAt: '2025-09-08T15:00:00Z',
    upVotesBy: ['u2', 'u4'],
    downVotesBy: ['u5'],
  },
  {
    id: 'c4',
    threadId: 't4',
    authorId: 'u5',
    body: 'Ping 999ms itu bukan lag, itu adalah filosofi hidup. Sabar menunggu.',
    createdAt: '2025-09-03T22:00:00Z',
    upVotesBy: ['u4', 'u6'],
    downVotesBy: [],
  },
  {
    id: 'c5',
    threadId: 't5',
    authorId: 'u4',
    body: 'Ini relatable sekali. Aku bahkan sampai lupa beli makan malam juga. Jadi aku makan nasi putih dengan kecap sama air putih. Enak banget menurut aku.',
    createdAt: '2025-08-28T13:00:00Z',
    upVotesBy: ['u1', 'u2', 'u3'],
    downVotesBy: [],
  },
];

export const leaderboardData = [
  { userId: 'u4', score: 3650, rank: 1 },
  { userId: 'u1', score: 2840, rank: 2 },
  { userId: 'u6', score: 2310, rank: 3 },
  { userId: 'u2', score: 1920, rank: 4 },
  { userId: 'u3', score: 1450, rank: 5 },
  { userId: 'u5', score: 890, rank: 6 },
];

export function getUserById(id) {
  return users.find((u) => u.id === id);
}

export function getThreadById(id) {
  return threads.find((t) => t.id === id);
}

export function getCommentsForThread(threadId) {
  return comments.filter((c) => c.threadId === threadId);
}

export function getLeaderboard() {
  return leaderboardData.map((entry) => ({
    ...entry,
    user: getUserById(entry.userId),
  }));
}
