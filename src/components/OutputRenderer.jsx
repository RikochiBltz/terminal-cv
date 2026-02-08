import { motion } from 'framer-motion';

// ═══════════════════════════════════════════════════
//  Output Renderer — Renders command output by type
// ═══════════════════════════════════════════════════

const fadeIn = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, ease: 'easeOut' },
};

function SectionTitle({ children }) {
  return (
    <motion.div className="section-title" {...fadeIn}>
      ╔{'═'.repeat(children.length + 4)}╗
      <br />
      ║{'  '}{children}{'  '}║
      <br />
      ╚{'═'.repeat(children.length + 4)}╝
    </motion.div>
  );
}

function HelpOutput({ data }) {
  return (
    <div className="output-block">
      <SectionTitle>{data.title}</SectionTitle>
      <div className="help-grid">
        {data.commands.map((c, i) => (
          <motion.div
            key={i}
            className="help-row"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04, duration: 0.2 }}
          >
            <span className="help-cmd">{c.cmd}</span>
            <span className="help-dots">{'·'.repeat(Math.max(2, 22 - c.cmd.length))}</span>
            <span className="help-desc">{c.desc}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AboutOutput({ data }) {
  const labels = data.labels || {};
  return (
    <div className="output-block">
      <motion.pre className="ascii-art" {...fadeIn}>{data.ascii}</motion.pre>
      <motion.div className="about-info" {...fadeIn}>
        <div className="about-meta">
          <span className="label">{labels.name || 'Name:'}</span> {data.name}
        </div>
        <div className="about-meta">
          <span className="label">{labels.title || 'Title:'}</span> {data.title}
        </div>
        <div className="about-meta">
          <span className="label">{labels.location || 'Location:'}</span> {data.location}
        </div>
        <div className="about-bio">
          {data.bio.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.15 }}
            >
              {'> '}{line}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function SkillsOutput({ data }) {
  return (
    <div className="output-block">
      <SectionTitle>{data.title}</SectionTitle>
      {Object.entries(data.categories).map(([category, items], ci) => (
        <motion.div
          key={category}
          className="skill-category"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: ci * 0.1 }}
        >
          <div className="skill-category-name">▸ {category}</div>
          <div className="skill-tags">
            {items.map((skill, si) => (
              <motion.span
                key={si}
                className="skill-tag"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: ci * 0.1 + si * 0.03 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function ProjectsOutput({ data }) {
  return (
    <div className="output-block">
      <SectionTitle>{data.title}</SectionTitle>

      <div className="project-section-label">{data.academicLabel || '── Academic Projects ──'}</div>
      {data.academic.map((p, i) => (
        <ProjectCard key={i} project={p} index={i} />
      ))}

      <div className="project-section-label" style={{ marginTop: '1rem' }}>{data.personalLabel || '── Personal Projects ──'}</div>
      {data.personal.map((p, i) => (
        <ProjectCard key={i} project={p} index={i + data.academic.length} />
      ))}

      <motion.div className="project-hint" {...fadeIn}>
        {(data.projectHint || '').split('<cmd>').map((part, i) => {
          if (i === 0) return part;
          const [inside, rest] = part.split('</cmd>');
          return <span key={i}><span className="cmd-highlight">{inside}</span>{rest}</span>;
        })}
      </motion.div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  return (
    <motion.div
      className="project-card"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
    >
      <div className="project-name">◆ {project.name}</div>
      <div className="project-summary">{project.summary}</div>
      <div className="project-tech">
        {project.tech.map((t, i) => (
          <span key={i} className="tech-tag">{t}</span>
        ))}
      </div>
    </motion.div>
  );
}

function ProjectDetailOutput({ data }) {
  const { project } = data;
  const labels = data.labels || {};
  return (
    <div className="output-block">
      <SectionTitle>{project.name}</SectionTitle>
      <motion.div className="project-detail" {...fadeIn}>
        <div className="detail-row">
          <span className="label">{labels.description || 'Description:'}</span>
          <p>{project.description}</p>
        </div>
        <div className="detail-row">
          <span className="label">{labels.technologies || 'Technologies:'}</span>
          <div className="project-tech">
            {project.tech.map((t, i) => (
              <span key={i} className="tech-tag">{t}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ExperienceOutput({ data }) {
  return (
    <div className="output-block">
      <SectionTitle>{data.title}</SectionTitle>

      <div className="project-section-label">{data.academicLabel || '── Academic Projects ──'}</div>
      {data.academic.map((p, i) => (
        <motion.div
          key={i}
          className="experience-item"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
        >
          <div className="exp-name">▸ {p.name}</div>
          <div className="exp-desc">{p.description}</div>
          <div className="project-tech">
            {p.tech.map((t, ti) => (
              <span key={ti} className="tech-tag">{t}</span>
            ))}
          </div>
        </motion.div>
      ))}

      <div className="project-section-label" style={{ marginTop: '1rem' }}>{data.personalLabel || '── Personal Projects ──'}</div>
      {data.personal.map((p, i) => (
        <motion.div
          key={i}
          className="experience-item"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: (data.academic.length + i) * 0.08 }}
        >
          <div className="exp-name">▸ {p.name}</div>
          <div className="exp-desc">{p.description}</div>
          <div className="project-tech">
            {p.tech.map((t, ti) => (
              <span key={ti} className="tech-tag">{t}</span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function EducationOutput({ data }) {
  return (
    <div className="output-block">
      <SectionTitle>{data.title}</SectionTitle>
      <div className="timeline">
        {data.items.map((item, i) => (
          <motion.div
            key={i}
            className={`timeline-item ${item.highlight ? 'timeline-highlight' : ''}`}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12 }}
          >
            <div className="timeline-marker">
              {item.highlight ? '◉' : '○'}
            </div>
            <div className="timeline-content">
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-title">{item.title}</div>
              {item.institution && <div className="timeline-inst">{item.institution}</div>}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ClubsOutput({ data }) {
  return (
    <div className="output-block">
      <SectionTitle>{data.title}</SectionTitle>
      {data.items.map((item, i) => (
        <motion.div
          key={i}
          className="club-item"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
        >
          <span className="club-name">▸ {item.name}</span>
          <span className="club-role"> — {item.role}</span>
        </motion.div>
      ))}
      <motion.div className="hobbies-section" {...fadeIn}>
        <div className="skill-category-name" style={{ marginTop: '1rem' }}>{data.hobbiesLabel || '▸ Hobbies'}</div>
        <div className="skill-tags">
          {data.hobbies.map((h, i) => (
            <span key={i} className="skill-tag">{h}</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function ContactOutput({ data }) {
  const labels = data.labels || {};
  return (
    <div className="output-block">
      <SectionTitle>{data.title}</SectionTitle>
      <motion.div className="contact-grid" {...fadeIn}>
        <div className="contact-row">
          <span className="contact-icon">📧</span>
          <span className="label">{labels.email || 'Email:'}</span>
          <div>
            {data.emails.map((e, i) => (
              <div key={i}>
                <a href={`mailto:${e}`} className="contact-link">{e}</a>
              </div>
            ))}
          </div>
        </div>
        <div className="contact-row">
          <span className="contact-icon">🐙</span>
          <span className="label">{labels.github || 'GitHub:'}</span>
          <a href={data.github} target="_blank" rel="noreferrer" className="contact-link">
            {data.github}
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-icon">💼</span>
          <span className="label">{labels.linkedin || 'LinkedIn:'}</span>
          <a href={data.linkedin} target="_blank" rel="noreferrer" className="contact-link">
            {data.linkedin}
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-icon">📍</span>
          <span className="label">{labels.location || 'Location:'}</span>
          <span>{data.location}</span>
        </div>
      </motion.div>
    </div>
  );
}

function ResumeOutput({ data }) {
  return (
    <div className="output-block">
      <motion.div className="resume-output" {...fadeIn}>
        <div className="resume-icon">📄</div>
        <div>{data.message}</div>
        <a
          href="/resume.pdf"
          download="Mohamed_Rebhi_CV.pdf"
          className="resume-link"
        >
          {data.downloadLabel || '⬇ Download CV'}
        </a>
      </motion.div>
    </div>
  );
}

function ThemeOutput({ data }) {
  return (
    <div className="output-block">
      <motion.div className="theme-output" {...fadeIn}>
        🎨 {data.message}
      </motion.div>
    </div>
  );
}

function ErrorOutput({ data }) {
  return (
    <div className="output-block">
      <motion.div className="error-output" {...fadeIn}>
        <span className="error-prefix">✖</span> {data.message}
        {data.suggestions && (
          <div className="error-suggestions">
            {data.didYouMean || 'Did you mean:'} {data.suggestions.map((s, i) => (
              <span key={i} className="cmd-highlight">{s}{i < data.suggestions.length - 1 ? ', ' : ''}</span>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
//  Main Output Renderer
// ═══════════════════════════════════════════════════

export default function OutputRenderer({ content }) {
  const renderers = {
    help: HelpOutput,
    about: AboutOutput,
    skills: SkillsOutput,
    projects: ProjectsOutput,
    projectDetail: ProjectDetailOutput,
    experience: ExperienceOutput,
    education: EducationOutput,
    clubs: ClubsOutput,
    contact: ContactOutput,
    resume: ResumeOutput,
    theme: ThemeOutput,
    error: ErrorOutput,
  };

  const Renderer = renderers[content.type];
  if (!Renderer) return null;

  return <Renderer data={content} />;
}
