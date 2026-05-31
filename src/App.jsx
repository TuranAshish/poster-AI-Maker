import React, { useState, useRef, useCallback } from 'react'
import {
  Download, Sparkles, RotateCcw, Zap, Phone, Mail, Globe,
  Calendar, Clock, MapPin, Tag, Image as ImageIcon, QrCode,
  User, ChevronDown, ChevronUp, Eye, EyeOff, Copy, Check,
  Wand2, BookOpen, Layers, Palette, Maximize2
} from 'lucide-react'

// ─── CONSTANTS ───────────────────────────────────────────────────────────────

const SAMPLE_DATA = {
  title: '15-Day AI & Web Dev Bootcamp',
  subtitle: 'Learn AI, Coding, Web Development & Computer Skills from Scratch',
  price: '₹5,000',
  phone: '+91 8168290554',
  email: 'contact.ashish.turan@gmail.com',
  website: 'turancodes.vercel.app',
  cta: 'Book Your Seat Now',
  startDate: '8 June 2026',
  timing: '7:00 PM – 9:00 PM IST',
  location: 'Online + Offline (Yamuna Nagar)',
  instructor: 'Ashish Turan',
  seats: '30 Seats Only',
  tag: 'Limited Seats',
}

const EMPTY_DATA = {
  title: '', subtitle: '', price: '', phone: '', email: '',
  website: '', cta: '', startDate: '', timing: '', location: '',
  instructor: '', seats: '', tag: '',
}

const TEMPLATES = [
  {
    id: 'modern',
    name: 'Modern Education',
    emoji: '🎓',
    bg: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e40af 100%)',
    accent: '#60a5fa',
    accentSecondary: '#a78bfa',
    text: '#ffffff',
    subtext: 'rgba(255,255,255,0.75)',
    cardBg: 'rgba(255,255,255,0.08)',
    cardBorder: 'rgba(255,255,255,0.15)',
    font: "'Syne', sans-serif",
    bodyFont: "'DM Sans', sans-serif",
    tagBg: 'rgba(96,165,250,0.2)',
    tagColor: '#93c5fd',
    ctaBg: 'linear-gradient(135deg, #3b82f6, #6366f1)',
    previewBg: '#1e1b4b',
  },
  {
    id: 'hacker',
    name: 'Dark Hacker',
    emoji: '💻',
    bg: 'linear-gradient(135deg, #000000 0%, #0a0a0a 60%, #001a00 100%)',
    accent: '#00ff41',
    accentSecondary: '#00cc33',
    text: '#00ff41',
    subtext: 'rgba(0,255,65,0.7)',
    cardBg: 'rgba(0,255,65,0.05)',
    cardBorder: 'rgba(0,255,65,0.2)',
    font: "'Space Mono', monospace",
    bodyFont: "'Space Mono', monospace",
    tagBg: 'rgba(0,255,65,0.1)',
    tagColor: '#00ff41',
    ctaBg: 'linear-gradient(135deg, #00aa2b, #00ff41)',
    previewBg: '#000000',
  },
  {
    id: 'kids',
    name: 'Kids Summer Camp',
    emoji: '🌈',
    bg: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 30%, #fed7aa 70%, #fecaca 100%)',
    accent: '#f97316',
    accentSecondary: '#ec4899',
    text: '#1c1917',
    subtext: '#57534e',
    cardBg: 'rgba(255,255,255,0.7)',
    cardBorder: 'rgba(249,115,22,0.3)',
    font: "'Syne', sans-serif",
    bodyFont: "'DM Sans', sans-serif",
    tagBg: 'rgba(249,115,22,0.15)',
    tagColor: '#ea580c',
    ctaBg: 'linear-gradient(135deg, #f97316, #ec4899)',
    previewBg: '#fef3c7',
  },
  {
    id: 'premium',
    name: 'Premium Coaching',
    emoji: '👑',
    bg: 'linear-gradient(135deg, #1a0a00 0%, #2d1500 50%, #1a0a00 100%)',
    accent: '#f59e0b',
    accentSecondary: '#fbbf24',
    text: '#fef3c7',
    subtext: 'rgba(254,243,199,0.7)',
    cardBg: 'rgba(245,158,11,0.08)',
    cardBorder: 'rgba(245,158,11,0.25)',
    font: "'Playfair Display', serif",
    bodyFont: "'DM Sans', sans-serif",
    tagBg: 'rgba(245,158,11,0.15)',
    tagColor: '#fbbf24',
    ctaBg: 'linear-gradient(135deg, #b45309, #f59e0b)',
    previewBg: '#1a0a00',
  },
  {
    id: 'minimal',
    name: 'Minimal Clean',
    emoji: '⬜',
    bg: '#ffffff',
    accent: '#111827',
    accentSecondary: '#374151',
    text: '#111827',
    subtext: '#6b7280',
    cardBg: '#f9fafb',
    cardBorder: '#e5e7eb',
    font: "'Syne', sans-serif",
    bodyFont: "'DM Sans', sans-serif",
    tagBg: '#f3f4f6',
    tagColor: '#374151',
    ctaBg: 'linear-gradient(135deg, #111827, #374151)',
    previewBg: '#ffffff',
  },
  {
    id: 'techboot',
    name: 'AI / Tech Bootcamp',
    emoji: '🤖',
    bg: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    accent: '#f72585',
    accentSecondary: '#7209b7',
    text: '#ffffff',
    subtext: 'rgba(255,255,255,0.7)',
    cardBg: 'rgba(247,37,133,0.08)',
    cardBorder: 'rgba(247,37,133,0.25)',
    font: "'Orbitron', sans-serif",
    bodyFont: "'DM Sans', sans-serif",
    tagBg: 'rgba(247,37,133,0.15)',
    tagColor: '#f72585',
    ctaBg: 'linear-gradient(135deg, #7209b7, #f72585)',
    previewBg: '#0f0c29',
  },
]

const ACCENT_COLORS = [
  '#7c3aed', '#2563eb', '#059669', '#dc2626', '#d97706', '#db2777', '#0891b2',
]

const POSTER_SIZES = [
  { id: 'square', label: 'Square', w: 600, h: 600 },
  { id: 'instagram', label: 'Instagram Post', w: 600, h: 750 },
  { id: 'story', label: 'Story / Portrait', w: 500, h: 890 },
  { id: 'a4', label: 'A4 Landscape', w: 780, h: 600 },
]

const AI_TITLES = [
  '🚀 Master AI & Web Dev in 15 Days',
  '💡 From Zero to Full-Stack in 2 Weeks',
  '🎯 The Ultimate Coding Bootcamp',
  '⚡ Accelerate Your Tech Career Now',
  '🧠 Build Real Projects, Get Real Results',
]
const AI_TAGLINES = [
  'Join thousands of students already coding their future.',
  'Hands-on. Project-based. Career-ready.',
  'No prior experience needed. Just bring your ambition.',
  'Learn in days what takes others months.',
  'Your transformation starts on Day 1.',
]
const AI_CTAS = [
  'Book Your Seat Now →', 'Enroll Today – Limited Spots!', 'Start Your Journey',
  'Claim Your Spot', 'Join the Batch', 'Register Before It Fills Up!',
]
const AI_DESCRIPTIONS = [
  'A comprehensive, hands-on program covering AI fundamentals, web development, and real-world projects — designed for absolute beginners.',
  'Intensive training with live sessions, project mentorship, and career guidance from industry professionals.',
  'Daily live classes, doubt-clearing sessions, and a community of ambitious learners to keep you accountable.',
  'Go from beginner to job-ready with practical skills, a portfolio, and industry knowledge.',
]

// ─── POSTER PREVIEW ───────────────────────────────────────────────────────────

function PosterCanvas({ data, template, size, showPhoto, showQR, tutorPhoto, logo, qrCode }) {
  const t = template
  const s = POSTER_SIZES.find(p => p.id === size) || POSTER_SIZES[0]
  const isSmall = s.w <= 500
  const isTall = s.h > s.w

  const infoItems = [
    data.startDate && { icon: '📅', label: 'Start Date', val: data.startDate },
    data.timing && { icon: '⏰', label: 'Timing', val: data.timing },
    data.location && { icon: '📍', label: 'Mode', val: data.location },
    data.seats && { icon: '🎟️', label: 'Seats', val: data.seats },
  ].filter(Boolean)

  const contactItems = [
    data.phone && { icon: '📞', val: data.phone },
    data.email && { icon: '✉️', val: data.email },
    data.website && { icon: '🌐', val: data.website },
  ].filter(Boolean)

  const isLight = t.id === 'minimal' || t.id === 'kids'

  return (
    <div
      id="poster-canvas"
      style={{
        width: s.w,
        height: s.h,
        background: t.bg,
        fontFamily: t.bodyFont,
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
        borderRadius: 0,
      }}
    >
      {/* Decorative elements */}
      <div style={{
        position: 'absolute', top: -60, right: -60,
        width: 220, height: 220,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${t.accent}22, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: -80, left: -80,
        width: 280, height: 280,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${t.accentSecondary}18, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Hacker grid overlay */}
      {t.id === 'hacker' && (
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: `linear-gradient(rgba(0,255,65,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,65,0.03) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />
      )}

      {/* Tech bootcamp animated lines */}
      {t.id === 'techboot' && (
        <>
          <div style={{
            position: 'absolute', top: 0, left: '30%', width: 1, height: '100%',
            background: `linear-gradient(to bottom, transparent, ${t.accent}30, transparent)`,
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', top: 0, left: '70%', width: 1, height: '100%',
            background: `linear-gradient(to bottom, transparent, ${t.accentSecondary}30, transparent)`,
            pointerEvents: 'none',
          }} />
        </>
      )}

      <div style={{ padding: isSmall ? '24px 20px' : '32px 28px', height: '100%', display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* Top bar: Logo + Tag */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {logo && (
              <img src={logo} alt="logo" style={{
                width: 38, height: 38, borderRadius: 8, objectFit: 'cover',
                border: `1.5px solid ${t.cardBorder}`,
              }} />
            )}
            <div>
              <div style={{ fontFamily: t.font, fontSize: 13, fontWeight: 700, color: t.accent, letterSpacing: '0.08em' }}>
                ClassPoster AI
              </div>
              {data.instructor && (
                <div style={{ fontSize: 11, color: t.subtext }}>by {data.instructor}</div>
              )}
            </div>
          </div>
          {data.tag && (
            <div style={{
              background: t.tagBg, color: t.tagColor,
              border: `1px solid ${t.cardBorder}`,
              padding: '4px 12px', borderRadius: 999,
              fontSize: 11, fontWeight: 700, letterSpacing: '0.06em',
            }}>
              🔥 {data.tag}
            </div>
          )}
        </div>

        {/* Photo + Title Section */}
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          {showPhoto && tutorPhoto && (
            <img src={tutorPhoto} alt="tutor" style={{
              width: isTall ? 80 : 70,
              height: isTall ? 80 : 70,
              borderRadius: t.id === 'minimal' ? '50%' : 12,
              objectFit: 'cover',
              border: `2px solid ${t.accent}`,
              flexShrink: 0,
            }} />
          )}
          <div style={{ flex: 1 }}>
            <h1 style={{
              fontFamily: t.font,
              fontSize: isSmall ? 18 : 22,
              fontWeight: 900,
              color: t.text,
              lineHeight: 1.2,
              margin: 0,
              letterSpacing: t.id === 'techboot' ? '0.05em' : '0',
            }}>
              {data.title || 'Your Class Title'}
            </h1>
            {data.price && (
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                marginTop: 8, padding: '5px 14px', borderRadius: 999,
                background: `${t.accent}22`, border: `1.5px solid ${t.accent}55`,
              }}>
                <span style={{ fontFamily: t.font, fontSize: 20, fontWeight: 900, color: t.accent }}>
                  {data.price}
                </span>
                <span style={{ fontSize: 11, color: t.subtext }}>only</span>
              </div>
            )}
          </div>
        </div>

        {/* Subtitle */}
        {data.subtitle && (
          <p style={{
            margin: 0, fontSize: 13, color: t.subtext, lineHeight: 1.5,
            background: t.cardBg,
            border: `1px solid ${t.cardBorder}`,
            borderRadius: 10, padding: '10px 14px',
          }}>
            {data.subtitle}
          </p>
        )}

        {/* Info grid */}
        {infoItems.length > 0 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: infoItems.length >= 3 ? 'repeat(2, 1fr)' : `repeat(${infoItems.length}, 1fr)`,
            gap: 8,
          }}>
            {infoItems.map((item, i) => (
              <div key={i} style={{
                background: t.cardBg,
                border: `1px solid ${t.cardBorder}`,
                borderRadius: 10, padding: '10px 12px',
              }}>
                <div style={{ fontSize: 10, color: t.subtext, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 3 }}>
                  {item.icon} {item.label}
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: t.text }}>{item.val}</div>
              </div>
            ))}
          </div>
        )}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Contact */}
        {contactItems.length > 0 && (
          <div style={{
            background: t.cardBg,
            border: `1px solid ${t.cardBorder}`,
            borderRadius: 12, padding: '12px 14px',
            display: 'flex', flexDirection: 'column', gap: 6,
          }}>
            {contactItems.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: t.subtext }}>
                <span>{c.icon}</span>
                <span style={{ color: t.text, fontWeight: 500 }}>{c.val}</span>
              </div>
            ))}
          </div>
        )}

        {/* CTA + QR row */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <div style={{
            flex: 1,
            background: t.ctaBg,
            borderRadius: 12, padding: '14px 20px',
            textAlign: 'center',
            fontFamily: t.font, fontSize: isSmall ? 13 : 15,
            fontWeight: 800, color: '#ffffff',
            letterSpacing: '0.04em',
            boxShadow: `0 4px 20px ${t.accent}40`,
          }}>
            {data.cta || 'Join Now'}
          </div>
          {showQR && qrCode && (
            <img src={qrCode} alt="QR" style={{
              width: 56, height: 56, borderRadius: 8, objectFit: 'cover',
              border: `2px solid ${t.cardBorder}`,
              flexShrink: 0,
            }} />
          )}
        </div>

        {/* Footer */}
        <div style={{
          fontSize: 10, color: t.subtext, textAlign: 'center',
          paddingTop: 4, opacity: 0.5, letterSpacing: '0.05em',
        }}>
          Made with ClassPoster AI • classposter.ai
        </div>
      </div>
    </div>
  )
}

// ─── AI HELPER ────────────────────────────────────────────────────────────────

function AIHelper({ onApply }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(null)

  const apply = (field, val) => {
    onApply(field, val)
    setCopied(`${field}-${val}`)
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        style={{ width: '100%' }}
        className="flex items-center justify-between px-5 py-4 text-left"
      >
        <div className="flex items-center gap-3">
          <div style={{ background: 'linear-gradient(135deg, #7c3aed, #ec4899)', padding: 7, borderRadius: 10 }}>
            <Wand2 size={15} color="white" />
          </div>
          <div>
            <div className="font-bold text-sm" style={{ fontFamily: 'var(--font-display)', color: '#e8e8f0' }}>AI Content Helper</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>Smart suggestions for your poster</div>
          </div>
        </div>
        <div style={{ color: 'rgba(255,255,255,0.4)' }}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {open && (
        <div style={{ padding: '0 20px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { label: '✨ Title Suggestions', field: 'title', items: AI_TITLES },
            { label: '💬 Taglines', field: 'subtitle', items: AI_DESCRIPTIONS },
            { label: '🎯 Call-to-Action', field: 'cta', items: AI_CTAS },
          ].map(section => (
            <div key={section.field}>
              <div className="label" style={{ marginBottom: 8 }}>{section.label}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {section.items.map((item, i) => {
                  const key = `${section.field}-${item}`
                  const isCopied = copied === key
                  return (
                    <button
                      key={i}
                      onClick={() => apply(section.field, item)}
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 8, padding: '8px 12px',
                        color: isCopied ? '#a78bfa' : 'rgba(255,255,255,0.7)',
                        fontSize: 12, textAlign: 'left', cursor: 'pointer',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        gap: 8, transition: 'all 0.15s',
                      }}
                    >
                      <span>{item}</span>
                      {isCopied
                        ? <Check size={13} color="#a78bfa" />
                        : <Copy size={13} color="rgba(255,255,255,0.3)" />}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── FORM SECTION ─────────────────────────────────────────────────────────────

function FormSection({ title, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="section-title">{title}</div>
      {children}
    </div>
  )
}

function FieldRow({ label, children }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  )
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [data, setData] = useState(SAMPLE_DATA)
  const [templateId, setTemplateId] = useState('modern')
  const [accentColor, setAccentColor] = useState(ACCENT_COLORS[0])
  const [sizeId, setSizeId] = useState('instagram')
  const [showPhoto, setShowPhoto] = useState(true)
  const [showQR, setShowQR] = useState(true)
  const [tutorPhoto, setTutorPhoto] = useState(null)
  const [logo, setLogo] = useState(null)
  const [qrCode, setQrCode] = useState(null)
  const [downloading, setDownloading] = useState(false)
  const [activeTab, setActiveTab] = useState('form') // mobile tabs

  const posterRef = useRef(null)

  const template = TEMPLATES.find(t => t.id === templateId) || TEMPLATES[0]

  const set = (key, val) => setData(prev => ({ ...prev, [key]: val }))

  const loadSample = () => setData(SAMPLE_DATA)
  const resetAll = () => {
    setData(EMPTY_DATA)
    setTutorPhoto(null)
    setLogo(null)
    setQrCode(null)
  }

  const handleImage = (setter) => (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setter(ev.target.result)
    reader.readAsDataURL(file)
  }

  const downloadPoster = async () => {
    setDownloading(true)
    try {
      const { default: html2canvas } = await import('html2canvas')
      const el = document.getElementById('poster-canvas')
      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
      })
      const link = document.createElement('a')
      link.download = `classposter-${templateId}-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (err) {
      console.error(err)
      alert('Download failed. Please try again.')
    }
    setDownloading(false)
  }

  const size = POSTER_SIZES.find(s => s.id === sizeId) || POSTER_SIZES[0]
  const scale = Math.min(1, 520 / Math.max(size.w, size.h))

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f' }}>

      {/* ── Header ── */}
      <header style={{
        padding: '18px 24px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(10,10,15,0.9)',
        backdropFilter: 'blur(20px)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
            padding: 9, borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Layers size={18} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 800, color: '#e8e8f0' }}>
              Class<span className="shimmer-text">Poster</span> AI
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: -2 }}>
              Design stunning class posters instantly
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-ghost" onClick={loadSample}>
            <Zap size={14} /> Sample
          </button>
          <button className="btn-ghost" onClick={resetAll}>
            <RotateCcw size={14} /> Reset
          </button>
          <button className="btn-primary" onClick={downloadPoster} disabled={downloading}>
            <Download size={15} /> {downloading ? 'Exporting…' : 'Download'}
          </button>
        </div>
      </header>

      {/* ── Mobile tabs ── */}
      <div style={{
        display: 'flex', gap: 0,
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '0 16px',
      }} className="lg:hidden">
        {['form', 'preview'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1, padding: '12px 0',
              fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700,
              color: activeTab === tab ? '#a78bfa' : 'rgba(255,255,255,0.4)',
              background: 'none', border: 'none', cursor: 'pointer',
              borderBottom: activeTab === tab ? '2px solid #7c3aed' : '2px solid transparent',
              textTransform: 'capitalize', letterSpacing: '0.05em',
            }}
          >
            {tab === 'form' ? '✏️ Edit' : '👁️ Preview'}
          </button>
        ))}
      </div>

      {/* ── Main Layout ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0,420px) 1fr',
        minHeight: 'calc(100vh - 72px)',
        maxWidth: 1400, margin: '0 auto',
      }}>

        {/* ── LEFT PANEL (Form) ── */}
        <div
          className={activeTab === 'preview' ? 'hidden lg:block' : ''}
          style={{
            borderRight: '1px solid rgba(255,255,255,0.06)',
            overflowY: 'auto',
            padding: '24px 20px',
            display: 'flex', flexDirection: 'column', gap: 24,
          }}
        >

          {/* Templates */}
          <FormSection title="Choose Template">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {TEMPLATES.map(t => (
                <button
                  key={t.id}
                  onClick={() => setTemplateId(t.id)}
                  className={`template-card ${templateId === t.id ? 'active' : ''}`}
                  style={{ background: t.previewBg, border: templateId === t.id ? '2px solid #7c3aed' : '2px solid rgba(255,255,255,0.08)' }}
                >
                  <div style={{ fontSize: 22 }}>{t.emoji}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 10, fontWeight: 700, color: t.text || '#e8e8f0', marginTop: 4, lineHeight: 1.2 }}>
                    {t.name}
                  </div>
                </button>
              ))}
            </div>
          </FormSection>

          {/* Poster Size */}
          <FormSection title="Poster Size">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
              {POSTER_SIZES.map(s => (
                <button
                  key={s.id}
                  onClick={() => setSizeId(s.id)}
                  style={{
                    padding: '9px 12px', borderRadius: 10, cursor: 'pointer',
                    background: sizeId === s.id ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.04)',
                    border: sizeId === s.id ? '1.5px solid #7c3aed' : '1px solid rgba(255,255,255,0.08)',
                    color: sizeId === s.id ? '#a78bfa' : 'rgba(255,255,255,0.5)',
                    fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-display)',
                    display: 'flex', alignItems: 'center', gap: 6,
                    transition: 'all 0.15s',
                  }}
                >
                  <Maximize2 size={12} />
                  <div style={{ textAlign: 'left' }}>
                    <div>{s.label}</div>
                    <div style={{ fontSize: 10, opacity: 0.6, fontFamily: 'var(--font-body)' }}>{s.w}×{s.h}px</div>
                  </div>
                </button>
              ))}
            </div>
          </FormSection>

          {/* Class Info */}
          <FormSection title="Class Information">
            <FieldRow label="Class Title *">
              <input className="field" value={data.title} onChange={e => set('title', e.target.value)} placeholder="e.g. 15-Day AI & Web Dev Bootcamp" />
            </FieldRow>
            <FieldRow label="Subtitle / Description">
              <textarea className="field" rows={2} value={data.subtitle} onChange={e => set('subtitle', e.target.value)} placeholder="Short description of what students will learn..." style={{ resize: 'vertical' }} />
            </FieldRow>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <FieldRow label="Fee / Price">
                <input className="field" value={data.price} onChange={e => set('price', e.target.value)} placeholder="₹5,000" />
              </FieldRow>
              <FieldRow label="Tag / Badge">
                <input className="field" value={data.tag} onChange={e => set('tag', e.target.value)} placeholder="Limited Seats" />
              </FieldRow>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <FieldRow label="Start Date">
                <input className="field" value={data.startDate} onChange={e => set('startDate', e.target.value)} placeholder="8 June 2026" />
              </FieldRow>
              <FieldRow label="Timing">
                <input className="field" value={data.timing} onChange={e => set('timing', e.target.value)} placeholder="7 PM – 9 PM IST" />
              </FieldRow>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <FieldRow label="Location / Mode">
                <input className="field" value={data.location} onChange={e => set('location', e.target.value)} placeholder="Online + Offline" />
              </FieldRow>
              <FieldRow label="Available Seats">
                <input className="field" value={data.seats} onChange={e => set('seats', e.target.value)} placeholder="30 Seats Only" />
              </FieldRow>
            </div>
          </FormSection>

          {/* Instructor */}
          <FormSection title="Instructor & Contact">
            <FieldRow label="Instructor Name">
              <input className="field" value={data.instructor} onChange={e => set('instructor', e.target.value)} placeholder="Your Name" />
            </FieldRow>
            <FieldRow label="Phone Number">
              <input className="field" value={data.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 8168290554" />
            </FieldRow>
            <FieldRow label="Email">
              <input className="field" value={data.email} onChange={e => set('email', e.target.value)} placeholder="contact@example.com" />
            </FieldRow>
            <FieldRow label="Website">
              <input className="field" value={data.website} onChange={e => set('website', e.target.value)} placeholder="yourwebsite.com" />
            </FieldRow>
            <FieldRow label="Call to Action">
              <input className="field" value={data.cta} onChange={e => set('cta', e.target.value)} placeholder="Book Your Seat Now" />
            </FieldRow>
          </FormSection>

          {/* Images */}
          <FormSection title="Upload Images">
            {[
              { label: 'Tutor / Instructor Photo', setter: setTutorPhoto, val: tutorPhoto, icon: <User size={14} />, toggle: showPhoto, setToggle: setShowPhoto },
              { label: 'School / Coaching Logo', setter: setLogo, val: logo, icon: <BookOpen size={14} />, toggle: null },
              { label: 'QR Code (Payment / Registration)', setter: setQrCode, val: qrCode, icon: <QrCode size={14} />, toggle: showQR, setToggle: setShowQR },
            ].map(({ label, setter, val, icon, toggle, setToggle }) => (
              <div key={label} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 12, padding: '14px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.5)' }}>
                    {icon} {label}
                  </div>
                  {setToggle && (
                    <button
                      className={`toggle ${toggle ? 'on' : ''}`}
                      onClick={() => setToggle(!toggle)}
                      title={toggle ? 'Hide' : 'Show'}
                    />
                  )}
                </div>
                <label style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  cursor: 'pointer', padding: '10px 14px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1.5px dashed rgba(255,255,255,0.15)',
                  borderRadius: 10, transition: 'all 0.2s',
                }}>
                  {val
                    ? <img src={val} alt="" style={{ width: 32, height: 32, borderRadius: 6, objectFit: 'cover' }} />
                    : <ImageIcon size={18} color="rgba(255,255,255,0.3)" />}
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
                    {val ? 'Click to change' : 'Click to upload'}
                  </span>
                  <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImage(setter)} />
                </label>
              </div>
            ))}
          </FormSection>

          {/* AI Helper */}
          <AIHelper onApply={(field, val) => set(field, val)} />

        </div>

        {/* ── RIGHT PANEL (Preview) ── */}
        <div
          className={activeTab === 'form' ? 'hidden lg:flex' : 'flex'}
          style={{
            flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
            padding: '32px 24px', gap: 24,
            background: 'radial-gradient(ellipse at center, #14141f 0%, #0a0a0f 100%)',
            overflowY: 'auto',
          }}
        >
          {/* Preview header */}
          <div style={{ width: '100%', maxWidth: 600, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 800, color: '#e8e8f0' }}>
                Live Preview
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>
                {template.name} • {size.label} • {size.w}×{size.h}px
              </div>
            </div>
            <button className="btn-primary" onClick={downloadPoster} disabled={downloading} style={{ padding: '10px 18px', fontSize: 13 }}>
              <Download size={14} /> {downloading ? 'Exporting…' : 'Download PNG'}
            </button>
          </div>

          {/* Poster wrapper */}
          <div style={{
            background: '#111118',
            borderRadius: 20,
            padding: 24,
            boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden',
          }}>
            <div style={{
              transform: `scale(${scale})`,
              transformOrigin: 'top center',
              width: size.w,
              height: size.h,
              boxShadow: '0 8px 40px rgba(0,0,0,0.8)',
            }}>
              <PosterCanvas
                data={data}
                template={template}
                size={sizeId}
                showPhoto={showPhoto}
                showQR={showQR}
                tutorPhoto={tutorPhoto}
                logo={logo}
                qrCode={qrCode}
              />
            </div>
          </div>

          {/* Quick actions below preview */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {TEMPLATES.map(t => (
              <button
                key={t.id}
                onClick={() => setTemplateId(t.id)}
                style={{
                  padding: '6px 14px', borderRadius: 999, cursor: 'pointer',
                  background: templateId === t.id ? 'rgba(124,58,237,0.3)' : 'rgba(255,255,255,0.05)',
                  border: templateId === t.id ? '1px solid #7c3aed' : '1px solid rgba(255,255,255,0.08)',
                  color: templateId === t.id ? '#a78bfa' : 'rgba(255,255,255,0.4)',
                  fontSize: 12, fontWeight: 600, transition: 'all 0.15s',
                }}
              >
                {t.emoji} {t.name}
              </button>
            ))}
          </div>

          {/* Tips card */}
          <div style={{
            maxWidth: 600, width: '100%',
            background: 'rgba(124,58,237,0.08)',
            border: '1px solid rgba(124,58,237,0.2)',
            borderRadius: 14, padding: '16px 20px',
            display: 'flex', gap: 12, alignItems: 'flex-start',
          }}>
            <Sparkles size={16} color="#a78bfa" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, color: '#c4b5fd', marginBottom: 4 }}>
                Pro Tips
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                Upload a tutor photo and QR code for better engagement. Use the AI Helper to get optimized titles and CTAs. Download as PNG for WhatsApp, Instagram, and print use.
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Download FAB (mobile) ── */}
      <button
        onClick={downloadPoster}
        disabled={downloading}
        className="lg:hidden"
        style={{
          position: 'fixed', bottom: 24, right: 20,
          background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
          color: 'white', borderRadius: 999, border: 'none', cursor: 'pointer',
          padding: '14px 22px', display: 'flex', alignItems: 'center', gap: 8,
          fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14,
          boxShadow: '0 8px 30px rgba(124,58,237,0.5)',
          zIndex: 50,
        }}
      >
        <Download size={16} /> {downloading ? 'Exporting…' : 'Download'}
      </button>

    </div>
  )
}
