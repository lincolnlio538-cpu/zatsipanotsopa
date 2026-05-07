import { Download, Flame, Music2, Play, Search } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import type { CSSProperties } from 'react'

export const Route = createFileRoute('/')({
  component: LookSharpMusic,
})

const songs = [
  { name: 'Zikomo Malawi', artist: 'Asha Beats', link: '#', downloads: 1200 },
  { name: 'Blantyre Nights', artist: 'Kelvin Tempo', link: '#', downloads: 1100 },
  { name: 'Mawa Langa', artist: 'Tadala Keys', link: '#', downloads: 1050 },
  { name: 'Lake Breeze', artist: 'Nia Sound', link: '#', downloads: 980 },
  { name: 'Moyo Wanga', artist: 'Chimwemwe Vox', link: '#', downloads: 870 },
  { name: 'City Rhythm', artist: 'Dali Wav', link: '#', downloads: 800 },
  { name: 'Lilongwe Rise', artist: 'Mina Flow', link: '#', downloads: 750 },
  { name: 'Sunday Radio', artist: 'Juma K', link: '#', downloads: 700 },
  { name: 'Golden Drum', artist: 'Ruthie Soul', link: '#', downloads: 650 },
  { name: 'Look Sharp Anthem', artist: 'Sharp Crew', link: '#', downloads: 600 },
]

function LookSharpMusic() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--page-bg)] text-[var(--text-main)]">
      <section className="hero-shell">
        <div className="sound-grid" aria-hidden="true">
          {Array.from({ length: 36 }).map((_, index) => (
            <span
              key={index}
              style={{ '--bar': `${(index % 9) + 3}` } as CSSProperties}
            />
          ))}
        </div>

        <header className="site-header">
          <a className="brand-lockup" href="/" aria-label="Look Sharp Music home">
            <span className="brand-mark">
              <Music2 size={22} aria-hidden="true" />
            </span>
            <span>Look Sharp Music</span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="#chart">Chart</a>
            <a href="#downloads">Downloads</a>
          </nav>
        </header>

        <div className="hero-content">
          <p className="eyebrow">Nyimbo zatsopano ku Malawi</p>
          <h1>LOOK SHARP MUSIC</h1>
          <p className="hero-copy">
            Fresh Malawian tracks, chart movement, and fast download links in
            one focused music hub.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#downloads">
              <Download size={18} aria-hidden="true" />
              Latest downloads
            </a>
            <a className="secondary-action" href="#chart">
              <Flame size={18} aria-hidden="true" />
              Top 10 chart
            </a>
          </div>
        </div>
      </section>

      <section className="content-band">
        <div className="section-heading" id="chart">
          <p>Most played right now</p>
          <h2>Top 10 Chart</h2>
        </div>

        <ol className="chart-list">
          {songs.map((song, index) => (
            <li key={song.name} className="chart-row">
              <span className="chart-rank">{String(index + 1).padStart(2, '0')}</span>
              <span className="chart-title">
                <strong>{song.name}</strong>
                <small>{song.artist}</small>
              </span>
              <span className="chart-downloads">
                {song.downloads.toLocaleString()} downloads
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="downloads-section" id="downloads">
        <div className="section-heading">
          <p>New files ready</p>
          <h2>Latest Downloads</h2>
        </div>

        <div className="search-strip" aria-label="Download catalog tools">
          <Search size={18} aria-hidden="true" />
          <span>Browse the current Look Sharp Music release list</span>
        </div>

        <div className="music-list">
          {songs.map((song) => (
            <article key={song.name} className="music-card">
              <div className="track-icon" aria-hidden="true">
                <Play size={18} fill="currentColor" />
              </div>
              <div className="track-copy">
                <h3>{song.name}</h3>
                <p>{song.artist}</p>
              </div>
              <a className="download-link" href={song.link} download>
                <Download size={17} aria-hidden="true" />
                Download
              </a>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <p>&copy; 2026 Look Sharp Music. Built for fresh Malawi music releases.</p>
      </footer>
    </main>
  )
}
