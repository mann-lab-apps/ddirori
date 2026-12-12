import { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import type { Score } from '@studio/score-core'
import { PdfSnapshot } from '@studio/renderer/src/PdfSnapshot'
import { harmonySpacingByMeasure } from '@studio/renderer/src/notation/harmony-spacing'
import { resolvePrintLayoutPlan } from '@studio/renderer/src/notation/print-layout'
import {
  useHarmonyWidths,
  useLyricWidths,
  useMinimumTextScoreWidths
} from '@studio/renderer/src/notation/use-lyric-layout'
import '@studio/renderer/src/styles.css'
import '@studio/renderer/src/studio-r1.css'
import '@studio/renderer/src/studio-r2.css'
import '@studio/renderer/src/studio-r3.css'
import '@studio/renderer/src/studio-pdf.css'
import './viewer.css'

const scores = new Set(['jingle-bells', 'nabiya', 'silent-night', 'gohyangui-bom', 'arirang', 'twinkle-twinkle', 'fur-elise', 'happy-birthday', 'angels-we-have-heard-on-high', 'joy-to-the-world', 'chopsticks', 'canon-in-d', 'ode-to-joy', 'o-holy-night', 'amazing-grace', 'salut-damour', 'auld-lang-syne', 'bach-bwv-846'])

function Sheet({ score, pages }: { score: Score; pages: number }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const [extent, setExtent] = useState({ width: 0, height: 0 })
  const [actualSize, setActualSize] = useState(false)
  const lyrics = useLyricWidths(score)
  const harmonies = useHarmonyWidths(score)
  const harmonyWidths = useMemo(() => harmonySpacingByMeasure(score, harmonies.widths), [score, harmonies.widths])
  const minimumMeasureWidths = useMinimumTextScoreWidths(score, lyrics.widths, harmonyWidths)
  const plan = useMemo(() => resolvePrintLayoutPlan(score, pages, minimumMeasureWidths), [score, pages, minimumMeasureWidths])
  const snapshot = useMemo(() => ({
    generation: 1, score, title: score.title, viewMode: 'score' as const, plan,
    lyricWidths: lyrics.widths, harmonyWidths, minimumMeasureWidths
  }), [score, plan, lyrics.widths, harmonyWidths, minimumMeasureWidths])

  useEffect(() => {
    const surface = rootRef.current!
    const scroller = viewport.current!
    const update = () => setExtent({ width: scroller.clientWidth, height: surface.offsetHeight })
    const observer = new ResizeObserver(update)
    observer.observe(surface)
    observer.observe(scroller)
    update()
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (!lyrics.ready || !harmonies.ready) return
    const frame = requestAnimationFrame(() => {
      if (rootRef.current?.querySelector('.vf-notehead')) {
        window.parent.postMessage({ type: 'ddirori-studio-score-ready' }, window.location.origin)
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [lyrics.ready, harmonies.ready, snapshot])

  const scale = actualSize || !extent.width ? 1 : Math.min(1, extent.width / plan.renderWidth)
  return (
    <main className="sheet-viewer" aria-label={score.title + ' 악보'}>
      <div className="sheet-viewer-toolbar">
        <span>띠로리 스튜디오</span>
        <button type="button" onClick={() => setActualSize(value => !value)}>
          {actualSize ? '폭 맞춤' : '원본 크기'}
        </button>
      </div>
      <div className="sheet-viewer-scroll" tabIndex={0} aria-label="악보 스크롤" ref={viewport}>
        <div className="sheet-viewer-paper" style={{ width: plan.renderWidth * scale, height: extent.height * scale }}>
          <div className="sheet-viewer-scale" style={{ transform: `scale(${scale})` }}>
            <PdfSnapshot snapshot={snapshot} rootRef={rootRef} />
          </div>
        </div>
      </div>
    </main>
  )
}

const root = createRoot(document.getElementById('root')!)
const slug = new URLSearchParams(window.location.search).get('score')
if (slug && scores.has(slug)) {
  const url = new URL(`../assets/studio-scores/${slug}.json`, document.baseURI)
  void fetch(url).then(response => {
    if (!response.ok) throw new Error('Score unavailable')
    return response.json()
  }).then(({ score, pages }: { score: Score; pages: number }) => {
    root.render(<Sheet score={score} pages={pages} />)
  }).catch(() => root.render(<p>악보를 불러오지 못했어요.</p>))
} else {
  root.render(<p>공개된 악보를 선택해 주세요.</p>)
}
