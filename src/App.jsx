import ReactSelect from 'react-select'
import { useState } from 'react'
import { Copy, Sparkles, Shuffle } from 'lucide-react'

import {
  locations,
  natureSounds,
  animalSounds,
  times,
  moods,
  styles,
  presets,
  LOCKED_SETTINGS,
} from './config/asmrPromptConfig.js'

const pickRandom = (arr) =>
  arr[Math.floor(Math.random() * arr.length)]

export default function App() {
  const [location, setLocation] = useState('')
  const [nature, setNature] = useState('')
  const [animal, setAnimal] = useState('')
  const [time, setTime] = useState('')
  const [mood, setMood] = useState('')
  const [style, setStyle] = useState('')
  const [copied, setCopied] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const applyPreset = (key) => {
    const preset = presets[key]
    if (!preset) return
    setLocation(preset.location)
    setNature(preset.nature)
    setAnimal(preset.animal)
    setTime(preset.time)
    setMood(preset.mood)
    setStyle(preset.style)
  }

  // ⚡ AUTO CALM MODE
  const applyAutoCalm = () => {
    setLocation(pickRandom(locations))
    setTime(pickRandom(times))
    setMood(pickRandom(moods))
    setStyle(pickRandom(styles))
    setNature(pickRandom(natureSounds))
    setAnimal('')
  }

  const generatePrompt = () => {
    if (!location || !time || !mood || !style) {
      return 'Silakan pilih minimal pengaturan visual.'
    }

    return `Create a seamless looping cinematic ASMR video.

🎬 VISUAL SCENE:
Location: ${location}
Time: ${time}
Visual Style: ${style}

📷 CAMERA:
Static tripod shot
No camera movement

🎧 AMBIENT CONTEXT (DESCRIPTIVE ONLY):
Environment Atmosphere: ${nature || 'Natural ambience'}
Nature Presence: ${animal || 'None'}

🎨 MOOD:
Emotional Tone: ${mood}

${LOCKED_SETTINGS}

❌ AVOID:
- Camera motion
- Flickering
- Warping
- Fast transitions
- Text, humans, logos`
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatePrompt())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <header className="text-center mb-10">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-blue-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              ASMR Cinematic Prompt Generator
            </h1>
          </div>
          <p className="text-gray-400">Static • Loop • Calm • AI Ready</p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* LEFT */}
          <section className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 space-y-5">

            <h2 className="text-lg font-semibold text-blue-300">
              Basic Settings
            </h2>

            <SearchableSelect label="Lokasi" value={location} onChange={setLocation} options={locations} />
            <SearchableSelect label="Waktu" value={time} onChange={setTime} options={times} />
            <SearchableSelect label="Mood Emosi" value={mood} onChange={setMood} options={moods} />
            <SearchableSelect label="Gaya Visual" value={style} onChange={setStyle} options={styles} />

            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-sm text-gray-300 hover:text-white"
            >
              {showAdvanced ? '▼ Sembunyikan Advanced' : '▶ Tampilkan Advanced'}
            </button>

            {showAdvanced && (
              <div className="pt-4 border-t border-gray-700 space-y-4">
                <h3 className="text-sm font-semibold text-purple-300">
                  Advanced (Opsional)
                </h3>

                <SearchableSelect
                  label="Atmosfer Lingkungan"
                  value={nature}
                  onChange={setNature}
                  options={natureSounds}
                />

                <SearchableSelect
                  label="Kehadiran Alam"
                  value={animal}
                  onChange={setAnimal}
                  options={animalSounds}
                />
              </div>
            )}

            <div className="pt-4 border-t border-gray-700 space-y-2">
              <button onClick={applyAutoCalm} className="w-full btn-emerald flex justify-center gap-2">
                <Shuffle className="w-4 h-4" /> Auto Calm Mode
              </button>

              <button onClick={() => applyPreset('sleep')} className="w-full btn-indigo">
                🌙 ASMR Sleep
              </button>
              <button onClick={() => applyPreset('rain')} className="w-full btn-blue">
                🌧️ Rain Therapy
              </button>
              <button onClick={() => applyPreset('anxiety')} className="w-full btn-emerald">
                🧘 Anxiety Relief
              </button>
            </div>
          </section>

          {/* RIGHT */}
          <section className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 space-y-4">
            <h2 className="text-lg font-semibold text-green-300">
              Generated Prompt
            </h2>

            <textarea
              readOnly
              value={generatePrompt()}
              className="w-full h-96 bg-gray-900 border border-gray-600 rounded-lg p-4 text-sm font-mono text-gray-300 resize-none"
            />

            <button
              onClick={copyToClipboard}
              className={`w-full flex justify-center gap-2 py-3 rounded-lg ${
                copied ? 'bg-green-600' : 'bg-gradient-to-r from-orange-500 to-pink-500'
              }`}
            >
              <Copy className="w-5 h-5" />
              {copied ? 'Tersalin!' : 'Salin Prompt'}
            </button>
          </section>

        </main>

        <footer className="mt-12 text-center text-gray-500 text-sm">
          Locked: Static Camera • Loop • 5s • No Audio Generation
        </footer>
      </div>
    </div>
  )
}

/* SEARCHABLE SELECT */
function SearchableSelect({ label, value, onChange, options }) {
  const selectOptions = options.map((opt) => ({
    value: opt,
    label: opt,
  }))

  return (
    <div>
      <label className="block text-sm mb-2 text-gray-300">
        {label}
      </label>

      <ReactSelect
        value={selectOptions.find(o => o.value === value) || null}
        onChange={(selected) => onChange(selected.value)}
        options={selectOptions}
        isSearchable
        placeholder={`Pilih ${label.toLowerCase()}...`}
        styles={{
          control: (base) => ({
            ...base,
            backgroundColor: '#1f2937',
            borderColor: '#4b5563',
            color: '#f9fafb',
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: '#111827',
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isFocused ? '#374151' : '#111827',
            color: '#f9fafb',
          }),
          singleValue: (base) => ({
            ...base,
            color: '#f9fafb',
          }),
          placeholder: (base) => ({
            ...base,
            color: '#9ca3af',
          }),
        }}
      />
    </div>
  )
}
