# ASMR Cinematic Prompt Generator

Aplikasi web frontend untuk membuat prompt lengkap AI Video Generator khusus video ASMR, ambience, relaxation, sleep, dan cinematic 8K Ultra.

## 🎬 Fitur Utama

- **6 Dropdown Menu** dengan 20+ pilihan setiap kategori:
  - Lokasi Pemandangan
  - Suara Alam
  - Suara Hewan
  - Suasana Waktu
  - Mood Emosi
  - Gaya Visual

- **3 Preset Sekali Klik**:
  - ASMR Sleep
  - Rain Therapy
  - Anxiety Relief

- **Generated Prompt Otomatis**: Prompt profesional dalam Bahasa Indonesia
- **Copy to Clipboard**: Salin prompt dengan satu klik
- **Dark Mode Design**: Interface modern dan cinematic
- **Responsive**: Desktop & Mobile friendly

## 🛠️ Teknologi

- React 18 (Functional Components)
- Vite 5
- Tailwind CSS 3
- Lucide React (Icons)
- Pure Frontend (No Backend)

## 📦 Instalasi & Setup

1. **Pastikan Node.js terinstall** (v16+)

2. **Navigasi ke folder project**:
   ```bash
   cd "d:\im23d\asmr konten"
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Jalankan development server**:
   ```bash
   npm run dev
   ```

5. **Buka di browser**: http://localhost:5173

## 🚀 Build & Deploy

### Build untuk Production
```bash
npm run build
```

### Preview Build Lokal
```bash
npm run preview
```

### Deploy ke Vercel

1. **Setup Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Atau** - Push ke GitHub dan connect dengan Vercel Dashboard untuk auto-deploy

## 📋 Struktur Project

```
asmr-konten/
├── src/
│   ├── App.jsx           # Komponen utama
│   ├── index.css         # Tailwind styles
│   └── main.jsx          # Entry point React
├── index.html            # HTML template
├── package.json          # Dependencies
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
└── postcss.config.js     # PostCSS configuration
```

## 💡 Cara Penggunaan

1. **Pilih Kategori**: Gunakan dropdown untuk memilih setiap kategori
2. **Atau Gunakan Preset**: Klik salah satu preset untuk setup otomatis
3. **Lihat Preview**: Prompt akan di-generate otomatis di panel kanan
4. **Copy Prompt**: Klik "Salin Prompt" untuk copy ke clipboard
5. **Paste di AI Generator**: Gunakan prompt di platform AI Video Generator favorit Anda

## 🎯 Output Prompt

Prompt yang dihasilkan mencakup:
- ✅ Deskripsi visual detail
- ✅ Audio ambience setting
- ✅ Waktu & mood emosi
- ✅ Gaya visual profesional
- ✅ Technical requirements (8K, 24fps, dll)
- ✅ Negative prompt

## 🌟 Fitur Preset

### ASMR Sleep
- Lokasi: Hutan pinus berkabut
- Suara: Angin lembut pepohonan + Jangkrik malam
- Waktu: Malam sunyi
- Mood: Peaceful
- Gaya: Zen ambience

### Rain Therapy
- Lokasi: Kota kecil hujan malam
- Suara: Air hujan ringan + Tanpa hewan
- Waktu: Malam hujan
- Mood: Cozy
- Gaya: Minimalist calm

### Anxiety Relief
- Lokasi: Danau pegunungan
- Suara: Aliran sungai lembut + Burung pagi
- Waktu: Pagi berkabut
- Mood: Peaceful
- Gaya: Slow cinema

## 📱 Responsive Design

- Desktop: Layout 2 kolom (Controls | Prompt)
- Tablet: Layout 2 kolom responsive
- Mobile: Layout stacked 1 kolom

## 🎨 Dark Mode

Aplikasi menggunakan dark theme:
- Background: Gradient gray-950 to black
- Text: Gray-50 untuk high contrast
- Accents: Blue, purple, pink, green gradients

## 🔒 Privacy & Security

- ✅ Frontend only - semua data tetap di browser
- ✅ Tidak ada data yang dikirim ke server
- ✅ Tidak ada tracking atau analytics
- ✅ Aman untuk digunakan kapan saja

## 📄 License

MIT - Bebas digunakan dan dimodifikasi

## 🚀 Next Steps

1. Jalankan `npm install` untuk install dependencies
2. Jalankan `npm run dev` untuk development
3. Deploy ke Vercel dengan `vercel`

---

Made with ❤️ for ASMR & Cinematic Content Creators
