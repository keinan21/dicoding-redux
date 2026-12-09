# Redux Toolkit Cheatsheet — Ruang Diskusi

> Bahasa Indonesia, gaya langsung. Tidak ada filler.

---

## Cara Memakai Dokumen Ini

Dokumen ini adalah panduan belajar, bukan referensi API. Setiap bagian dirancang agar kamu bisa:

1. **Baca konsep** → pahami mengapa sesuatu ada.
2. **Lihat skeleton** → lihat bentuk minimalnya.
3. **Tanya diri sendiri** → verifikasi sebelum lanjut.
4. **Cek checklist** → pastikan tidak ada yang terlewat.

Gunakan ini saat kamu bingung "harus mulai dari mana" atau "kenapa error ini terjadi".

**Aturan utama**: jangan copy-paste skeleton langsung ke proyek. Gunakan sebagai panduan mental, lalu tulis sendiri.

---

## Daftar Isi

1. [Phase-Based TODO Checklist](#1-phase-based-todo-checklist)
2. [RTK Mental Model](#2-rtk-mental-model)
3. [Code Skeletons (Template)](#3-code-skeletons-template)
4. [Data Flow Diagram](#4-data-flow-diagram)
5. [API Endpoint Cheat Sheet](#5-api-endpoint-cheat-sheet)
6. [Debugging Checklist](#6-debugging-checklist)
7. [Mapping Kriteria Utama & Saran](#7-mapping-kriteria-utama--saran)

---

## 1. Phase-Based TODO Checklist

Kerjakan secara berurutan. Jangan loncat. Setiap phase harus lulus checklist-nya sebelum ke phase berikutnya.

### Phase 1 — Setup

- [x] `npm install` selesai, `npm run dev` jalan tanpa error
- [x] Vite + React 19 + Redux Toolkit ter-install
- [x] `src/redux/store.js` dan `src/redux/slices/` folder sudah ada
- [x] `src/api/axiosInstance.js` sudah ada dengan base URL benar
- [x] Import bug `react-router-dom` → `react-router` sudah diperbaiki di `App.jsx`, `main.jsx`, `Navbar.jsx`, `Login.jsx`
- [x] `authSlice.js` sudah import `createAsyncThunk` dengan benar

**Cek diri**: Buka `npm run dev`. Apakah halaman `/` dan `/login` render tanpa error console?

### Phase 2 — Design

- [x] `DESIGN.md` sudah dibaca dan dipahami
- [x] Komponen menggunakan token warna dari DESIGN.md (bukan warna hack)
- [x] Typography mengikuti scale di DESIGN.md
- [x] Spacing menggunakan base unit 4px
- [x] Dark mode CSS variables sudah dipindahkan ke `--accent-primary` (#D97706)
- [x] `lucide-react` dependency ditambahkan ke `package.json` (atau gunakan inline SVG)

**Cek diri**: Buka halaman di mode gelap. Apakah accent warnanya konsisten?

### Phase 3 — Slices

- [ ] `authSlice.js` — state untuk token, isAuthenticated, isLoading, error
- [ ] Buat slice baru untuk `threads` (jika perlu): state untuk threads list, detail, loading, error
- [ ] Buat slice baru untuk `votes` (jika perlu): state untuk upVotesBy, downVotesBy
- [ ] Buat slice baru untuk `leaderboard` (jika perlu): state untuk leaderboard data
- [ ] Setiap slice punya `name`, `initialState`, `reducers`, dan `extraReducers`
- [ ] Export action creators dan reducer default

**Cek diri**: Buka Redux DevTools. Apakah state awal sesuai `initialState`? Apakah action muncul saat dispatch?

### Phase 4 — Thunks

- [ ] `loginUser` thunk sudah ada di `authSlice.js`
- [ ] Buat `registerUser` thunk (POST `/register`)
- [ ] Buat `createThread` thunk (POST `/threads`)
- [ ] Buat `fetchThreads` thunk (GET `/threads`)
- [ ] Buat `voteThread` thunk (POST `/threads/{id}/upvote` atau `/downvote`)
- [ ] Buat `fetchLeaderboard` thunk (GET `/leaderboards`)
- [ ] Setiap thunk pakai `createAsyncThunk` dengan pattern `sliceName/actionName`
- [ ] Setiap thunk handle `rejectWithValue` untuk error
- [ ] API call ada di thunk, **bukan** di komponen

**Cek diri**: Buka Network tab. Apakah request muncul saat dispatch thunk? Apakah URL dan method benar?

### Phase 5 — Store

- [ ] `configureStore` di `store.js` sudah import semua reducer
- [ ] `middleware` default RTK sudah aktif (thunk handling otomatis)
- [ ] `store` dibungkus `<Provider>` di `main.jsx`
- [ ] Tidak ada store tambahan atau duplicate

**Cek diri**: Redux DevTools menunjukkan semua slice di panel. Apakah state berubah saat action dispatch?

### Phase 6 — Components

- [ ] `Navbar` — menampilkan user info, logout button, link ke leaderboard
- [ ] `Home` — ThreadList, ThreadInput, CategoryFilter
- [ ] `ThreadItem` — menampilkan thread dengan vote buttons
- [ ] `ThreadInput` — form untuk buat thread baru
- [ ] `CategoryFilter` — filter chip untuk kategori
- [ ] `LeaderboardItem` — menampilkan rank, avatar, nama, karma
- [ ] `LoginPage` — form login dengan Redux dispatch
- [ ] Semua komponen **murni presentasional** — tidak ada API call langsung
- [ ] Semua komponen pakai `useSelector` untuk baca state, `useDispatch` untuk kirim action

**Cek diri**: Apakah ada komponen yang langsung memanggil `axios`? Jika ya, pindahkan ke thunk.

### Phase 7 — Routes

- [ ] `App.jsx` punya `<Routes>` dan `<Route>` dari `react-router`
- [ ] Route `/` → Home
- [ ] Route `/leaderboards` → Leaderboard page
- [ ] Route `/login` → LoginPage
- [ ] Route `/register` → RegisterPage
- [ ] Route `/threads/:id` → ThreadDetail
- [ ] `BrowserRouter` di `main.jsx` dari `react-router`
- [ ] Tidak ada `action` prop di `<Route>` (invalid di react-router v8) — peringatan ini tetap berlaku

**Cek diri**: Navigasi ke setiap route. Apakah tidak ada error 404 atau blank page?

### Phase 8 — Auth

- [ ] Login flow: `dispatch(loginUser(credentials))` → `.unwrap()` → `navigate('/')`
- [ ] Token disimpan di `localStorage` via thunk
- [ ] `isAuthenticated` state di Redux mencerminkan keberadaan token
- [ ] Logout: dispatch `logout` action → hapus localStorage → redirect ke `/login`
- [ ] Navbar menampilkan dropdown user saat `isAuthenticated === true`
- [ ] Protected route: redirect ke `/login` jika belum authenticated

**Cek diri**: Login berhasil → token ada di localStorage → Navbar menunjukkan user info. Logout → token hilang → Navbar menunjukkan tombol login.

### Phase 9 — Votes

- [ ] `voteThread` thunk menangani upvote dan downvote
- [ ] `ThreadItem` menampilkan state voting yang benar (isUpVoted, isDownVoted)
- [ ] Vote count dihitung: `(upVotesBy?.length || 0) - (downVotesBy?.length || 0)`
- [ ] Optimistic update: UI langsung berubah sebelum API response (opsional, tapi bagus untuk UX)
- [ ] Vote state tersimpan di Redux, bukan local component state

**Cek diri**: Klik upvote → UI langsung berubah → Network tab menunjukkan request PATCH/POST.

### Phase 10 — Leaderboard

- [ ] `fetchLeaderboard` thunk mengambil data dari API
- [ ] `LeaderboardItem` menerima `user`, `score`, `rank` sebagai props
- [ ] Leaderboard diurutkan berdasarkan score descending
- [ ] Top 3 punya special badge (👑, 🥈, 🥉)
- [ ] Loading state dan error state ditangani

**Cek diri**: Buka `/leaderboards`. Apakah data muncul? Apakah loading state tampil dulu?

### Phase 11 — QA

- [ ] `npm run lint` — zero errors
- [ ] `npm run build` — berhasil
- [ ] `npm run preview` — produk jalan
- [ ] Tidak ada `console.log` di production code
- [ ] Tidak ada `any` type (jika pakai TypeScript)
- [ ] Semua komponen punya `aria-label` atau semantic HTML
- [ ] Dark mode berfungsi
- [ ] Responsive di mobile (375px), tablet (768px), desktop (1280px)

**Cek diri**: Buka `npm run lint`. Apakah ada warning? Jika ya, perbaiki sebelum lanjut.

---

## 2. RTK Mental Model

### Konsep Inti

Redux Toolkit (RTK) adalah cara resmi Redux untuk menulis state management dengan lebih sedikit kode. Bayangkan RTK sebagai "kantor" yang mengatur semua data aplikasi.

### Slice

**Slice** = bagian dari state aplikasi. Setiap slice mengurus domain tertentu.

- `auth` → mengurus login, token, autentikasi
- `threads` → mengurus daftar thread dan detail
- `votes` → mengurus status voting
- `leaderboard` → mengurus peringkat pengguna

Satu slice = satu file di `src/redux/slices/`.

### Reducers

**Reducers** = fungsi yang menentukan bagaimana state berubah saat ada action.

- `reducers` → action sinkron (logout, setLoading, dll.)
- `extraReducers` → action asinkron dari `createAsyncThunk` (pending, fulfilled, rejected)

Aturan: reducer hanya boleh mengubah state, tidak boleh melakukan API call.

### createAsyncThunk — pending / fulfilled / rejected

Ini adalah pola RTK untuk handle async:

```
dispatch(loginUser(credentials))
```

Saat dispatch, RTK otomatis kirim 3 action:

1. **pending** → `isLoading = true`, `error = null`
2. **fulfilled** → `isLoading = false`, data masuk ke state
3. **rejected** → `isLoading = false`, `error = pesan_error`

Kamu tidak perlu tulis ketiga action ini secara manual. RTK handle otomatis lewat `extraReducers`.

### configureStore

**configureStore** = membuat Redux store. RTK sudah include:
- Redux Thunk middleware (untuk async)
- Redux DevTools Extension (untuk debugging)
- Immer (untuk immutable updates yang lebih mudah)

Kamu tidak perlu configure middleware secara manual. Cukup pass `reducer` object.

### useSelector / useDispatch

- **useSelector** → baca state dari Redux. Sintaks: `const value = useSelector((state) => state.sliceName.property)`
- **useDispatch** → kirim action ke Redux. Sintaks: `const dispatch = useDispatch()`

Aturan emas: komponen **tidak boleh** langsung memanggil API. Semua API call harus lewat thunk.

---

## 3. Code Skeletons (Template)

> Ini adalah template. Bukan copy-paste finished code. Tulis sendiri berdasarkan pola ini.

### Template: Slice

```js
// src/redux/slices/namaSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosInstance from '../../api/axiosInstance';

// 1. Definisikan thunk (jika ada async)
export const namaAction = createAsyncThunk(
  'namaSlice/namaAction',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/endpoint', payload);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Error');
    }
  }
);

// 2. Definisikan slice
const namaSlice = createSlice({
  name: 'namaSlice',
  initialState: {
    data: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    // Action sinkron
    resetState: (state) => {
      state.data = null;
      state.isLoading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(namaAction.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(namaAction.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
      })
      .addCase(namaAction.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { resetState } = namaSlice.actions;
export default namaSlice.reducer;
```

**Tanya diri**: Apakah `name` unik? Apakah `initialState` mencakup semua property yang dibutuhkan? Apakah `extraReducers` handle ketiga status (pending/fulfilled/rejected)?

### Template: Thunk

```js
// Di dalam slice file, atau file thunk terpisah
export const namaThunk = createAsyncThunk(
  'domain/namaThunk',
  async (parameter, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.method('/endpoint', parameter);
      return response.data.data; // Sesuaikan dengan struktur response API
    } catch (error) {
      const message = error.response?.data?.message || 'Pesan error default';
      return rejectWithValue(message);
    }
  }
);
```

**Tanya diri**: Apakah URL endpoint benar? Apakah method (GET/POST/PUT/DELETE) sesuai? Apakah `rejectWithValue` menangani error dengan benar?

### Template: Store Registration

```js
// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import namaReducer from './slices/namaSlice';
// Import reducer lain jika ada

export const store = configureStore({
  reducer: {
    nama: namaReducer,
    // namaLain: namaLainReducer,
  },
});
```

```js
// src/main.jsx — Provider wrapping
import { Provider } from 'react-redux';
import { store } from './redux/store.js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

**Tanya diri**: Apakah semua reducer sudah terdaftar? Apakah `Provider` membungkus seluruh app?

### Template: Component Consumption

```jsx
// src/pages/NamaPage.jsx
import { useDispatch, useSelector } from 'react-redux';
import { namaThunk, resetState } from '../redux/slices/namaSlice';

export default function NamaPage() {
  const dispatch = useDispatch();

  // Baca state dari Redux
  const { data, isLoading, error } = useSelector((state) => state.nama);

  // Kirim action
  const handleAction = () => {
    dispatch(namaThunk(parameter))
      .unwrap()
      .then(() => {
        // Sukses — navigasi atau update UI
      })
      .catch(() => {
        // Error — sudah di-handle oleh Redux state
      });
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      {/* Render data */}
      <button onClick={handleAction}>Lakukan Action</button>
    </div>
  );
}
```

**Tanya diri**: Apakah `useSelector` path benar? Apakah `dispatch` memanggil thunk yang benar? Apakah `.unwrap()` ada untuk handle promise?

---

## 4. Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    USER INTERACTION                      │
│              (Klik tombol, isi form, dll.)               │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│                  REACT COMPONENT                         │
│   useSelector → baca state                               │
│   useDispatch  → kirim action                            │
│   (TIDAK boleh call API langsung!)                       │
└──────────────────────┬──────────────────────────────────┘
                       │
                       │ dispatch(thunk)
                       ▼
┌─────────────────────────────────────────────────────────┐
│              REDUX STORE (configureStore)                │
│                                                          │
│  ┌──────────────────────────────────────────────┐        │
│  │            REDUX THUNK MIDDLEWARE             │        │
│  │                                              │        │
│  │  1. dispatch → pending action                │        │
│  │  2. Thunk menjalankan API call               │        │
│  │  3. dispatch → fulfilled OR rejected         │        │
│  │                                              │        │
│  └──────────────────┬───────────────────────────┘        │
│                     │                                    │
│                     ▼                                    │
│  ┌──────────────────────────────────────────────┐        │
│  │            SLICE REDUCERS                    │        │
│  │                                              │        │
│  │  reducers        → handle sync actions       │        │
│  │  extraReducers   → handle async thunk        │        │
│  │                                              │        │
│  └──────────────────┬───────────────────────────┘        │
│                     │                                    │
│                     ▼                                    │
│  ┌──────────────────────────────────────────────┐        │
│  │            STATE UPDATED                     │        │
│  │            (Redux DevTools terlihat)         │        │
│  └──────────────────┬───────────────────────────┘        │
│                     │                                    │
│                     ▼                                    │
│  ┌──────────────────────────────────────────────┐        │
│  │         RE-RENDER COMPONENT                  │        │
│  │         (useSelector dapat state baru)       │        │
│  └──────────────────────────────────────────────┘        │
└─────────────────────────────────────────────────────────┘
```

### Aturan Emas

> **API call tidak boleh di komponen.**
>
> Komponen hanya boleh:
> - Baca state lewat `useSelector`
> - Kirim action lewat `useDispatch`
> - Render UI berdasarkan state
>
> Semua API call harus berada di `createAsyncThunk` di dalam slice.

**Cek diri**: Buka semua komponen. Cari kata `axios` atau `fetch`. Jika ada di luar slice/thunk, pindahkan.

---

## 5. API Endpoint Cheat Sheet

Base URL: `https://forum-api.dicoding.dev/v1`

Semua endpoint memerlukan `Authorization: Bearer <accessToken>` kecuali yang sudah disebutkan.

| Method | Endpoint | Purpose | Auth Required | Where It Belongs |
|--------|----------|---------|---------------|------------------|
| POST | `/register` | Daftar akun baru | Tidak | `authSlice.js` — thunk `registerUser` |
| POST | `/login` | Login, dapat token | Tidak | `authSlice.js` — thunk `loginUser` |
| GET | `/threads` | Lihat semua thread | Ya | `threadsSlice.js` — thunk `fetchThreads` |
| GET | `/threads/{threadId}` | Lihat detail thread | Ya | `threadsSlice.js` — thunk `fetchThreadDetail` |
| POST | `/threads` | Buat thread baru | Ya | `threadsSlice.js` — thunk `createThread` |
| POST | `/threads/{threadId}/comments` | Komentar di thread | Ya | `commentsSlice.js` — thunk `commentOnThread` |
| POST | `/threads/{threadId}/up-vote` | Upvote thread | Ya | `votesSlice.js` — thunk `voteThread` |
| POST | `/threads/{threadId}/down-vote` | Downvote thread | Ya | `votesSlice.js` — thunk `voteThread` |
| POST | `/threads/{threadId}/neutral-vote` | Netralisasi vote thread | Ya | `votesSlice.js` — thunk `voteThread` |
| POST | `/threads/{threadId}/comments/{commentId}/up-vote` | Upvote komentar | Ya | `votesSlice.js` — thunk `voteComment` |
| POST | `/threads/{threadId}/comments/{commentId}/down-vote` | Downvote komentar | Ya | `votesSlice.js` — thunk `voteComment` |
| POST | `/threads/{threadId}/comments/{commentId}/neutral-vote` | Netralisasi vote komentar | Ya | `votesSlice.js` — thunk `voteComment` |
| GET | `/leaderboards` | Lihat leaderboard | Ya | `leaderboardSlice.js` — thunk `fetchLeaderboard` |

### Catatan Logout

Logout untuk submission ini adalah **penghapusan token di sisi klien** (hapus `localStorage` dan reset state Redux). Tidak ada endpoint `/logout` yang diverifikasi. Jangan klaim endpoint logout kecuali sudah diverifikasi di dokumentasi API.

### Catatan Refresh Token

Endpoint refresh token **tidak diverifikasi** untuk submission ini. Jika diperlukan, cek dokumentasi API terlebih dahulu sebelum mengklaimnya.

### Struktur Response Umum

```json
{
  "status": "success",
  "data": { ... },
  "message": "Berhasil"
}
```

### Struktur Error Umum

```json
{
  "status": "fail",
  "message": "Pesan error"
}
```

**Tanya diri**: Apakah semua endpoint sudah tercakup? Apakah `Authorization` header sudah ditambahkan di `axiosInstance`?

---

## 6. Debugging Checklist

### Alat yang Dibutuhkan

1. **Redux DevTools** — lihat state dan action
2. **Browser Network Tab** — lihat API request/response
3. **Browser Console** — lihat error dan log

### Debugging Flow

```
1. Apakah error di console?
   → Ya: Baca pesan error. Cek stack trace.
   → Tidak: Lanjut ke langkah 2.

2. Apakah state berubah di Redux DevTools?
   → Ya: Komponen tidak re-render. Cek useSelector path.
   → Tidak: Action tidak dispatch. Cek useDispatch dan handler.

3. Apakah API request muncul di Network tab?
   → Ya: Response error? Cek status code dan body.
   → Tidak: Thunk tidak jalan. Cek configureStore middleware.

4. Apakah token ada di localStorage?
   → Ya: Auth state benar? Cek isAuthenticated di Redux.
   → Tidak: Login gagal. Cek thunk dan response.
```

### console.log Placement

| Lokasi | Tujuan |
|--------|--------|
| Di dalam thunk (sebelum `return`) | Cek parameter dan response |
| Di dalam `extraReducers` | Cek action payload |
| Di komponen (sebelum `dispatch`) | Cek parameter yang dikirim |
| Di komponen (setelah `.unwrap()`) | Cek sukses/error |

**Jangan** letakkan `console.log` di production code. Hanya untuk debugging sementara.

### Common Symptom → Likely Cause

| Symptom | Likely Cause | Check |
|---------|-------------|-------|
| `TypeError: Cannot read properties of undefined` | `useSelector` path salah | Cek `state.namaSlice.property` |
| `Error: Actions must be plain objects` | Lupa `createAsyncThunk` import | Cek import di slice |
| `Network request failed` | Base URL salah atau server mati | Cek `axiosInstance.js` baseURL |
| `401 Unauthorized` | Token expired atau tidak ada | Cek localStorage, refresh thunk |
| `404 Not Found` | Endpoint salah | Cek URL di thunk |
| `isLoading selalu true` | `pending` handler tidak ada atau `fulfilled` tidak jalan | Cek `extraReducers` |
| `State tidak berubah setelah dispatch` | Reducer tidak return state baru | Cek immutable update (pakai Immer) |
| `Component re-render terus-menerus` | `useSelector` return object baru setiap render | Cek apakah selector memoized |
| `TypeError: dispatch is not a function` | `useDispatch` tidak import dari `react-redux` | Cek import |
| `Page blank setelah login` | `navigate` dipanggil sebelum `Provider` | Cek `main.jsx` struktur |

**Tanya diri**: Saya sudah cek ketiga alat (DevTools, Network, Console). Apakah saya sudah menemukan di mana letak masalahnya?

---

## 7. Mapping Kriteria Utama & Saran

### Kriteria Utama 1 — Functionality

| Checklist | Mapping |
|-----------|---------|
| Login & register berjalan | Phase 8: Auth thunk, token di localStorage |
| Thread dapat dibuat, dibaca, di-vote | Phase 4, 9: Thunks untuk CRUD dan vote |
| Navigasi antar halaman | Phase 7: Routes dengan `react-router` |
| Leaderboard menampilkan data | Phase 10: `fetchLeaderboard` thunk |

### Kriteria Utama 2 — Bugs, Style, dan Strict Mode

| Checklist | Mapping |
|-----------|---------|
| Tidak ada import bug `react-router-dom` | Phase 1, 7: Semua import dari `react-router` |
| `npm run lint` zero errors | Phase 11: Oxlint check |
| `npm run build` berhasil | Phase 11: Production build |
| Tidak ada `console.log` di production | Phase 11: Bersihkan debug statements |
| React Strict Mode kompatibel | Phase 6: Komponen murni presentasional |

### Kriteria Utama 3 — Architecture

| Checklist | Mapping |
|-----------|---------|
| State dikelola di Redux, bukan local state | Phase 3-6: Semua state di slice, komponen pakai `useSelector` |
| Tidak ada REST API call di dalam komponen (tidak ada efek di dalam komponen) | Phase 4: Aturan emas — API call hanya di thunk |
| Pemisahan UI dan state jelas | Phase 6: Komponen murni presentasional, state di Redux |
| Komponen modular dan reusable | Phase 6: Setiap komponen punya satu tanggung jawab |

### Saran 1 — Votes

| Checklist | Mapping |
|-----------|---------|
| Upvote, downvote, neutral vote bekerja | Phase 9: `voteThread` dan `voteComment` thunks |
| UI vote state update optimis | Phase 9: `isUpVoted`, `isDownVoted` dari Redux |
| Vote count benar | Phase 9: `(upVotesBy?.length || 0) - (downVotesBy?.length || 0)` |

### Saran 2 — Leaderboard

| Checklist | Mapping |
|-----------|---------|
| Leaderboard data muncul | Phase 10: `fetchLeaderboard` thunk |
| Pengurutan descending | Phase 10: Sorting berdasarkan score |
| Top 3 special badge | Phase 10: 👑, 🥈, 🥉 |

### Saran 3 — Category Filter

| Checklist | Mapping |
|-----------|---------|
| Filter chip berfungsi | Phase 6: `CategoryFilter` component |
| Filter "Semua" dan kategori spesifik | Phase 6: `onSelectCategory` handler |
| Thread terfilter berdasarkan kategori | Phase 6: `ThreadList` menerima filtered data |

### Catatan

- Tidak ada S1..S5 tambahan di atas. Mapping di atas adalah satu-satunya referensi untuk submission ini.
- Setiap phase di checklist harus bisa dipetakan ke minimal satu Kriteria Utama atau Saran.

---

## Quick Reference: Import yang Benar

```js
// Redux Toolkit
import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// React-Redux
import { Provider, useSelector, useDispatch } from 'react-redux';

// React Router (v8: import dari 'react-router', BUKAN 'react-router-dom')
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router';

// Axios
import axios from 'axios';
```

## Quick Reference: File Structure

```
src/
├── api/
│   └── axiosInstance.js          # Axios config, baseURL = https://forum-api.dicoding.dev/v1
├── components/
│   ├── Navbar.jsx                # Navbar dengan auth state
│   ├── ThreadItem.jsx            # Thread card dengan vote
│   ├── ThreadInput.jsx           # Form buat thread
│   ├── CategoryFilter.jsx        # Filter chip
│   ├── LeaderboardItem.jsx       # Leaderboard row
│   └── ...                       # Komponen lain
├── pages/
│   ├── Home.jsx                  # Forum home (Ruang Diskusi)
│   ├── Login.jsx                 # Login page
│   ├── Register.jsx              # Register page
│   └── ...                       # Halaman lain
├── redux/
│   ├── store.js                  # configureStore
│   └── slices/
│       ├── authSlice.js          # Auth state + loginUser thunk
│       └── ...                   # Slice lain
├── App.jsx                       # Routes
└── main.jsx                      # Provider + BrowserRouter (from 'react-router')
```

---

*Dokumen ini terakhir diperbarui: 2026-09-25. Berdasarkan proyek `dicoding-redux` (Ruang Diskusi) dengan stack Vite + React 19 + Redux Toolkit + react-router 8.*
