import { useRef, useState } from "react"
import "./workflow-videos.css"

export type WorkflowVideo = {
  id: string
  title: string
  description: string
  duration: number
  chapters: readonly { at: number; title: string; detail: string }[]
}

function formatTime(seconds: number) {
  const wholeSeconds = Math.floor(seconds)
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, "0")}`
}

export function WorkflowVideos({ id, title, description = "Recorded in a demo workspace with sample data.", videos }: {
  id: string
  title: string
  description?: string
  videos: readonly [WorkflowVideo, ...WorkflowVideo[]]
}) {
  const [index, setIndex] = useState(() => {
    const requested = new URLSearchParams(window.location.search).get("video")
    return Math.max(0, videos.findIndex((item) => item.id === requested))
  })
  const [filter, setFilter] = useState("")
  const player = useRef<HTMLVideoElement>(null)
  const video = videos[index]
  const source = `/demos/${video.id}.mp4`
  const search = filter.trim().toLowerCase()
  const matches = videos
    .map((item, position) => ({ item, position }))
    .filter(({ item }) => {
      const content = [item.title, item.description, ...item.chapters.flatMap(({ title, detail }) => [title, detail])]
      return content.some((text) => text.toLowerCase().includes(search))
    })

  function playChapter(at: number) {
    if (!player.current) return
    player.current.currentTime = at
    player.current.scrollIntoView({ block: "nearest" })
    void player.current.play().catch(() => undefined)
  }

  return (
    <section className="workflow-videos" id={id} aria-labelledby={`${id}-title`}>
      <header className="workflow-videos-heading">
        <h2 id={`${id}-title`}>{title}</h2>
        <p>{description}</p>
      </header>
      <div className="workflow-videos-layout">
        <div className="workflow-video-main">
          <video
            key={video.id}
            id={`${id}-player`}
            ref={player}
            controls
            playsInline
            preload="none"
            poster={`/demos/${video.id}.webp`}
            aria-label={video.title}
          >
            <source src={source} type="video/mp4" />
            <track kind="captions" src={`/demos/${video.id}.vtt`} srcLang="en" label="English" />
            <a href={source}>Open the video file</a>
          </video>
          <div className="workflow-video-caption">
            <h3>{video.title}</h3>
            <p>{video.description}</p>
          </div>
        </div>
        <div className="workflow-video-guide">
          {videos.length > 1 && (
            <div className="workflow-video-playlist" role="group" aria-label="Choose a walkthrough">
              {videos.length > 4 && (
                <input
                  className="workflow-video-filter"
                  type="search"
                  aria-label={`Search ${title}`}
                  placeholder="Find a workflow"
                  value={filter}
                  onChange={(event) => setFilter(event.currentTarget.value)}
                />
              )}
              {!matches.length && <p className="workflow-video-empty" role="status">No walkthroughs match this search.</p>}
              {matches.map(({ item, position }) => (
                <button
                  aria-controls={`${id}-player`}
                  aria-pressed={index === position}
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(position)}
                >
                  <span>{item.title}</span>
                  <span className="workflow-video-time">{formatTime(item.duration)}</span>
                </button>
              ))}
            </div>
          )}
          <ol className="workflow-video-chapters" aria-label={`Chapters for ${video.title}`}>
            {video.chapters.map((chapter) => (
              <li key={chapter.at}>
                <button
                  type="button"
                  aria-controls={`${id}-player`}
                  onClick={() => playChapter(chapter.at)}
                >
                  <span className="workflow-video-time">{formatTime(chapter.at)}</span>
                  <span>
                    <strong>{chapter.title}</strong>
                    <span className="workflow-video-detail">{chapter.detail}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
