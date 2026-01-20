/* =========================================================
   ASMR CINEMATIC PROMPT CONFIG
   Editable: UI Dropdown
   Locked: System Prompt (Hidden from user)
   ========================================================= */

/* ================================
   VISUAL LOCATIONS (EDITABLE)
   ================================ */
export const locations = [
  'Hutan pinus berkabut',
  'Hutan hujan tropis',
  'Hutan bambu Jepang',
  'Pegunungan bersalju sunyi',
  'Lembah hijau berkabut',
  'Padang rumput luas',
  'Savana Afrika senja',
  'Pantai pasir putih sepi',
  'Pantai berbatu malam',
  'Danau pegunungan tenang',
  'Sungai kecil di hutan',
  'Air terjun tersembunyi',
  'Delta sungai sunyi',
  'Laut tenang horizon luas',
  'Desa pegunungan tradisional',
  'Jalan pedesaan berkabut',
  'Taman Zen Jepang',
  'Kota kecil hujan malam',
  'Reruntuhan alam kuno',
  'Lembah fantasi cinematic',
]

/* ================================
   NATURE AMBIENT SOUNDS (EDITABLE)
   ================================ */
export const natureSounds = [
  'Aliran sungai lembut',
  'Gemericik air di bebatuan',
  'Ombak pantai pelan',
  'Hujan ringan',
  'Hujan di atap kayu',
  'Tetesan air gua',
  'Air danau beriak pelan',
  'Air terjun jauh',
  'Angin lembut pepohonan',
  'Angin pegunungan dingin',
  'Angin gurun pelan',
  'Desiran daun kering',
  'Api unggun pelan',
  'Salju jatuh lembut',
  'Gemerisik rumput',
  'Kabut pagi bergerak',
  'Petir jauh lembut',
  'Keheningan alami',
  'Resonansi gua alami',
  'Angin pantai malam',
]

/* ================================
   ANIMAL AMBIENCE (EDITABLE)
   ================================ */
export const animalSounds = [
  'Burung berkicau pagi',
  'Burung malam',
  'Burung laut jauh',
  'Burung tropis',
  'Burung migrasi',
  'Jangkrik malam',
  'Serangga hutan',
  'Belalang',
  'Lebah jauh',
  'Katak rawa',
  'Kodok hujan',
  'Rusa jauh',
  'Serigala jauh',
  'Gajah savana jauh',
  'Kuda padang rumput',
  'Ikan melompat',
  'Lumba-lumba jauh',
  'Anjing desa jauh',
  'Hewan liar jauh',
  'Tanpa suara hewan',
]

/* ================================
   TIME & LIGHTING (EDITABLE)
   ================================ */
export const times = [
  'Pagi berkabut',
  'Sunrise keemasan',
  'Siang berawan',
  'Sore keemasan',
  'Sunset jingga',
  'Blue hour cinematic',
  'Malam berbintang',
  'Malam hujan',
  'Malam sunyi',
  'Twilight calm',
]

/* ================================
   MOOD / EMOTIONAL TONE (EDITABLE)
   ================================ */
export const moods = [
  'Cozy (hangat dan aman)',
  'Lonely (sunyi reflektif)',
  'Mystical (magis dan misterius)',
  'Peaceful (tenang dan damai)',
]

/* ================================
   VISUAL STYLE (EDITABLE)
   ================================ */
export const styles = [
  "Ultra realistic documentary style",
  "Photorealistic natural lighting",
  "Raw camera real-world footage"
]

/* ================================
   PRESETS (ONE CLICK)
   ================================ */
export const presets = {
  sleep: {
    location: 'Hutan pinus berkabut',
    nature: 'Angin lembut pepohonan',
    animal: 'Jangkrik malam',
    time: 'Malam sunyi',
    mood: 'Peaceful (tenang dan damai)',
    style: 'Ultra realistic documentary style',
  },
  rain: {
    location: 'Kota kecil hujan malam',
    nature: 'Hujan ringan',
    animal: 'Tanpa suara hewan',
    time: 'Malam hujan',
    mood: 'Cozy (hangat dan aman)',
    style: 'Photorealistic natural lighting',
  },
  anxiety: {
    location: 'Danau pegunungan tenang',
    nature: 'Aliran sungai lembut',
    animal: 'Burung berkicau pagi',
    time: 'Pagi berkabut',
    mood: 'Peaceful (tenang dan damai)',
    style: 'Raw camera real-world footage',
  },
  deepSleep: {
  location: 'Hutan pinus berkabut',
  nature: 'Angin lembut pepohonan',
  animal: 'Jangkrik malam',
  time: 'Malam sunyi',
  mood: 'Peaceful (tenang dan damai)',
  style: 'Photorealistic natural lighting',
  },
  meditation: {
  location: 'Danau pegunungan tenang',
  nature: 'Air danau beriak pelan',
  animal: 'Tanpa suara hewan',
  time: 'Pagi berkabut',
  mood: 'Mystical (magis dan misterius)',
  style: 'Ultra realistic documentary style',
  },
}

/* ================================
   LOCKED SYSTEM SETTINGS (HIDDEN)
   ================================ */
export const LOCKED_SETTINGS = `
📋 DEFAULT AI VIDEO SETTINGS (LOCKED):
• Duration: 5 seconds
• Loop: Enabled
• Detail Level: High
• Motion: Static camera (tripod)
• Camera Movement: None
• Focus: Stable
• Lighting: Natural & consistent

🎧 AUDIO RULES (LOCKED):
• Ambient audio only
• External audio layer
• No voice
• No melody
• No rhythm
• Soft volume
• Seamless loop

🛑 STABILITY RULES:
• Anti-flicker
• Anti-warp
• No exposure shift
• No motion jitter
• No frame skipping
`
