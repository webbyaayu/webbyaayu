import SectionHeading from './SectionHeading';

const facts = [
  { label: 'Focus', value: 'Web / UI / Development' },
  { label: 'Currently', value: 'Learning & building' },
  { label: 'Interests', value: 'Design / Technology / Ideas' },
  { label: 'Location', value: 'India' },
];

const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design', 'UI Development'];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeading eyebrow="About Me" />

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <p
              className="reveal font-display text-2xl md:text-4xl leading-snug"
              style={{ letterSpacing: '-0.01em' }}
            >
              I enjoy turning ideas into digital experiences. Exploring design, development and the
              little details that make a website feel right.
            </p>

            <div className="reveal mt-14">
              <p className="eyebrow">Skills</p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-display text-lg md:text-xl flex items-center gap-3"
                    style={{ fontWeight: 500, color: 'var(--text-muted)' }}
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl
            className="reveal self-start grid grid-cols-2 gap-x-8 gap-y-10 border-t pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12"
            style={{ borderColor: 'var(--border)' }}
          >
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow">{f.label}</dt>
                <dd className="mt-3 text-sm md:text-base" style={{ fontWeight: 500 }}>
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
