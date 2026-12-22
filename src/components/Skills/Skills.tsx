import { skillGroups } from '../../data/profile';
import './Skills.css';

export default function Skills() {
  return (
    <section className="skills" aria-labelledby="skills-heading">
      <h2 className="skills__heading" id="skills-heading">
        What I work with
      </h2>
      <dl className="skills__groups">
        {skillGroups.map((group) => (
          <div className="skills__group" key={group.title}>
            <dt className="skills__title">{group.title}</dt>
            <dd className="skills__items">{group.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
