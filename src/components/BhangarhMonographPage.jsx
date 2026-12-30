import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause } from 'lucide-react'
import DecryptText from './DecryptText'

const CURSE_TABS = [
  {
    id: 'balu-nath',
    label: '[ 01 / GURU BALU NATH ]',
    title: 'Guru Balu Nath',
    body: "Before a single foundation stone was laid, a respected ascetic named Balu Nath lived in quiet meditation on the hillside overlooking the planned city. Raja Bhagwant Das sought his blessing before beginning construction. Balu Nath agreed, but issued one absolute condition: the shadow of the royal palace must never fall across his dwelling. For years, rulers respected the boundary. Generations later, however, an ambitious descendant—legend often names Ajab Singh—expanded the palace upward until its towering silhouette crossed the ascetic's retreat at dusk. Outraged by the broken vow, Balu Nath cursed the entire city, declaring that it would fall into ruin and that no roof would ever stay standing over the heads of its inhabitants. To this day, the small stone samadhi (shrine) attributed to Balu Nath still sits near the ruins, and locals repeat the claim that whenever a house inside Bhangarh is given a roof, it inexplicably collapses.",
  },
  {
    id: 'singhiya',
    label: '[ 02 / TANTRIK SINGHIYA ]',
    title: 'Tantrik Singhia',
    body: "A second, more dramatic legend centers on Princess Ratnavati, remembered in folklore as one of the most radiant women in Rajputana, and Singhia, a local sorcerer skilled in black magic. Knowing he could never win the princess's hand by status or birth, Singhia waited for her maidservant at the town bazaar and secretly cast an enchantment over a bottle of scented oil meant for the princess—believing that once she applied it, she would fall irreversibly under his spell. Ratnavati, suspicious of the exchange, noticed the unnatural shimmer in the flask and hurled it against a massive boulder nearby. Freed from her grip, the enchanted oil turned against its creator: the boulder broke loose, rolled down the street, and crushed Singhia beneath it. With his dying breath, the sorcerer cursed Bhangarh—vowing that the city would perish and its souls would remain trapped within the walls forever.",
  },
]

const ANATOMY_ITEMS = [
  {
    label: 'The Five Gates',
    detail:
      'Entry requires passing through five fortified stone portals—Lahori Gate, Ajmeri Gate, Phulbari Gate, Delhi Gate, and Hanuman Gate—each built to slow invading armies and trap elephants inside narrow turning courtyards.',
  },
  {
    label: 'Jauhari Bazaar',
    detail:
      'Immediately beyond the main gate stretches a long, straight avenue lined with identical stone storefronts—once filled with spice merchants, textile weavers, and jewelers. Every single stall is now completely open to the sky.',
  },
  {
    label: 'The Royal Palace (Johari & Kesar Kyari)',
    detail:
      'Rising at the base of the Aravalli slope, the four-story royal residence (once seven stories high before its upper tiers crumbled) offers a sweeping view of the entire abandoned valley.',
  },
  {
    label: 'The Surviving Temples',
    detail:
      'Perhaps the strangest visual contrast in Bhangarh is that while the palaces, homes, and market shops lie roofless and fractured, the stone temples—especially the Gopinath Temple (built on a raised 14-foot plinth with sharp, expressive wall carvings) and the Someshwar Temple—still stand structurally solid and actively used for daytime worship.',
  },
]

const EVIDENCE_PHOTOS = [
  {
    title: 'Gopinath Temple',
    subtitle: 'SANDSTONE SHIKHARA • 16TH CENTURY',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Jauhari Bazaar Ruins',
    subtitle: 'ROOFLESS STONE SHOPS • MAIN AVENUE',
    image: '/images/bhangarh-hero.jpg',
  },
  {
    title: 'Royal Palace Arches',
    subtitle: 'UPPER CITADEL • ARAVALLI FOOTHILLS',
    image: '/images/bhangarh-palace.jpg',
  },
]

const AUDIO_BARS = [32, 68, 48, 90, 58, 82, 40, 94, 64, 50, 78, 42]
const RUINS_VIDEO_URL =
  'https://assets.mixkit.co/videos/preview/mixkit-dark-foggy-forest-silhouette-42834-large.mp4'

export default function BhangarhMonographPage({ onBack }) {
  const [activeTab, setActiveTab] = useState('balu-nath')
  const [isPlaying, setIsPlaying] = useState(false)

  const currentTab = CURSE_TABS.find((t) => t.id === activeTab) || CURSE_TABS[0]

  return (
    <div className="min-h-screen bg-[#12100E] text-[#EDE3D2] font-sans">
      {/* Minimal Fixed Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#12100E]/85 backdrop-blur-md border-b border-[#3A2F26]">
        <div className="w-full max-w-[1440px] mx-auto h-full px-6 md:px-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9A8A78] hover:text-[#C87A3B] transition-colors cursor-pointer"
          >
            &larr; Back to X09
          </button>

          <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-[#EDE3D2]">
            X09 // FOLKLORE &amp; RUINS
          </span>

          <span className="inline-flex items-center border border-[#C87A3B] text-[#C87A3B] rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
            [ ASI RESTRICTED: 06:00 &ndash; 18:00 ]
          </span>
        </div>
      </header>

      {/* Full-Bleed Cinematic Hero with Clear Ambient Looping Video (100vh) */}
      <section className="relative h-screen w-full overflow-hidden flex flex-col justify-end">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/bhangarh-ruins.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-100"
        >
          <source src={RUINS_VIDEO_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#12100E]" />

        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-12 sm:pb-16 text-center flex flex-col items-center">
          <h1
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-5xl sm:text-7xl md:text-[96px] font-normal uppercase tracking-[-0.02em] leading-[0.95] text-[#EDE3D2] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]"
          >
            BHANGARH FORT
          </h1>
          <p className="mt-4 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#EDE3D2]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
            <DecryptText text="ALWAR, RAJASTHAN • EST. 1573 • ENTRY FORBIDDEN AFTER SUNSET" />
          </p>

          {/* 4-Column Horizontal Metadata Strip */}
          <div className="mt-10 w-full border-y border-[#3A2F26] bg-[#1A1613]/75 backdrop-blur-sm grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#3A2F26] text-left">
            <div className="px-5 py-3.5">
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A8A78]">
                BUILT
              </span>
              <span className="block font-mono text-xs font-semibold text-[#EDE3D2] mt-1">
                1573
              </span>
            </div>
            <div className="px-5 py-3.5">
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A8A78]">
                RULER
              </span>
              <span className="block font-mono text-xs font-semibold text-[#EDE3D2] mt-1">
                RAJA BHAGWANT DAS
              </span>
            </div>
            <div className="px-5 py-3.5">
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A8A78]">
                STATUS
              </span>
              <span className="block font-mono text-xs font-semibold text-[#C87A3B] mt-1">
                ABANDONED RUINS
              </span>
            </div>
            <div className="px-5 py-3.5">
              <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A8A78]">
                CATEGORY
              </span>
              <span className="block font-mono text-xs font-semibold text-[#EDE3D2] mt-1">
                [ HOR / FOLK ]
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Centered Single-Column Editorial Reading Flow */}
      <main className="max-w-3xl mx-auto px-6 py-20 space-y-20">
        {/* Section I — The Abandoned City */}
        <section>
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#C87A3B] mb-4">
            I / THE ABANDONED CITY
          </span>
          <div
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="space-y-6 text-lg sm:text-xl leading-[1.8] text-[#EDE3D2]/90"
          >
            <p>
              At the edge of the Sariska Tiger Reserve in Alwar district, Rajasthan, tucked against the jagged foothills of the Aravalli Range, sit the silent sandstone walls of Bhangarh Fort. Today, it is widely known across India as one of the country&rsquo;s most talked-about haunted sites. Yet before the folklore, the midnight warnings, and the travel vlogs, Bhangarh was an ambitious, thriving royal settlement designed to rival the great cities of medieval Rajputana.
            </p>
            <p>
              Commissioned in 1573 by Raja Bhagwant Das of Amber (a trusted general and ally of the Mughal Emperor Akbar), the fort was built for his younger son, Madho Singh&mdash;who was later succeeded by his son, Chhatar Singh. For generations, the town inside the massive fortification walls hummed with daily life. It was laid out with remarkable urban planning: three concentric layers of stone defenses, wide cobblestone avenues, a bustling market district known as Jauhari Bazaar (the jewelers&rsquo; market), Nachtani Ki Haveli (the dancer&rsquo;s mansion), royal stepwells, manicured gardens fed by mountain springs, and intricately carved temples dedicated to Gopinath, Someshwar, Keshav Rai, Mangla Devi, and Hanuman.
            </p>
            <p>
              By the late 18th century, however, the city was empty. No single battlefield massacre explains its sudden silence. Historians generally point to a slower, more believable collapse: the weakening of the Mughal Empire, regional power struggles (including the siege by Ajab Singh of Ajabgarh around 1720), severe famines that swept Rajputana in the 1780s, and the gradual decline of local trade routes. As water dried up and protection faded, residents packed what they could and moved to safer towns&mdash;leaving behind intact stone temples and roofless walls that slowly surrendered to the Aravalli forest.
            </p>
          </div>
        </section>

        {/* Section II — The Twin Curses (Interactive Tab Switcher) */}
        <section>
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#C87A3B] mb-4">
            II / THE TWIN CURSES
          </span>

          <div className="bg-[#1A1613] border border-[#3A2F26]">
            {/* Tab Bar */}
            <div
              role="tablist"
              aria-label="Twin curses folklore"
              className="flex flex-wrap border-b border-[#3A2F26]"
            >
              {CURSE_TABS.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#EDE3D2]'
                        : 'text-[#9A8A78] hover:text-[#EDE3D2]'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C87A3B]" />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Tab Panel */}
            <div className="p-6 sm:p-8 min-h-[210px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  <h2
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-2xl text-[#EDE3D2] mb-3"
                  >
                    {currentTab.title}
                  </h2>
                  <p
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    className="text-base sm:text-lg leading-[1.75] text-[#EDE3D2]/85"
                  >
                    {currentTab.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Section III — Anatomy of the Ruins (Bullet Grid) */}
        <section className="space-y-6">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#C87A3B]">
            III / ANATOMY OF THE RUINS
          </span>
          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-lg sm:text-xl leading-[1.8] text-[#EDE3D2]/90"
          >
            Walking through Bhangarh today feels like stepping onto a frozen film set. Unlike many forts in Rajasthan that were stripped bare for modern construction, Bhangarh&rsquo;s core layout remains eerily intact:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ANATOMY_ITEMS.map((item) => (
              <div
                key={item.label}
                className="bg-[#1A1613] border border-[#3A2F26] p-5"
              >
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C87A3B] mb-2">
                  {item.label}
                </h3>
                <p
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  className="text-sm sm:text-base leading-[1.7] text-[#EDE3D2]/85"
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section IV — Why Entry Stops at Sunset (ASI Notice) */}
        <section className="space-y-6">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#C87A3B]">
            IV / WHY ENTRY STOPS AT SUNSET (ASI NOTICE)
          </span>

          <div className="border-2 border-[#C87A3B] bg-[#2E2218] p-6 sm:p-8">
            <span className="block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#C87A3B] mb-3">
              NOTICE // ARCHAEOLOGICAL SURVEY OF INDIA (ASI)
            </span>
            <p className="font-mono text-sm leading-relaxed text-[#EDE3D2]">
              &ldquo;Entering the borders of Bhangarh before sunrise and after sunset is strictly prohibited. Legal action will be taken against anyone who does not follow these instructions.&rdquo;
            </p>
          </div>

          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-base sm:text-lg leading-[1.75] text-[#9A8A78]"
          >
            It is the single most photographed signboard in Indian folklore&mdash;and the main reason Bhangarh&rsquo;s reputation grew far beyond Rajasthan. While ghost hunters and pop-culture documentaries treat the curfew as proof of paranormal danger, ASI officials and forest rangers give a far more practical reason: there is zero artificial lighting anywhere inside the sprawling ruins. Uneven, collapsed stone staircases, hidden wells, and unstable masonry make walking after dark genuinely hazardous. More importantly, Bhangarh borders the Sariska Tiger Reserve&mdash;meaning leopards, jackals, wild boars, snakes, and dense colonies of bats actively reclaim the ruins the moment daylight fades.
          </p>
        </section>

        {/* Section V — Field Notes & Atmosphere */}
        <section className="space-y-4">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#C87A3B]">
            V / FIELD NOTES &amp; ATMOSPHERE
          </span>
          <p
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-lg sm:text-xl leading-[1.8] text-[#EDE3D2]/90"
          >
            Ask daytime visitors what lingers longest about Bhangarh, and most mention the sound&mdash;or the lack of it. Between the dry rustle of peepal leaves, echoing monkey calls bouncing off empty sandstone arches, and the sudden drop in temperature inside the shadowed stepwells, the fort carries a heavy, unmistakable stillness. Whether you view it as a cursed medieval city or a monument to famine and shifting empires, Bhangarh remains one of India&rsquo;s most hauntingly preserved reminders of how quickly a bustling world can fall silent.
          </p>
        </section>

        {/* Visual Evidence Strip (3-Column Full-Color Grid) */}
        <section>
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#C87A3B] mb-5">
            VISUAL EVIDENCE STRIP
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {EVIDENCE_PHOTOS.map((photo) => (
              <figure
                key={photo.title}
                className="group bg-[#1A1613] border border-[#3A2F26] p-2.5 transition-colors duration-300 hover:border-[#C87A3B]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#12100E]">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="mt-3 px-1">
                  <span className="block font-mono text-xs font-semibold text-[#EDE3D2]">
                    {photo.title}
                  </span>
                  <span className="block font-mono text-[9px] uppercase tracking-[0.12em] text-[#9A8A78] mt-1">
                    {photo.subtitle}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Audio Dispatch Strip */}
        <section className="pt-8 border-t border-[#3A2F26]">
          <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#C87A3B] mb-4">
            AUDIO DISPATCH
          </span>

          <div className="border border-[#3A2F26] bg-[#1A1613] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause audio dispatch' : 'Play audio dispatch'}
                className="w-10 h-10 rounded-full bg-[#C87A3B] text-[#12100E] flex items-center justify-center shrink-0 hover:brightness-110 transition-all cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>

              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#EDE3D2]">
                  NIGHTFALL AT ARVALLI RIDGE &mdash; 1998
                </p>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A8A78] mt-0.5">
                  [ FIELD TAPE #012 // ALWAR ]
                </span>
              </div>
            </div>

            <div
              className="flex items-end gap-1 h-7 self-end sm:self-center"
              aria-hidden="true"
            >
              {AUDIO_BARS.map((height, idx) => (
                <span
                  key={idx}
                  className={`w-[2px] bg-[#C87A3B] rounded-full ${
                    isPlaying ? 'wave-bar opacity-95' : 'opacity-45'
                  }`}
                  style={{
                    height: `${height}%`,
                    animationDelay: `${idx * 90}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
