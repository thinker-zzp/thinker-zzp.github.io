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

  /* Education & Exchange */
  educationTitle: 'Education & Exchange',
  eduAhu: 'Anhui University',
  eduAhuDetail: ' · B.Eng. in Computer Science (Turing Class) · Discipline Evaluation: B+',
  eduAhuDate: '2024 – Present',
  eduUts: 'University of Technology Sydney (UTS)',
  eduUtsDetail: ' · Short-Term Exchange',
  eduUtsDate: 'Aug 2026',

  /* Publications */
  publicationsTitle: 'Publications',
  paperAccepted: 'Accepted',
  paperStatus: 'EIC 2026 (EI, Non-CCF) · First Author',
  paperCode: 'Code',
  citationButton: 'Cite',
  paperSummary: 'Proposes a two-stage Soft Actor-Critic (SAC) framework for dynamic configuration of trainable evolutionary algorithms: first learning a static parameter prior, then applying constrained continuous residuals conditioned on population states during optimization.',

  /* Research Experience */
  researchTitle: 'Research Experience',
  projectTitle: 'Parameter Learning for NeuroEA',
  projectDate: '2025 – Present',
  projectDetail: 'National Undergraduate Innovation & Entrepreneurship Program',
  researchPoint1: 'Designed and implemented a SAC-based configuration framework combining static priors with dynamic residual control for trainable evolutionary algorithms (NeuroEA), resulting in a first-author oral paper at EIC 2026 with open-source code.',
  researchPoint2: 'Built the training and evaluation pipeline, running baseline comparisons, ablation studies, parameter sensitivity analyses, and statistical significance tests across benchmark problems.',
  researchPoint3: 'Ongoing work on multi-agent parameter configuration for NeuroEA, exploring state-conditioned parameter generation and cross-problem generalization (in preparation for SWEVO).',

  /* Honors & Awards */
  honorsTitle: 'Awards & Honors',
  awardMatibei: 'National Bronze Award, 8th Matibei Programming Contest (Undergraduate Track)',
  awardLanqiao: 'Third Prize, 16th Lanqiao Cup Programming Contest (Anhui, C/C++ Group A)',
  awardByd: 'BYD Scholarship',
  awardAcademic: 'Second-Class Academic Excellence Scholarship',

  /* Toy / Open-Source */
  openSourceTitle: 'Toy',
  openSourceIntro: 'Open-source interactive demos, desktop tools, and mini-games—most runnable right in the browser.',
  evoStatus: 'Active',
  evoOpen: 'Open Evo Playground live demo',
  evoImageAlt: 'Evo Playground interactive visualization interface',
  evoDescription: 'Interactive visualization of GA, PSO, and DE. Adjust hyperparameters in real time and observe how populations explore the search space.',
  evoDemo: 'Live Demo',
  rlStatus: 'Active',
  rlOpen: 'Open RL Sandbox live demo',
  rlDescription: 'Interactive RL maze sandbox for building custom grids and comparing policy convergence across Q-Learning, SARSA, and Monte Carlo.',
  rtsStatus: 'Playable',
  rtsOpen: 'Play Rustline RTS in browser',
  rtsImageAlt: 'Rustline RTS tactical mini-game screenshot',
  rtsDescription: 'A tactical browser RTS inspired by Rusted Warfare: capture mineral pools, build factories and turrets, command squads, and defeat the AI commander.',
  rtsPlay: 'Play Now',
  todoStatus: 'Agent-Native',
  todoOpen: 'Open AgentTodo web preview',
  todoDescription: 'A Flutter desktop checklist and goal manager with a local HTTP API and live-watched JSON workspace, letting Codex, Antigravity, or DSH edit tasks with a single prompt.',
  todoDemo: 'Web Preview',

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
