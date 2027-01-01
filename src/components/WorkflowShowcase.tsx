import { useId, useState } from "react"
import { formatVideoTime } from "../workflow-videos"
import type { WorkflowVideo } from "../workflow-videos"
import { WorkflowVideoPlayer } from "./WorkflowVideos"
import "./workflow-showcase.css"

export function WorkflowShowcase({ videos, libraryHref, id }: {
  videos: readonly WorkflowVideo[]
  libraryHref: string
  id?: string
}) {
  const [selected, setSelected] = useState(0)
  const playerId = useId()
  const video = videos[selected]
  if (!video) return null

  const [page, anchor] = libraryHref.split("#")
  const chaptersHref = `${page}?video=${encodeURIComponent(video.id)}${anchor ? `#${anchor}` : ""}`

  return (
    <figure className="workflow-showcase" id={id}>
      <WorkflowVideoPlayer key={video.id} id={playerId} video={video} />
      <figcaption>
        <div className="workflow-showcase-caption">
          <div className="workflow-showcase-title">
            <strong>{video.title}</strong>
            <span className="workflow-video-time">{formatVideoTime(video.duration)}</span>
          </div>
          <div className="workflow-showcase-meta">
            <span>Demo with sample data</span>
            <a href={chaptersHref} aria-label={`Watch by chapter: ${video.title}`}>
              Watch by chapter <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        {videos.length > 1 && (
          <div className="workflow-showcase-choices" role="group" aria-label="Choose a related demo">
            {videos.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-controls={playerId}
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                {item.title}
              </button>
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  )
}
