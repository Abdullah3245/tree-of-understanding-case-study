import { LofiPrototype } from '@/components/LofiPrototype'

export function Lofi() {
  return (
    <section id="lofi" aria-labelledby="lofi-title" tabIndex={-1}>
      <h2 className="section-title" id="lofi-title">
        A lo-fi prototype of the core task
      </h2>
      <p className="section-lede">
        Before any visual design, the team sketched the core task as four grey screens: open a subject, open a file from
        its concept map, preview it, and link it to a second concept. Select the black arrow buttons in the wireframe,
        or use Previous and Next, to step through it.
      </p>
      <LofiPrototype />
      <div className="prose">
        <p>
          This is the task we set out to test: finding a file through an idea, then giving it a second home without
          making a second copy. The hi-fi prototype kept the same order of screens and filled them in.
        </p>
      </div>
    </section>
  )
}
