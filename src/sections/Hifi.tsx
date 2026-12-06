import { Figure } from '@/components/Figure'
import { FlowStory, type FlowStep } from '@/components/FlowStory'
import { appShot, hifiShot } from '@/lib/media'

const STEPS: FlowStep[] = [
  {
    shot: 'hifi-step-1',
    title: 'Open the Algorithms map',
    body: 'Concepts sit on a map, joined by labelled lines, so the shape of the subject is visible before any file is.',
  },
  {
    shot: 'hifi-step-2',
    title: 'Select BFS',
    body: 'BFS comes into focus with the concepts it connects to. Everything else fades, and the panel lists the files linked to BFS.',
  },
  {
    shot: 'hifi-step-3',
    title: 'Preview the note',
    body: 'BFS_shortest_paths.pdf opens in the panel. Its text mentions Dijkstra, so the note belongs there too.',
  },
  {
    shot: 'hifi-step-4',
    title: 'Link it to Dijkstra',
    body: 'Link mode outlines the concepts the file could join. Choosing Dijkstra asks for a short label, such as “related to”, and confirms that no copy is made.',
  },
  {
    shot: 'hifi-step-5',
    title: 'See the result',
    body: 'Dijkstra now lists the note, marked New, and a message offers Undo. The file belongs to three concepts and still exists once.',
  },
  {
    shot: 'hifi-step-6',
    title: 'Find it again',
    body: 'Typing “bfs” in the search bar returns the concept first, then the files linked to it.',
  },
]

const SWATCHES = [
  { name: 'Navy', hex: '#243C4C' },
  { name: 'Blue', hex: '#5289AD' },
  { name: 'Slate', hex: '#698696' },
  { name: 'Silver', hex: '#ACBCBF' },
  { name: 'Mint', hex: '#F4FCFB' },
]

const EXTRAS = [
  { id: 'hifi-extra-library', caption: 'All files in one table, with the concepts each is linked to.' },
  { id: 'hifi-extra-filters', caption: 'Filters narrow the files by type, map, concept, connections and date.' },
  { id: 'hifi-extra-simplified', caption: 'Simplify groups some concepts into one node you can expand, so a busy map stays readable.' },
  { id: 'hifi-extra-privacy', caption: 'The privacy dialog, with a switch that makes the app safe to show to others.' },
]

export function Hifi() {
  return (
    <section id="hifi" aria-labelledby="hifi-title" tabIndex={-1}>
      <h2 className="section-title" id="hifi-title">
        The hi-fi prototype followed one student through one task
      </h2>
      <p className="section-lede">
        In Figma, we followed Jimmy, our student persona, through one task: finding a note filed under BFS that also
        explains Dijkstra, then linking it to both without making a copy. I helped design these screens.
      </p>

      <FlowStory steps={STEPS} />

      <h3 className="subhead">More of the hi-fi prototype</h3>
      <div className="gallery">
        {EXTRAS.map((e) => (
          <Figure key={e.id} shot={hifiShot(e.id)} caption={e.caption} sizes="(min-width: 1100px) 460px, (min-width: 700px) 50vw, 100vw" />
        ))}
      </div>

      <h3 className="subhead">Five colours and two typefaces</h3>
      <div className="prose">
        <p>
          The hi-fi prototype set a small visual system. I carried it into the app as design tokens, and this case study
          uses it too.
        </p>
      </div>
      <ul className="swatches" aria-label="Colour palette">
        {SWATCHES.map((s) => (
          <li key={s.hex} className="swatch">
            <span className="swatch-chip" style={{ background: s.hex }} aria-hidden="true" />
            <strong>{s.name}</strong>
            <span>{s.hex}</span>
          </li>
        ))}
      </ul>
      <div className="typepair">
        <div className="typecard">
          <div className="specimen-display" aria-hidden="true">
            Fjalla One
          </div>
          <p>Fjalla One for headings, set large and upright.</p>
        </div>
        <div className="typecard">
          <div className="specimen-body" aria-hidden="true">
            Cantarell
          </div>
          <p>Cantarell for body text and the interface.</p>
        </div>
      </div>
      <Figure
        shot={appShot('app-styles')}
        caption="In the app, a styles page shows each colour with its contrast against navy and white text."
      />
    </section>
  )
}
