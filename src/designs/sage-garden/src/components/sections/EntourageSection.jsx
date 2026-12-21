import { entourageGroups, image } from "../../data/weddingContent.js";
import "./EntourageSection.css";

function NameList({ people, paired = false }) {
  return (
    <ul className={`entourage-name-list${paired ? " entourage-pair" : ""}`}>
      {people.map((person) => <li key={person}>{person}</li>)}
    </ul>
  );
}

function NamedRole({ title, people, subgroup = false }) {
  const Heading = subgroup ? "h4" : "h3";

  return (
    <div>
      <Heading>{title}</Heading>
      {people.length > 0 && <NameList people={people} />}
    </div>
  );
}

function EntourageGroup({ children, first = false }) {
  return (
    <section className="entourage-group" data-reveal="soft">
      {!first && (
        <img
          className="entourage-ornamental-divider"
          src={image("entourage-ornamental-divider")}
          width={545}
          height={61}
          alt=""
        />
      )}
      {children}
    </section>
  );
}

function StructuredRoles({ title, entries, sponsor = false }) {
  return (
    <EntourageGroup>
      <h3>{title}</h3>
      <div className="entourage-subgroups">
        {entries.map((entry) => {
          const [role, ...parts] = entry.split("·");
          const name = parts.join("·").trim();

          return (
            <NamedRole
              key={entry}
              title={sponsor ? `${role.trim()} Sponsors` : role.trim()}
              people={[name]}
              subgroup
            />
          );
        })}
      </div>
    </EntourageGroup>
  );
}

function EntourageSection() {
  const getPeople = (title) => entourageGroups.find((group) => group.title === title)?.people ?? [];
  const parents = getPeople("Parents");


  return (
    <section
      className="entourage-section"
      id="entourage"
      aria-labelledby="entourage-title"
      style={{ "--entourage-texture": `url("${image("entourage-ivory-texture")}")` }}
    >
      <img
        className="entourage-wave entourage-top-wave"
        src={image("entourage-top-wave")}
        width={1024}
        height={200}
        alt=""
      />

      <div className="entourage-content">
        <header className="entourage-header" data-reveal="soft">
          <h2 id="entourage-title"><span>Our</span> Entourage</h2>
          <p>The beautiful souls who stand beside us.</p>
          <img className="entourage-diamond-divider" src={image("entourage-diamond-divider")} width={505} height={45} alt="" />
        </header>

        {entourageGroups.length > 0 && (
          <div className="entourage-groups">
            <EntourageGroup first>
              <NamedRole title="Officiating Priest" people={getPeople("Officiating Priests")} />
            </EntourageGroup>

            <EntourageGroup>
              <h3>Our Beloved Parents</h3>
              <div className="entourage-subgroups">
                <NamedRole title="Parents of the Groom" people={parents.slice(0, 2)} subgroup />
                <NamedRole title="Parents of the Bride" people={parents.slice(2)} subgroup />
              </div>
            </EntourageGroup>

            <EntourageGroup>
              <div className="entourage-pair">
                <NamedRole title="Maid of Honor" people={getPeople("Maid of Honor")} />
                <NamedRole title="Best Man" people={getPeople("Best Man")} />
              </div>
            </EntourageGroup>

            <EntourageGroup>
              <div className="entourage-pair">
                <NamedRole title="Bridesmaids" people={getPeople("Bridal Party")} />
                <NamedRole title="Groomsmen" people={getPeople("Groomsmen")} />
              </div>
            </EntourageGroup>

            <StructuredRoles title="Secondary Sponsors" entries={getPeople("Secondary Sponsors")} sponsor />
            <StructuredRoles title="Bearers" entries={getPeople("Bearers")} />

            <EntourageGroup>
              <NamedRole title="Flower Girls" people={getPeople("Flower Girls")} />
            </EntourageGroup>

            <EntourageGroup>
              <h3>Principal Sponsors</h3>
              <NameList people={getPeople("Principal Sponsors")} paired />
            </EntourageGroup>
          </div>
        )}

        <p className="entourage-closing" data-reveal="soft">
          {entourageGroups.length > 0
            ? "With love and gratitude."
            : "Our family and friends are with us in every step of the story."}
        </p>
      </div>

      <img
        className="entourage-wave entourage-bottom-wave"
        src={image("entourage-bottom-wave")}
        width={1024}
        height={286}
        alt=""
      />
    </section>
  );
}

export default EntourageSection;
