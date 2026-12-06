export function Problem() {
  return (
    <section id="problem" aria-labelledby="problem-title" tabIndex={-1}>
      <h2 className="section-title" id="problem-title">
        Folders give a file one place. Ideas need more than one.
      </h2>
      <p className="section-lede">
        Students keep slides, notes and homework in folders by semester and course. But one idea, like graph theory,
        turns up in several courses, and one file can explain several ideas. Tree of Understanding organizes the same
        files around the concepts they cover.
      </p>
      <div className="prose">
        <p>
          Each subject is a concept map, with labelled arrows for relationships such as “requires” and “example of”.
          Selecting a concept brings its related ideas and files into focus and fades the rest. A file can be linked to
          several concepts while one copy stays in its original folder, and search reads the text inside files, not
          just their names.
        </p>
      </div>

      <h3 className="subhead">My part</h3>
      <div className="roles">
        <div>
          <h4>
            <span className="pmap-role" data-role="led" aria-hidden="true" />I led
          </h4>
          <ul>
            <li>
              <strong>User research</strong>
              <span>I interviewed both participants and turned what they told us into the findings below.</span>
            </li>
            <li>
              <strong>The front-end app</strong>
              <span>I led the build that turned our hi-fi prototype into a working React app.</span>
            </li>
          </ul>
        </div>
        <div>
          <h4>
            <span className="pmap-role" data-role="helped" aria-hidden="true" />I contributed to
          </h4>
          <ul>
            <li>
              <strong>The synopsis</strong>
              <span>I helped write the project’s synopsis document.</span>
            </li>
            <li>
              <strong>The hi-fi prototype</strong>
              <span>I helped design the hi-fi prototype in Figma.</span>
            </li>
            <li>
              <strong>Team and TA meetings</strong>
              <span>I attended our team’s working meetings and our meetings with the TA.</span>
            </li>
          </ul>
        </div>
      </div>
      <ul className="pmap-key" aria-label="Key to the stage map">
        <li>
          <span className="pmap-role" data-role="led" aria-hidden="true" />I led this stage
        </li>
        <li>
          <span className="pmap-role" data-role="helped" aria-hidden="true" />I contributed
        </li>
        <li>
          <span className="pmap-role" data-role="team" aria-hidden="true" />
          Team work
        </li>
      </ul>
    </section>
  )
}
