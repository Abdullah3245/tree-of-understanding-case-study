import { Compare, type ComparePair } from '@/components/Compare'
import { Figure } from '@/components/Figure'
import { FlowVideo } from '@/components/FlowVideo'
import { LAB_ROWS, LAB_SUMMARY, STATUS_TEXT } from '@/content/lab'
import { appShot, hifiShot, walkthrough } from '@/lib/media'

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve']
const spell = (n: number) => WORDS[n] ?? String(n)
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const PAIRS: ComparePair[] = [
  {
    id: 'home',
    label: 'Home',
    before: hifiShot('hifi-home'),
    after: appShot('app-home'),
    note: 'The app adds a banner for opening a real folder. Until one is open, it shows a sample workspace.',
  },
  {
    id: 'focus',
    label: 'BFS in focus',
    before: hifiShot('hifi-map-bfs'),
    after: appShot('app-map-bfs'),
    note: 'The app keeps the prototype’s Focus toggle and adds 1 hop, 2 hops and Whole map, which set how much of the map stays in focus.',
  },
  {
    id: 'file',
    label: 'File preview',
    before: hifiShot('hifi-file-bfs-shortest-paths'),
    after: appShot('app-file-bfs-shortest-paths'),
    note: 'The panel keeps the prototype’s order: file details, a text preview, then the concepts the file is linked to.',
  },
  {
    id: 'link',
    label: 'Link mode',
    before: hifiShot('hifi-link-mode'),
    after: appShot('app-link-mode'),
    note: 'Both mark the concepts the file can join with a dashed outline and a plus badge.',
  },
  {
    id: 'label',
    label: 'Relationship',
    before: hifiShot('hifi-relationship-dijkstra'),
    after: appShot('app-relationship-dijkstra'),
    note: 'In the app the choice opens next to Dijkstra instead of in a centred dialog, and it adds a “used for” label. Both offer a custom label.',
  },
  {
    id: 'folders',
    label: 'Folders',
    before: hifiShot('hifi-folders'),
    after: appShot('app-folders'),
    note: 'Both show the file under each concept it is linked to. The app view is filtered to PDFs so all three places fit on screen.',
  },
]

const CHAPTERS = [
  'Home',
  'Open the Algorithms map',
  'Select BFS',
  'Preview the note',
  'Choose another concept',
  'Pick Dijkstra',
  'Label the link',
  'Create the link',
  'Dijkstra lists the note',
  'Open Folders',
  'Show PDFs only',
  'Collapse Bellman–Ford',
  'One file, three folders',
]

const REALITIES = [
  {
    title: 'A real folder',
    body: 'The app opens a folder on the student’s computer through the browser’s File System Access API, reads its subfolders, and saves its maps in one small file inside that folder.',
  },
  {
    title: 'One file, many concepts',
    body: 'Linking a file that’s already in the folder never copies it. A file linked to three concepts still exists once on disk, and the Folders view shows it under all three.',
  },
  {
    title: 'Search inside files',
    body: 'The app pulls the text out of supported files and indexes it in the browser, so “priority queue” finds the Dijkstra lecture even though its name doesn’t say so.',
  },
  {
    title: 'Suggestions that stay offline',
    body: 'For a file that isn’t linked yet, the app suggests a concept when the file’s own text clearly matches one, without sending anything over the network.',
  },
  {
    title: 'Private by default',
    body: 'Files never leave the computer. Demo mode hides private files and blurs personal notes, so the app can be shown in class.',
  },
  {
    title: 'Mistakes you can take back',
    body: 'Every new link can be undone from the message that confirms it.',
  },
]

export function BuiltApp() {
  return (
    <section id="app" aria-labelledby="app-title" tabIndex={-1}>
      <h2 className="section-title" id="app-title">
        I led the build that turned the prototype into a working app
      </h2>
      <p className="section-lede">
        I led the build of a React and TypeScript app from the hi-fi screens. It runs in the browser, opens a real folder
        of course files, links a file to several concepts without copying it, and searches the text inside files, all
        on the student’s own computer.
      </p>

      <h3 className="subhead">Prototype and app, side by side</h3>
      <p className="note">Drag the divider, or focus it and use the arrow keys.</p>
      <div className="stage">
        <Compare
          pairs={PAIRS}
          beforeLabel="Hi-fi prototype"
          afterLabel="Working app"
          label="Compare the hi-fi prototype with the working app"
        />
      </div>

      <h3 className="subhead">The same task in the app</h3>
      <div className="prose">
        <p>
          Jimmy’s task from the hi-fi prototype, recorded in the finished app: from Home to the note showing up in three
          folders, in {Math.round(walkthrough.durationSeconds)} seconds.
        </p>
      </div>
      <div className="stage">
        <FlowVideo video={walkthrough} labels={CHAPTERS} />
      </div>

      <h3 className="subhead">What the prototype could fake and the app couldn’t</h3>
      <ul className="realities">
        {REALITIES.map((r) => (
          <li key={r.title}>
            <h4>{r.title}</h4>
            <p>{r.body}</p>
          </li>
        ))}
      </ul>
      <div className="gallery">
        <Figure
          shot={appShot('app-search-priority-queue')}
          caption="Searching “priority queue” finds two files by what they say, not what they are called."
          sizes="(min-width: 1100px) 460px, (min-width: 700px) 50vw, 100vw"
        />
        <Figure
          shot={appShot('app-unlinked')}
          caption="Unlinked files, each with a suggested concept and a Link button."
          sizes="(min-width: 1100px) 460px, (min-width: 700px) 50vw, 100vw"
        />
      </div>

      <h3 className="subhead">After the critique: dark mode</h3>
      <div className="prose">
        <p>
          Feedback from our critique asked for a dark mode, so I added one. It follows the computer’s light or dark
          setting until the student picks one, then remembers that choice.
        </p>
      </div>
      <div className="stage">
        <Compare
          pairs={[
            {
              id: 'theme',
              label: 'BFS in focus',
              before: appShot('app-map-bfs'),
              after: appShot('app-map-bfs-dark'),
            },
          ]}
          beforeLabel="Light"
          afterLabel="Dark"
          label="Compare light mode with dark mode"
        />
      </div>

      <h3 className="subhead">Checking the requirements</h3>
      <div className="prose">
        <p>
          Our TA approved twelve technical requirements, several with a measurable target, such as search putting the
          expected file in the top three in under 100 ms. The app includes a Requirement Lab with checks for nine of
          them (R3 to R6 and R8 to R12) that reports the numbers. This run used the app’s built-in test set of{' '}
          {LAB_SUMMARY.files} files, 83 sample course documents and 500 generated ones, rather than a student’s own
          folder. {capitalize(spell(LAB_SUMMARY.passed))} of its {LAB_SUMMARY.total} checks met their targets,{' '}
          {spell(LAB_SUMMARY.partial)} measured only part of their requirement, and {spell(LAB_SUMMARY.manual)} needs a
          person to set a passcode first.
        </p>
      </div>
      <div className="table-scroll" tabIndex={0} role="region" aria-labelledby="lab-caption">
        <table className="results">
          <caption id="lab-caption">Requirement Lab results on the {LAB_SUMMARY.files}-file test set</caption>
          <thead>
            <tr>
              <th scope="col">Check</th>
              <th scope="col">Result</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {LAB_ROWS.map((row) => (
              <tr key={`${row.requirement}-${row.check}`}>
                <th scope="row">
                  <span className="req">{row.requirement}</span>
                  {row.check}
                </th>
                <td>{row.result}</td>
                <td>
                  <span className="status" data-status={row.status}>
                    {STATUS_TEXT[row.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">
        Run in headless Chrome on a Mac on 6 December 2026; timings vary by machine. R1, R2 and R7 (the app runs, the
        styles page, and dragging files in from Finder) have no lab check; the app’s evidence guide describes how to
        check them by hand.
      </p>

      <div className="ai-note">
        <h3>How I used AI</h3>
        <p>
          I used Claude Code to turn our team’s research, Figma prototype and TA-approved requirements into a working
          app. I directed the work in stages: Claude Fable 5.2 planned the implementation, and Claude Opus 5.5 agents
          built it.
        </p>
        <p>
          I set the design constraints, asked for feature changes, approved a test fix, and decided when and where the
          code could be pushed. This case study was made the same way: I chose what to show and checked it, and Claude
          Code wrote the site.
        </p>
      </div>
    </section>
  )
}
