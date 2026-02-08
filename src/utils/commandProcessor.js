import {
  profile,
  skills,
  projects,
  asciiArt,
} from '../data/profile';

// ═══════════════════════════════════════════════════
//  Command Processor — i18n aware
// ═══════════════════════════════════════════════════

export function processCommand(rawInput, cycleTheme, t) {
  const parts = rawInput.trim().split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1).join(' ');

  switch (cmd) {
    case 'help':
      return helpOutput(t);
    case 'about':
      return aboutOutput(t);
    case 'skills':
      return skillsOutput(t);
    case 'projects':
      return projectsOutput(t);
    case 'project':
      return projectDetailOutput(args, t);
    case 'experience':
      return experienceOutput(t);
    case 'education':
      return educationOutput(t);
    case 'clubs':
      return clubsOutput(t);
    case 'contact':
      return contactOutput(t);
    case 'resume':
      return resumeOutput(t);
    case 'theme':
      return themeOutput(cycleTheme, t);
    default:
      return unknownOutput(cmd, t);
  }
}

function helpOutput(t) {
  return {
    type: 'help',
    title: t.availableCommands,
    commands: t.commands,
  };
}

function aboutOutput(t) {
  return {
    type: 'about',
    ascii: asciiArt,
    name: profile.name,
    title: t.title,
    location: profile.location,
    bio: t.bio,
    labels: { name: t.nameLabel, title: t.titleLabel, location: t.locationLabel },
  };
}

function skillsOutput(t) {
  // Merge translated categories with original tech skills
  const translatedCategories = {};
  for (const [key, items] of Object.entries(skills)) {
    const label = t.skillCategories[key] || key;
    if (key === 'Soft Skills') {
      translatedCategories[label] = t.softSkills;
    } else if (key === 'Languages') {
      translatedCategories[label] = t.languageSkills;
    } else {
      translatedCategories[label] = items;
    }
  }
  return {
    type: 'skills',
    title: t.technicalSkills,
    categories: translatedCategories,
  };
}

function projectsOutput(t) {
  const pd = t.projectData;
  return {
    type: 'projects',
    title: t.projectsTitle,
    academicLabel: t.academicProjects,
    personalLabel: t.personalProjects,
    projectHint: t.projectHint,
    academic: pd.academic.map((p, i) => ({
      name: p.name,
      summary: p.summary,
      tech: projects.academic[i].tech,
    })),
    personal: pd.personal.map((p, i) => ({
      name: p.name,
      summary: p.summary,
      tech: projects.personal[i].tech,
    })),
  };
}

function projectDetailOutput(name, t) {
  if (!name) {
    return {
      type: 'error',
      message: t.projectUsage,
    };
  }

  const pd = t.projectData;
  const allTranslated = [...pd.academic, ...pd.personal];
  const allOriginal = [...projects.academic, ...projects.personal];
  const idx = allOriginal.findIndex(
    p => p.name.toLowerCase() === name.toLowerCase()
  );

  if (idx === -1) {
    const suggestions = allOriginal
      .filter(p => p.name.toLowerCase().includes(name.toLowerCase()))
      .map(p => p.name);

    return {
      type: 'error',
      message: `${t.projectNotFound} "${name}"`,
      suggestions: suggestions.length > 0 ? suggestions : allOriginal.map(p => p.name),
      didYouMean: t.didYouMean,
    };
  }

  return {
    type: 'projectDetail',
    project: {
      name: allOriginal[idx].name,
      description: allTranslated[idx].description,
      tech: allOriginal[idx].tech,
    },
    labels: { description: t.descriptionLabel, technologies: t.technologiesLabel },
  };
}

function experienceOutput(t) {
  const pd = t.projectData;
  return {
    type: 'experience',
    title: t.experienceTitle,
    academicLabel: t.academicProjects,
    personalLabel: t.personalProjects,
    academic: pd.academic.map((p, i) => ({
      name: p.name,
      description: p.description,
      tech: projects.academic[i].tech,
    })),
    personal: pd.personal.map((p, i) => ({
      name: p.name,
      description: p.description,
      tech: projects.personal[i].tech,
    })),
  };
}

function educationOutput(t) {
  return {
    type: 'education',
    title: t.educationTitle,
    items: t.educationData,
  };
}

function clubsOutput(t) {
  return {
    type: 'clubs',
    title: t.clubsTitle,
    items: t.clubsData,
    hobbies: t.hobbies,
    hobbiesLabel: t.hobbiesLabel,
  };
}

function contactOutput(t) {
  return {
    type: 'contact',
    title: t.contactTitle,
    name: profile.name,
    emails: profile.emails,
    github: profile.github,
    linkedin: profile.linkedin,
    location: profile.location,
    labels: { email: t.emailLabel, github: t.githubLabel, linkedin: t.linkedinLabel, location: t.locationLabel },
  };
}

function resumeOutput(t) {
  return {
    type: 'resume',
    message: t.resumeMessage,
    downloadLabel: t.resumeDownload,
  };
}

function themeOutput(cycleTheme, t) {
  const newTheme = cycleTheme();
  return {
    type: 'theme',
    message: `${t.themeSwitched} "${newTheme}"`,
  };
}

function unknownOutput(cmd, t) {
  return {
    type: 'error',
    message: `${t.commandNotFound} "${cmd}". ${t.typeHelp}`,
  };
}
