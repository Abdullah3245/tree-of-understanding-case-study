import { Transcripts } from '@/components/Transcripts'

interface Finding {
  title: string
  quote: string
  who: string
  context: string
  outcome: string
}

// Quotes are verbatim from the transcripts in src/content/transcripts.ts. "What it told us" says what each
// finding confirmed or challenged; it doesn't claim the finding caused a feature.
const FINDINGS: Finding[] = [
  {
    title: 'Not everyone has the problem in class',
    quote: 'For my courses, I don’t feel like I have that problem.',
    who: 'P1',
    context:
      'P1 rarely goes back to older course material, because their courses and exams don’t ask them to. They saw the value outside class instead, in their student team’s documentation.',
    outcome:
      'The problem isn’t universal. It shows up where material piles up and gets reused, like a team’s documentation, more than in courses that rarely look back. A wider study would need students from both groups.',
  },
  {
    title: 'Material is scattered across tools',
    quote: 'there’s no single source of truth anywhere.',
    who: 'P1',
    context:
      'On P1’s team, documentation is a mix of PDFs and notes in Google Drive and Notion. Otherwise, they said, you have to work things out from the design files themselves.',
    outcome:
      'A map of one folder only helps with what is in that folder. Our app maps the files in a folder on the student’s computer, so material that lives in Notion or only online stays outside the map. That’s a limit we didn’t solve.',
  },
  {
    title: 'Search inside files is the bar to clear',
    quote: 'The search looks at the content inside the documents, not just the titles',
    who: 'P2',
    context:
      'P2 finds a topic by searching inside a class folder, and says it has almost never failed them. We took that as the bar: anything new would have to find files at least as well.',
    outcome:
      'It confirmed that search has to read the text inside files, not just their names. The app does, and feedback from our TA turned that into a requirement with a target: the expected file in the top three in under 100 ms.',
  },
  {
    title: 'Switching has to pay for itself',
    quote: 'you would have to convince me first.',
    who: 'P2',
    context:
      'P2 would try a concept-based app, but only if it saved effort, so that “I don’t have to open files, check them, or do the same work twice.”',
    outcome:
      'It set a test the app has to pass: linking can’t feel like extra work. The app suggests a concept when a file’s text clearly matches one, and a sample workspace lets someone try it before setting anything up. Whether that’s enough to make someone switch is something we didn’t test.',
  },
]

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" tabIndex={-1}>
      <h2 className="section-title" id="research-title">
        Two interviews about how students find what they studied
      </h2>
      <p className="section-lede">
        I led our user research. I interviewed two students about how they keep course material and how they find it
        again. Two interviews can’t show a pattern, but they challenged our idea and showed where it would and wouldn’t
        help.
      </p>
      <div className="prose">
        <p>
          Both interviews started with how they organize their files and how they find material on a topic, and ended
          with what they would make of an app built around concepts. In between, I asked P1 what happens when a topic
          spans courses, and P2 whether search finds words inside a file and which other tools they use. I’ve replaced
          their names with P1 and P2.
        </p>
      </div>

      <div className="participants">
        <div className="participant">
          <h3>P1</h3>
          <p>
            Keeps course files by semester, then course, then category, on a laptop and in Google Drive, and annotates
            some PDFs on an iPad. Rarely goes back to old material.
          </p>
        </div>
        <div className="participant">
          <h3>P2</h3>
          <p>
            Keeps one folder per class and writes notes directly on the slides. Studies with two screens and an AI
            assistant open.
          </p>
        </div>
      </div>

      <ol className="findings">
        {FINDINGS.map((f) => (
          <li key={f.title} className="finding">
            <div>
              <h3>{f.title}</h3>
              <figure>
                <blockquote>
                  <p>{f.quote}</p>
                </blockquote>
                <figcaption>{f.who}</figcaption>
              </figure>
              <p className="finding-context">{f.context}</p>
            </div>
            <div className="finding-so">
              <h4>What it told us</h4>
              <p>{f.outcome}</p>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="subhead">The interviews in full</h3>
      <p className="note">
        Names are replaced with P1 and P2. Square brackets mark details I removed or replaced because they could
        identify a participant.
      </p>
      <Transcripts />
    </section>
  )
}
