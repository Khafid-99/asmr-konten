import { useState } from 'react'
import { Copy, Sparkles } from 'lucide-react'

export default function App() {
  const [location, setLocation] = useState('')
  const [nature, setNature] = useState('')
  const [animal, setAnimal] = useState('')
  const [time, setTime] = useState('')
  const [mood, setMood] = useState('')
  const [style, setStyle] = useState('')
  const [copied, setCopied] = useState(false)

  const locations = [
    'Hutan pinus berkabut',
    'Hutan hujan tropis',
    'Hutan bambu Jepang',
    'Pegunungan bersalju',
    'Lembah hijau berkabut',
    'Padang rumput luas',
    'Savana Afrika',
    'Pantai pasir putih sepi',
    'Pantai berbatu',
    'Danau pegunungan',
    'Sungai kecil di hutan',
    'Air terjun tersembunyi',
    'Delta sungai',
    'Laut tenang horizon luas',
    'Desa pegunungan tradisional',
    'Jalan pedesaan berkabut',
    'Taman Jepang Zen',
    'Kota kecil hujan malam',
    'Reruntuhan alam kuno',
    'Lembah fantasi cinematic',
  ]

  const natureSounds = [
    'Aliran sungai lembut',
    'Gemericik air batu',
    'Ombak pantai pelan',
    'Air hujan ringan',
    'Hujan di atap kayu',
    'Tetesan air gua',
    'Air danau beriak',
    'Air terjun jauh',
    'Angin lembut pepohonan',
    'Angin pegunungan',
    'Angin gurun',
    'Desiran daun kering',
    'Api unggun',
    'Salju jatuh',
    'Gemerisik rumput',
    'Kabut bergerak',
    'Petir jauh',
    'Hening alami',
    'Resonansi gua',
    'Angin pantai malam',
  ]

  const animalSounds = [
    'Burung berkicau pagi',
    'Burung malam',
    'Burung laut',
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
    'Gajah savana',
    'Kuda padang rumput',
    'Ikan melompat',
    'Lumba-lumba jauh',
    'Anjing desa jauh',
    'Hewan liar jauh',
    'Tanpa suara hewan',
  ]

  const times = [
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

  const moods = [
    'Cozy (hangat dan aman)',
    'Lonely (sunyi reflektif)',
    'Mystical (magis dan misterius)',
    'Peaceful (tenang dan damai)',
  ]

  const styles = [
    'Cinematic 8K Ultra Realistic',
    'Slow cinema',
    'Film look natural',
    'IMAX nature',
    'Zen ambience',
    'Minimalist calm',
    'Dreamy soft focus',
    'Fantasy realism',
    'Hyper realistic',
    'Documentary nature',
  ]

  const presets = {
    sleep: {
      name: 'ASMR Sleep',
      location: 'Hutan pinus berkabut',
      nature: 'Angin lembut pepohonan',
      animal: 'Jangkrik malam',
      time: 'Malam sunyi',
      mood: 'Peaceful (tenang dan damai)',
      style: 'Zen ambience',
    },
    rain: {
      name: 'Rain Therapy',
      location: 'Kota kecil hujan malam',
      nature: 'Air hujan ringan',
      animal: 'Tanpa suara hewan',
      time: 'Malam hujan',
      mood: 'Cozy (hangat dan aman)',
      style: 'Minimalist calm',
    },
    anxiety: {
      name: 'Anxiety Relief',
      location: 'Danau pegunungan',
      nature: 'Aliran sungai lembut',
      animal: 'Burung berkicau pagi',
      time: 'Pagi berkabut',
      mood: 'Peaceful (tenang dan damai)',
      style: 'Slow cinema',
    },
  }

  const generatePrompt = () => {
    if (!location || !nature || !animal || !time || !mood || !style) {
      return 'Silakan pilih semua option untuk generate prompt'
    }

    const prompt = `Create a cinematic ASMR video with these specifications:

🎬 VISUAL SETTING:
Location: ${location}
Time of Day: ${time}
Visual Style: ${style}

🎵 AUDIO AMBIENCE:
Nature Sounds: ${nature}
Animal Sounds: ${animal}

🎨 MOOD & ATMOSPHERE:
Emotional Tone: ${mood}

📋 TECHNICAL REQUIREMENTS:
- Resolution: 8K Ultra (7680 x 4320)
- Frame Rate: 24fps (cinematic)
- Color Grading: Warm, professional color science
- Motion: Slow, deliberate camera movements
- Audio Mix: High-quality ambient sound, layered
- Duration: 8 minutes continuous
- No dialogue or music (ambient only)

✨ QUALITY TARGETS:
- Ultra-realistic production
- Cinematic lighting and composition
- Professional color grading
- Immersive 3D audio
- Smooth, stabilized footage

❌ AVOID:
- Fast cuts or transitions
- Jarring sounds
- Unnatural colors
- Artificial or synthetic audio
- Sudden camera movements
- Text overlays
- People or human presence`

    return prompt
  }

  const applyPreset = (presetKey) => {
    const preset = presets[presetKey]
    setLocation(preset.location)
    setNature(preset.nature)
    setAnimal(preset.animal)
    setTime(preset.time)
    setMood(preset.mood)
    setStyle(preset.style)
  }

  const copyToClipboard = () => {
    const prompt = generatePrompt()
    navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const prompt = generatePrompt()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-blue-400" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              ASMR Cinematic Prompt Generator
            </h1>
            <Sparkles className="w-8 h-8 text-purple-400" />
          </div>
          <p className="text-gray-400 text-lg">
            Buat prompt AI Video Generator profesional untuk konten ASMR & Cinematic 8K
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Controls */}
          <div className="space-y-6">
            <div className="bg-gray-800/50 backdrop-blur border border-gray-700 rounded-lg p-6 space-y-6">
              {/* Dropdowns Section */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-blue-300 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  Pengaturan Visual & Audio
                </h2>

                {/* Location */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Lokasi Pemandangan
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                  >
                    <option value="">Pilih lokasi...</option>
                    {locations.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Nature Sound */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Suara Alam
                  </label>
                  <select
                    value={nature}
                    onChange={(e) => setNature(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                  >
                    <option value="">Pilih suara alam...</option>
                    {natureSounds.map((sound) => (
                      <option key={sound} value={sound}>
                        {sound}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Animal Sound */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Suara Hewan
                  </label>
                  <select
                    value={animal}
                    onChange={(e) => setAnimal(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                  >
                    <option value="">Pilih suara hewan...</option>
                    {animalSounds.map((sound) => (
                      <option key={sound} value={sound}>
                        {sound}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Time */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Suasana Waktu
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                  >
                    <option value="">Pilih waktu...</option>
                    {times.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Mood */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Mood Emosi
                  </label>
                  <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                  >
                    <option value="">Pilih mood...</option>
                    {moods.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Style */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Gaya Visual
                  </label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-50 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                  >
                    <option value="">Pilih gaya...</option>
                    {styles.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Presets Section */}
              <div className="space-y-3 pt-6 border-t border-gray-700">
                <h3 className="text-sm font-semibold text-purple-300 flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                  Preset Cepat
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  <button
                    onClick={() => applyPreset('sleep')}
                    className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 px-4 py-3 rounded-lg font-medium transition transform hover:scale-105 active:scale-95"
                  >
                    ✨ ASMR Sleep
                  </button>
                  <button
                    onClick={() => applyPreset('rain')}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 px-4 py-3 rounded-lg font-medium transition transform hover:scale-105 active:scale-95"
                  >
                    🌧️ Rain Therapy
                  </button>
                  <button
                    onClick={() => applyPreset('anxiety')}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 px-4 py-3 rounded-lg font-medium transition transform hover:scale-105 active:scale-95"
                  >
                    🧘 Anxiety Relief
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Generated Prompt */}
          <div className="space-y-6">
            <div className="bg-gray-800/50 backdrop-blur border border-gray-700 rounded-lg p-6 space-y-4">
              <h2 className="text-xl font-semibold text-green-300 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Generated Prompt
              </h2>

              {/* Textarea */}
              <textarea
                value={prompt}
                readOnly
                className="w-full h-80 bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-gray-300 text-sm font-mono resize-none focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition"
                placeholder="Prompt Anda akan muncul di sini..."
              />

              {/* Copy Button */}
              <button
                onClick={copyToClipboard}
                className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition transform hover:scale-105 active:scale-95 ${
                  copied
                    ? 'bg-green-600 text-white'
                    : 'bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-400 hover:to-pink-400 text-white'
                }`}
              >
                <Copy className="w-5 h-5" />
                {copied ? 'Tersalin!' : 'Salin Prompt'}
              </button>

              {/* Info Box */}
              <div className="bg-blue-900/20 border border-blue-700/50 rounded-lg p-4 text-sm text-blue-200">
                <p className="font-medium mb-2">💡 Tips:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Gunakan preset untuk setup cepat</li>
                  <li>• Kustomisasi sesuai kebutuhan Anda</li>
                  <li>• Copy prompt dan paste ke AI Video Generator</li>
                  <li>• Hasil terbaik dengan model 8K Ultra Realistic</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm border-t border-gray-800 pt-8">
          <p>
            ASMR Cinematic Prompt Generator • Dibuat dengan React + Vite + Tailwind CSS
          </p>
          <p className="mt-2">
            Siap di-deploy ke Vercel • Frontend Only • No Backend Required
          </p>
        </div>
      </div>
    </div>
  )
}
