const moments = [
  {
    time: "7:40 AM",
    title: "The brief is already open",
    body: "Chart context and the patient’s year — medications, labs, mood, diet — assembled before the first visit, with sources attached.",
    tag: "the year, before the visit",
  },
  {
    time: "9:15 AM",
    title: "Say it once. It’s in the note",
    body: "Heard once, drafted in your template — every line traceable to where it came from.",
    tag: "linked, section by section",
  },
  {
    time: "12:10 PM",
    title: "A prescribing question, answered with sources",
    body: "A prescribing question answered with evidence shown — or an honest “nothing verified applies.”",
    tag: "evidence, not memory",
  },
  {
    time: "2:40 PM",
    title: "The paperwork drafts itself",
    body: "Referrals and prior-auths drafted from the visit; front-office items matched to the right patient.",
    tag: "drafted, then approved",
  },
  {
    time: "5:30 PM",
    title: "Signed, written back, done",
    body: "Notes approved section by section and written back to your EHR. Coding context comes from the same encounter the clinician just signed.",
    tag: "the clinician has the last word",
  },
]

export function DayTimeline() {
  return (
    <section id="day" className="day-timeline" aria-labelledby="day-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="kicker">A day with levitas</p>
          <h2 id="day-title">
            A day in your practice, <em>with the work done.</em>
          </h2>
          <p>
            Five moments you will recognize, in clock order. In each one the system
            prepares, drafts, and proves — and a person approves what reaches the chart.
          </p>
        </header>

        <ol className="timeline">
          {moments.map((moment, index) => (
            <li className="timeline-item" key={moment.time} data-reveal data-d={(index % 3) + 1}>
              <p className="timeline-time">{moment.time}</p>
              <div className="timeline-card">
                <h3>{moment.title}</h3>
                <p>{moment.body}</p>
                <p className="timeline-tag">{moment.tag}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
