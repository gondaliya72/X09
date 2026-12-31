import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion'
import { ChevronDown, Play, X, ZoomIn } from 'lucide-react'
import { getDossierBySlug } from '../data/dossiers'
import DecryptText from './DecryptText'
import { K72Footer, K72HeaderNav } from './K72Chrome'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

const EASE = [0.22, 1, 0.36, 1]
const SANS_FONT = "'Inter', 'Helvetica Neue', 'DM Sans', Arial, sans-serif"

const EVIDENCE_TABS = [
    { id: 'videos', label: 'VIDEOS' },
    { id: 'photos', label: 'PHOTOS' },
    { id: 'files', label: 'CASE FILES' },
]

export default function OperationDossierPage({
    slug = 'neptune-spear',
    operationsCount = 6,
    nationsCount = 6,
    onNavigate,
    onOpenMenu,
    onBack,
}) {
    const prefersReducedMotion = usePrefersReducedMotion()
    const dossier = getDossierBySlug(slug)

    const [isDesktop, setIsDesktop] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth >= 768 : true
    )
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 768px)')
        const onChange = (e) => setIsDesktop(e.matches)
        setIsDesktop(mq.matches)
        mq.addEventListener('change', onChange)
        return () => mq.removeEventListener('change', onChange)
    }, [])

    const narrativeRef = useRef(null)
    const timelineRef = useRef(null)
    const fullDossierRef = useRef(null)
    const evidenceRef = useRef(null)
    const heroMediaRef = useRef(null)

    const { scrollYProgress } = useScroll({
        target: heroMediaRef,
        offset: ['start end', 'end start'],
    })

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 26,
        mass: 0.4,
    })

    const imageY = useTransform(
        smoothProgress,
        [0, 1],
        isDesktop ? ['-10%', '10%'] : ['-5%', '5%']
    )
    const imageScale = useTransform(smoothProgress, [0, 0.5, 1], [1.14, 1.06, 1.12])

    const [activeTab, setActiveTab] = useState('videos')
    const [lightboxItem, setLightboxItem] = useState(null)
    const [openDrawerId, setOpenDrawerId] = useState(dossier.caseFiles[0]?.id || null)

    useEffect(() => {
        setActiveTab('videos')
        setOpenDrawerId(dossier.caseFiles[0]?.id || null)
    }, [slug, dossier.caseFiles])

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setLightboxItem(null)
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [])

    const scrollToCaseFiles = () => {
        setActiveTab('files')
        evidenceRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <div
            style={{ fontFamily: SANS_FONT }}
            className="theme-k72 min-h-screen bg-[#FFFFFF] text-[#000000] overflow-x-hidden"
        >
            <K72HeaderNav
                operationsCount={operationsCount}
                nationsCount={nationsCount}
                onNavigate={onNavigate || (() => onBack?.())}
                onOpenMenu={onOpenMenu}
            />

            {/* Asymmetric Hero Block */}
            <section className="px-4 md:px-6 pt-24 md:pt-44">
                <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {/* Left Column: Minimal Dot + Year Stamp */}
                    <div className="md:col-span-4 flex items-center gap-2 text-sm font-medium text-black pt-2">
                        <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#D3FD50] ring-1 ring-black" />
                        <span>{dossier.year}</span>
                        <span className="text-black/40 ml-2 font-mono text-xs">
              // {dossier.caseNumber}
                        </span>
                    </div>

                    {/* Right Column: Giant Wide Title + READ Pill */}
                    <div className="md:col-span-8">
                        <div className="overflow-hidden py-1">
                            <motion.h1
                                initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
                                animate={{ y: '0%', opacity: 1 }}
                                transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
                                style={{ fontFamily: SANS_FONT }}
                                className="text-[clamp(2.2rem,10vw,5.5rem)] md:text-[clamp(2.8rem,6.5vw,5.8rem)] font-normal uppercase leading-[0.95] tracking-[-0.02em] text-black"
                            >
                                {dossier.title}
                            </motion.h1>
                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                narrativeRef.current?.scrollIntoView({ behavior: 'smooth' })
                            }
                            className="mt-4 inline-flex items-center justify-center rounded-full border-[2px] border-black bg-transparent text-black px-6 py-2.5 md:px-7 md:py-2 min-h-[40px] font-normal uppercase tracking-tight text-sm md:text-4xl leading-none cursor-pointer transition-colors duration-200 hover:border-[#D3FD50] hover:text-[#D3FD50]"
                        >
                            READ
                        </button>
                    </div>
                </div>
            </section>

            {/* Mobile Sticky Horizontal Index Chips */}
            <nav
                aria-label="Mobile dossier sections"
                className="flex md:hidden overflow-x-auto no-scrollbar gap-2 py-3 px-4 sticky top-14 bg-white/95 backdrop-blur-sm border-b border-black/10 z-30 mt-6"
            >
                <button
                    type="button"
                    onClick={() =>
                        timelineRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="shrink-0 inline-flex items-center gap-2 rounded-full border border-black/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-black active:bg-[#D3FD50]"
                >
                    <span className="text-black/50">1</span>
                    <span>Timeline</span>
                </button>
                <button
                    type="button"
                    onClick={() =>
                        dossier.fullDossierSections
                            ? fullDossierRef.current?.scrollIntoView({ behavior: 'smooth' })
                            : evidenceRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="shrink-0 inline-flex items-center gap-2 rounded-full border border-black/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-black active:bg-[#D3FD50]"
                >
                    <span className="text-black/50">2</span>
                    <span>{dossier.fullDossierSections ? 'Full Dossier' : 'Evidence & Media'}</span>
                </button>
                <button
                    type="button"
                    onClick={
                        dossier.fullDossierSections
                            ? () => evidenceRef.current?.scrollIntoView({ behavior: 'smooth' })
                            : scrollToCaseFiles
                    }
                    className="shrink-0 inline-flex items-center gap-2 rounded-full border border-black/20 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-black active:bg-[#D3FD50]"
                >
                    <span className="text-black/50">3</span>
                    <span>{dossier.fullDossierSections ? 'Evidence & Specs' : 'Case Files'}</span>
                </button>
            </nav>

            {/* Overlapping Subtitle + Numbered Index & Rounded Hero Media */}
            <section className="px-4 md:px-6 mt-6 md:mt-12">
                <div className="relative w-full max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    {/* Left Column (No stacking context so h2 blends cleanly over #FFFFFF & hero image) */}
                    <aside className="md:col-span-4">
                        {/* Overlapping Display Title (Black on white bg, auto-inverted over the image) */}
                        <h2
                            style={{ fontFamily: SANS_FONT }}
                            className="relative z-20 md:w-[155%] text-white mix-blend-difference font-['Inter','Helvetica_Neue',sans-serif] font-normal uppercase tracking-[-0.02em] leading-[0.9] text-[clamp(2.4rem,12vw,8rem)] md:text-[clamp(2.8rem,6.8vw,6.2rem)] pointer-events-none select-none"
                        >
                            {dossier.subLabelLine1}
                            <br />
                            {dossier.subLabelLine2}
                        </h2>

                        <nav
                            aria-label="Dossier sections"
                            className="hidden md:block mt-6 md:mt-8 relative z-10 text-black text-sm font-medium space-y-1.5"
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    timelineRef.current?.scrollIntoView({ behavior: 'smooth' })
                                }
                                className="flex items-center gap-4 hover:bg-[#D3FD50] px-1.5 py-0.5 -mx-1.5 transition-colors cursor-pointer"
                            >
                                <span className="tabular-nums w-4 text-left text-black/45">1</span>
                                <span>Timeline</span>
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    dossier.fullDossierSections
                                        ? fullDossierRef.current?.scrollIntoView({ behavior: 'smooth' })
                                        : evidenceRef.current?.scrollIntoView({ behavior: 'smooth' })
                                }
                                className="flex items-center gap-4 hover:bg-[#D3FD50] px-1.5 py-0.5 -mx-1.5 transition-colors cursor-pointer"
                            >
                                <span className="tabular-nums w-4 text-left text-black/45">2</span>
                                <span>
                                    {dossier.fullDossierSections ? 'Full Dossier' : 'Evidence & Media'}
                                </span>
                            </button>
                            <button
                                type="button"
                                onClick={
                                    dossier.fullDossierSections
                                        ? () => evidenceRef.current?.scrollIntoView({ behavior: 'smooth' })
                                        : scrollToCaseFiles
                                }
                                className="flex items-center gap-4 hover:bg-[#D3FD50] px-1.5 py-0.5 -mx-1.5 transition-colors cursor-pointer"
                            >
                                <span className="tabular-nums w-4 text-left text-black/45">3</span>
                                <span>
                                    {dossier.fullDossierSections ? 'Evidence & Specs' : 'Case Files'}
                                </span>
                            </button>
                        </nav>

                        <div className="mt-8 pt-4 border-t border-black/15 relative z-10 font-mono text-[11px] uppercase tracking-[0.12em] text-black/60 space-y-1">
                            <div className="text-black">{dossier.location}</div>
                            <div>{dossier.coordinates}</div>
                        </div>
                    </aside>

                    {/* Right Rounded Hero Media Frame */}
                    <div
                        ref={heroMediaRef}
                        className="md:col-span-8 relative z-10 w-full rounded-[20px] md:rounded-[48px] overflow-hidden bg-neutral-100 aspect-[4/5] md:aspect-[16/13]"
                    >
                        {dossier.heroVideo ? (
                            <motion.video
                                src={dossier.heroVideo}
                                poster={dossier.heroImage}
                                autoPlay
                                loop
                                muted
                                playsInline
                                style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
                                className="w-full h-full object-cover will-change-transform"
                            />
                        ) : (
                            <motion.img
                                src={dossier.heroImage}
                                alt={dossier.title}
                                style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
                                className="w-full h-full object-cover will-change-transform"
                            />
                        )}
                    </div>
                </div>
            </section>

            {/* Oversized Editorial Story Block */}
            <section ref={narrativeRef} className="px-4 md:px-6 mt-12 md:mt-24">
                <div className="w-full max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-start-5 md:col-span-8">
                        <p className="text-lg md:text-[clamp(1.6rem,3.1vw,2.6rem)] font-normal leading-relaxed md:leading-[1.18] tracking-[-0.02em] text-black indent-0 md:indent-[12%]">
                            {dossier.leadParagraph}
                        </p>
                        <p className="mt-8 md:mt-12 text-base md:text-[clamp(1.3rem,2.4vw,2rem)] font-normal leading-relaxed md:leading-[1.22] tracking-[-0.015em] text-black/90 indent-0 md:indent-[12%]">
                            {dossier.followUpParagraph}
                        </p>
                    </div>
                </div>
            </section>

            {/* White Evidence & Chronological Timeline Sections */}
            <main className="px-4 md:px-6 mt-20 md:mt-28 w-full max-w-[1440px] mx-auto space-y-20">
                {/* Optional Key Specs Row */}
                {dossier.keySpecs && (
                    <section
                        aria-label="Key operation specifications"
                        className={`grid grid-cols-2 ${
                            dossier.keySpecs.length > 4 ? 'md:grid-cols-3' : 'lg:grid-cols-4'
                        } border border-black/15`}
                    >
                        {dossier.keySpecs.map((spec) => (
                            <div
                                key={spec.label}
                                className="p-5 border-b border-r border-black/15 bg-white"
                            >
                                <span className="inline-block bg-[#D3FD50] text-black px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                                    {spec.label}
                                </span>
                                <div className="mt-2.5 font-sans text-lg sm:text-xl font-medium uppercase tracking-tight text-black">
                                    {spec.value}
                                </div>
                            </div>
                        ))}
                    </section>
                )}

                {/* 1. Date-Wise Chronological Timeline */}
                <section ref={timelineRef} aria-label="Chronological dossier timeline" className="border-t border-black/15 pt-10">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black/60">
                            <DecryptText text="[ 01 // CHRONOLOGICAL TIMELINE ]" />
                        </span>
                        <span className="bg-[#D3FD50] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
                            {dossier.timeline.length} LOGGED EVENTS
                        </span>
                    </div>

                    <div className="relative pl-6 sm:pl-8 border-l-2 border-[#D3FD50] space-y-8">
                        {dossier.timeline.map((event) => (
                            <div
                                key={event.id}
                                className="relative grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                            >
                                <span
                                    aria-hidden="true"
                                    className="absolute -left-[30px] sm:-left-[38px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#D3FD50] border border-black ring-4 ring-white"
                                />

                                <div className="md:col-span-4">
                                    <span className="inline-block bg-[#D3FD50] text-black px-2 py-0.5 font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.12em]">
                                        {event.timestamp}
                                    </span>
                                </div>

                                <div className="md:col-span-8 bg-white border border-black/15 p-6">
                                    <h2
                                        style={{ fontFamily: SANS_FONT }}
                                        className="text-xl sm:text-2xl font-medium uppercase tracking-tight text-black"
                                    >
                                        {event.title}
                                    </h2>
                                    <p className="mt-2.5 text-sm sm:text-base text-black/75 leading-relaxed">
                                        {event.description}
                                    </p>

                                    {event.media && (
                                        <button
                                            type="button"
                                            onClick={() => setLightboxItem(event.media)}
                                            className="group mt-5 block w-full max-w-sm border border-black/15 hover:border-[#D3FD50] bg-neutral-50 overflow-hidden text-left transition-colors cursor-pointer"
                                        >
                                            <div className="relative aspect-[16/9] w-full overflow-hidden">
                                                {event.media.type === 'video' ? (
                                                    <video
                                                        src={event.media.src}
                                                        poster={event.media.poster}
                                                        muted
                                                        loop
                                                        playsInline
                                                        autoPlay
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <img
                                                        src={event.media.src}
                                                        alt={event.media.caption}
                                                        className="w-full h-full object-cover"
                                                    />
                                                )}
                                                <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 border border-black/15 flex items-center justify-center text-black group-hover:bg-[#D3FD50] group-hover:border-black transition-colors">
                                                    {event.media.type === 'video' ? (
                                                        <Play className="w-3.5 h-3.5" />
                                                    ) : (
                                                        <ZoomIn className="w-3.5 h-3.5" />
                                                    )}
                                                </span>
                                            </div>
                                            <div className="px-3 py-2 border-t border-black/15 font-mono text-[10px] uppercase tracking-[0.12em] text-black/65">
                                                {event.media.caption}
                                            </div>
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Optional Full Dossier 5-Section Breakdown (#dossier) */}
                {dossier.fullDossierSections && (
                    <section
                        id="dossier"
                        ref={fullDossierRef}
                        aria-label="Full operation dossier"
                        className="border-t border-black/15 pt-10 space-y-12"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black/60">
                                <DecryptText text="[ FULL DOSSIER // COMPLETE RECORD ]" />
                            </span>
                            <span className="bg-[#D3FD50] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-black">
                                {dossier.fullDossierSections.length} SECTIONS
                            </span>
                        </div>

                        <div className="space-y-10">
                            {dossier.fullDossierSections.map((sec) => (
                                <article
                                    key={sec.id}
                                    className="border-t border-black/15 pt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                                >
                                    <div className="md:col-span-4">
                                        <span className="inline-block bg-[#D3FD50] text-black px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
                                            {sec.number}
                                        </span>
                                        <h2
                                            style={{ fontFamily: SANS_FONT }}
                                            className="mt-3 text-xl sm:text-2xl font-medium uppercase tracking-tight text-black leading-snug"
                                        >
                                            {sec.title}
                                        </h2>
                                    </div>

                                    <div className="md:col-span-8 space-y-5">
                                        <p className="text-base sm:text-lg text-black leading-relaxed font-normal">
                                            {sec.intro}
                                        </p>
                                        <div className="divide-y divide-black/15 border-t border-b border-black/15">
                                            {sec.points.map((pt) => (
                                                <div key={pt.label} className="py-4">
                                                    <h3
                                                        style={{ fontFamily: SANS_FONT }}
                                                        className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-black mb-1.5"
                                                    >
                                                        {pt.label}
                                                    </h3>
                                                    <p className="text-sm sm:text-base text-black/75 leading-relaxed">
                                                        {pt.text}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                )}

                {/* 2. Tabbed Evidence & Media Vault */}
                <section ref={evidenceRef} aria-label="Evidence vault" className="border-t border-black/15 pt-10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/15 pb-4 mb-8">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-black/60">
                            <DecryptText text="[ 02 // EVIDENCE & MEDIA VAULT ]" />
                        </span>

                        <div className="flex items-center gap-6">
                            {EVIDENCE_TABS.map((tab) => {
                                const isActive = activeTab === tab.id
                                return (
                                    <button
                                        key={tab.id}
                                        type="button"
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`relative pb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${isActive ? 'text-black' : 'text-black/45 hover:text-black'
                                            }`}
                                    >
                                        {tab.label}
                                        {isActive && (
                                            <motion.span
                                                layoutId="dossierEvidenceTabUnderline"
                                                className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#D3FD50]"
                                            />
                                        )}
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {activeTab === 'videos' && (
                            <motion.div
                                key="videos"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                                className="space-y-6"
                            >
                                {dossier.youtubeEmbed && (
                                    <div className="bg-white border border-black/15 p-3 md:p-5">
                                        <div
                                            className={`rounded-[16px] md:rounded-[24px] overflow-hidden bg-black ${
                                                dossier.youtubeEmbed.isShort
                                                    ? 'w-full max-w-sm mx-auto aspect-[9/16]'
                                                    : 'aspect-video w-full'
                                            }`}
                                        >
                                            <iframe
                                                src={dossier.youtubeEmbed.url}
                                                title={dossier.youtubeEmbed.title || dossier.youtubeEmbed.label}
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                allowFullScreen
                                                loading="lazy"
                                                className="w-full h-full border-0"
                                            />
                                        </div>
                                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                                            <span className="bg-[#D3FD50] text-black px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
                                                {dossier.youtubeEmbed.label}
                                            </span>
                                            {dossier.youtubeEmbed.sourceUrl && (
                                                <a
                                                    href={dossier.youtubeEmbed.sourceUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center rounded-full border border-black px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-black hover:bg-[#D3FD50] transition-colors"
                                                >
                                                    {dossier.youtubeEmbed.sourceLabel || 'Original Report ↗'}
                                                </a>
                                            )}
                                        </div>
                                        {dossier.youtubeEmbed.caption && (
                                            <p className="mt-3 text-sm text-black/75 leading-relaxed">
                                                {dossier.youtubeEmbed.caption}
                                            </p>
                                        )}
                                    </div>
                                )}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {dossier.videos.map((vid) => (
                                    <div
                                        key={vid.id}
                                        onClick={() =>
                                            setLightboxItem({
                                                type: 'video',
                                                src: vid.src,
                                                poster: vid.poster,
                                                caption: `${vid.title} — ${vid.caption}`,
                                            })
                                        }
                                        className="group bg-white border border-black/15 hover:border-[#D3FD50] overflow-hidden transition-colors cursor-pointer"
                                    >
                                        <div className="relative aspect-video w-full overflow-hidden bg-black">
                                            <video
                                                src={vid.src}
                                                poster={vid.poster}
                                                muted
                                                loop
                                                playsInline
                                                autoPlay
                                                className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                                            />
                                            <span className="absolute top-3 right-3 bg-[#D3FD50] border border-black/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-black">
                                                {vid.duration}
                                            </span>
                                        </div>
                                        <div className="p-5">
                                            <h3
                                                style={{ fontFamily: SANS_FONT }}
                                                className="text-lg font-medium uppercase tracking-tight text-black"
                                            >
                                                {vid.title}
                                            </h3>
                                            <p className="mt-1.5 text-sm text-black/65">{vid.caption}</p>
                                        </div>
                                    </div>
                                ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'photos' && (
                            <motion.div
                                key="photos"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                                className="grid grid-cols-1 md:grid-cols-3 gap-6"
                            >
                                {dossier.photos.map((photo) => (
                                    <button
                                        key={photo.id}
                                        type="button"
                                        onClick={() =>
                                            setLightboxItem({
                                                type: 'photo',
                                                src: photo.src,
                                                caption: photo.caption,
                                            })
                                        }
                                        className="group bg-white border border-black/15 hover:border-[#D3FD50] overflow-hidden text-left transition-colors cursor-pointer"
                                    >
                                        <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                                            <img
                                                src={photo.src}
                                                alt={photo.caption}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-4 border-t border-black/15 font-mono text-[10px] uppercase tracking-[0.12em] text-black/65">
                                            {photo.caption}
                                        </div>
                                    </button>
                                ))}
                            </motion.div>
                        )}

                        {activeTab === 'files' && (
                            <motion.div
                                key="files"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                                className="space-y-4"
                            >
                                {dossier.caseFiles.map((file) => {
                                    const isDrawerOpen = openDrawerId === file.id
                                    return (
                                        <div
                                            key={file.id}
                                            className="bg-white border border-black/15 overflow-hidden"
                                        >
                                            <div className="p-6">
                                                <div className="flex items-center justify-between gap-4 border-b border-black/15 pb-4 mb-5">
                                                    <span className="bg-[#D3FD50] px-2 py-0.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-black">
                                                        {file.code}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setOpenDrawerId(isDrawerOpen ? null : file.id)
                                                        }
                                                        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-black hover:bg-[#D3FD50] px-2 py-0.5 transition-colors cursor-pointer"
                                                    >
                                                        <span>{isDrawerOpen ? 'HIDE BRIEF' : 'EXPAND BRIEF'}</span>
                                                        <ChevronDown
                                                            className={`w-3.5 h-3.5 transition-transform duration-200 ${isDrawerOpen ? 'rotate-180' : ''
                                                                }`}
                                                        />
                                                    </button>
                                                </div>

                                                <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                                    <div>
                                                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                                                            RECORD NAME
                                                        </dt>
                                                        <dd className="mt-1 text-black font-medium">
                                                            {file.operationName}
                                                        </dd>
                                                    </div>
                                                    <div>
                                                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                                                            UNITS / AUTHORITY
                                                        </dt>
                                                        <dd className="mt-1 text-black">
                                                            {file.participatingUnits}
                                                        </dd>
                                                    </div>
                                                    <div>
                                                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                                                            KEY FIGURES
                                                        </dt>
                                                        <dd className="mt-1 text-black">{file.keyFigures}</dd>
                                                    </div>
                                                    <div>
                                                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                                                            OUTCOME
                                                        </dt>
                                                        <dd className="mt-1 text-black">{file.outcome}</dd>
                                                    </div>
                                                    <div className="md:col-span-2">
                                                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-black/50">
                                                            SOURCES
                                                        </dt>
                                                        <dd className="mt-1 text-black/70">{file.sources}</dd>
                                                    </div>
                                                </dl>
                                            </div>

                                            <AnimatePresence initial={false}>
                                                {isDrawerOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.25 }}
                                                        className="overflow-hidden border-t border-black/15 bg-neutral-50"
                                                    >
                                                        <div className="p-6 font-mono text-xs text-black/80 leading-relaxed">
                                                            <span className="bg-[#D3FD50] text-black font-semibold px-1.5 py-0.5 mr-2">NOTE //</span>
                                                            {file.drawerNote}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )
                                })}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </section>
            </main>

            <K72Footer onNavigate={onNavigate || (() => onBack?.())} />

            {/* Full-Screen Lightbox Modal */}
            <AnimatePresence>
                {lightboxItem && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxItem(null)}
                        className="fixed inset-0 z-[180] bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
                    >
                        <button
                            type="button"
                            onClick={() => setLightboxItem(null)}
                            aria-label="Close lightbox"
                            className="fixed top-6 right-6 w-11 h-11 border border-white/20 bg-black flex items-center justify-center text-white hover:border-[#D3FD50] hover:text-[#D3FD50] transition-colors cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-4xl border border-white/15 bg-black overflow-hidden"
                        >
                            <div className="aspect-video w-full bg-black">
                                {lightboxItem.type === 'video' ? (
                                    <video
                                        src={lightboxItem.src}
                                        poster={lightboxItem.poster}
                                        controls
                                        autoPlay
                                        loop
                                        playsInline
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <img
                                        src={lightboxItem.src}
                                        alt={lightboxItem.caption}
                                        className="w-full h-full object-contain"
                                    />
                                )}
                            </div>
                            <div className="px-5 py-3.5 border-t border-white/15 font-mono text-xs uppercase tracking-[0.12em] text-white">
                                {lightboxItem.caption}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
