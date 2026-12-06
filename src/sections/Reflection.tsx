const LEARNINGS = [
  {
    title: 'Research that disagrees with the idea is the most useful kind',
    body: 'P1 told us plainly that they don’t have this problem in class, and pointed to where they do: their team’s scattered documentation. That was more useful than agreement would have been. Next time I would interview more people, earlier, including students who work across many sources.',
  },
  {
    title: 'A prototype hides the hard parts',
    body: 'The hi-fi prototype could pretend to search and link. In code, those were the work: reading real folders, keeping one copy, indexing text. Writing checks for the requirements kept “done” honest, including about what the checks didn’t measure.',
  },
  {
    title: 'Directing AI is still design work',
    body: 'The code came quickly. The decisions didn’t: what to keep from the prototype, where the app had to differ from it, and when a failing test was wrong rather than the code.',
  },
]

export function Reflection() {
  return (
    <section id="reflection" aria-labelledby="reflection-title" tabIndex={-1}>
      <h2 className="section-title" id="reflection-title">
        What I’d take into the next project
      </h2>
      <ul className="learnings">
        {LEARNINGS.map((l) => (
          <li key={l.title}>
            <h3>{l.title}</h3>
            <p>{l.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
