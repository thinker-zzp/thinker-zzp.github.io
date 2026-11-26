/* English copy. Chinese source text lives directly in index.html,
   so the homepage remains readable even with JavaScript disabled.
   Keep each data-i18n key unique within a page. No external requests are made. */
window.HOMEPAGE_EN = {
  pageTitle: 'Zhipeng Zhang · 张智鹏',
  description: 'Zhipeng Zhang, undergraduate in Computer Science (Turing Class) at Anhui University. Research in reinforcement learning, evolutionary computation, and dynamic algorithm configuration.',
  skip: 'Skip to content',

  /* Navigation & appearance */
  navLabel: 'Main navigation',
  navPublications: 'Publications',
  navResearch: 'Research',
  navAwards: 'Awards',
  navOpenSource: 'Toy',
  themeLabel: 'Color theme',
  themeBlue: 'Light blue',
  themeWarm: 'Warm white',

  /* Profile sidebar */
  profileRole: 'Computer Science (Turing Class)\nAnhui University · 2024 – Present',
  cvDownload: 'Download CV (PDF)',

  /* About */
  compactBio: 'I am Zhipeng Zhang, an undergraduate in the Computer Science Turing Class at Anhui University (enrolled 2024), ranking 15/231 (top 6.5%) over my first four semesters.',
  bioFocus: 'My research focuses on reinforcement learning, evolutionary computation, and dynamic algorithm configuration, particularly RL-based parameter control for evolutionary algorithms. I am also interested in NLP and LLM agents.',
  compactEducation: 'Anhui University · Discipline Evaluation in Computer Science & Technology: B+',

  /* Publications */
  publicationsTitle: 'Publications',
  paperStatus: 'EIC 2026 (EI Conference, Non-CCF) · First Author · Accepted',
  paperCode: 'Code',
  citationButton: 'Cite',
  paperSummary: 'Proposes a two-stage Soft Actor-Critic (SAC) framework for dynamic configuration of trainable evolutionary algorithms: first learning a static parameter prior, then applying constrained continuous residuals conditioned on population states during optimization.',

  /* Research Experience */
  researchTitle: 'Research Experience',
  projectTitle: 'Parameter Learning for NeuroEA',
  projectDate: '2025 – Present',
  projectDetail: 'Project Lead · National Undergraduate Innovation & Entrepreneurship Program',
  researchPoint1: 'Designed and implemented a SAC-based configuration framework combining static priors with population-aware dynamic residual control for trainable evolutionary algorithms (NeuroEA).',
  researchPoint2: 'Built the training and evaluation pipeline, running baseline comparisons, ablation studies, parameter sensitivity analyses, and statistical significance tests across benchmark problems.',
  researchPoint3: 'Led manuscript writing and open-source code release; the resulting first-author paper was accepted to EIC 2026 as an oral presentation.',

  /* Honors & Awards */
  honorsTitle: 'Awards & Honors',
  awardMatibei: 'National Bronze Award, 8th Matibei Programming Contest (Undergraduate Track)',
  awardLanqiao: 'Third Prize, 16th Lanqiao Cup Programming Contest (Anhui, C/C++ Group A)',
  awardByd: 'BYD Scholarship',
  awardAcademic: 'Second-Class Academic Excellence Scholarship',

  /* Toy / Open-Source */
  openSourceTitle: 'Toy',
  openSourceIntro: 'Interactive open-source algorithm demos built for learning and visualization. Runs directly in the browser.',
  evoStatus: 'Active',
  evoOpen: 'Open Evo Playground live demo',
  evoImageAlt: 'Evo Playground interactive visualization interface',
  evoDescription: 'Interactive visualization of GA, PSO, and DE. Adjust hyperparameters in real time and observe how populations explore the search space.',
  evoDemo: 'Live Demo',
  rlStatus: 'Active',
  rlOpen: 'Open RL Sandbox live demo',
  rlDescription: 'Interactive RL maze sandbox for building custom grids and comparing policy convergence across Q-Learning, SARSA, and Monte Carlo.',

  /* Contact, Comments & Footer */
  contactTitle: 'Contact',
  copyEmail: 'Copy email',
  commentsTitle: 'Comments',
  commentsNote: 'Powered by GitHub Discussions. Sign in with a GitHub account to join the conversation.',
  commentsFallback: 'Open on GitHub Discussions',
  commentsStatus: 'Comments could not load. Check your network and refresh, or open the GitHub discussion directly.',
  backTop: 'Back to top',

  /* Citation dialog & toasts */
  citationTitle: 'Citation',
  citationNote: 'Accepted for oral presentation at EIC 2026 (EI-indexed conference). Volume, pages, and DOI will be added upon publication.',
  closeDialog: 'Close dialog',
  copyCitation: 'Copy citation',
  toastEmail: 'Email address copied',
  toastCitation: 'Citation copied',
  toastFailed: 'Copy unavailable. Please select and copy the text.',
  toastEnglish: 'Switched to English',
  toastChinese: '已切换为中文',

  /* Shared keys also referenced by private cv.html */
  educationDate: '2024 – Present',
  disciplineRating: 'Computer Science and Technology · Discipline evaluation: B+',
  exchangeTitle: 'University of Technology Sydney · Short-term exchange',
  exchangeDate: 'August 2026',
  honor1: '8th Matibei Programming Contest',
  honor1Detail: 'National Bronze Award · Undergraduate track',
  honor2: 'Lanqiao Cup Programming Contest',
  honor2Detail: 'Provincial Third Prize',
  honor3: 'BYD Scholarship',
  honor4: 'Second-class Academic Excellence Scholarship'
};
