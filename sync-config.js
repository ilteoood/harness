// Sync configuration - export an array of source repos with their skills
export default [
  {
    repo: 'github/awesome-copilot',
    branch: 'main',
    skills: [
      { name: 'codeql', category: 'core' },
      { name: 'commit-message-storyteller', category: 'core' },
      { name: 'conventional-commit', category: 'core' },
      { name: 'create-agentsmd', category: 'plan' },
      { name: 'create-implementation-plan', category: 'plan' },
      { name: 'create-llms', category: 'plan' },
      { name: 'create-readme', category: 'plan' },
      { name: 'create-specification', category: 'plan' },
      { name: 'create-technical-spike', category: 'plan' },
      { name: 'create-tldr-page', category: 'plan' },
      { name: 'dependabot', category: 'core' },
      { name: 'drawio', category: 'presentation-creation' },
      { name: 'git-commit', category: 'core' },
      { name: 'git-flow-branch-creator', category: 'core' },
      { name: 'github-issues', category: 'core' },
      { name: 'github-release', category: 'core' },
    ],
  },
  {
    repo: 'mattpocock/skills',
    branch: 'main',
    skills: [
      { name: 'grill-me', path: 'skills/productivity/grill-me', category: 'plan' },
      { name: 'writing-for-agents', path: 'skills/productivity/writing-for-agents', category: 'plan' },
      { name: 'grill-with-docs', path: 'skills/engineering/grill-with-docs', category: 'plan' },
      { name: 'grilling', path: 'skills/productivity/grilling', category: 'plan' },
      { name: 'domain-modeling', path: 'skills/engineering/domain-modeling', category: 'plan' },
      { name: 'wayfinder', path: 'skills/engineering/wayfinder', category: 'plan' },
      { name: 'research', path: 'skills/engineering/research', category: 'plan' },
      { name: 'prototype', path: 'skills/engineering/prototype', category: 'plan' },
      { name: 'to-spec', path: 'skills/engineering/to-spec', category: 'plan' },
      { name: 'to-tickets', path: 'skills/engineering/to-tickets', category: 'plan' },
      { name: 'implement', path: 'skills/engineering/implement', category: 'development' },
      { name: 'implement-spec', path: 'skills/engineering/implement-spec', category: 'development' },
    ],
  },
  {
    repo: 'mcollina/skills',
    branch: 'main',
    skills: [
      { name: 'fastify', category: 'nodejs-development' },
      { name: 'node', category: 'nodejs-development' },
    ],
  },
  {
    repo: 'raineorshine/npm-check-updates',
    branch: 'main',
    skills: [
      { name: 'npm-check-updates', category: 'nodejs-development' },
    ],
  },
  {
    repo: 'callstackincubator/agent-skills',
    branch: 'main',
    skills: [
      { name: 'create-react-native-library', category: 'mobile-development' },
      { name: 'react-native-best-practices', category: 'mobile-development' },
      { name: 'react-native-brownfield-migration', category: 'mobile-development' },
      { name: 'react-navigation', category: 'mobile-development' },
      { name: 'upgrading-react-native', category: 'mobile-development' },
    ],
  },
  {
    repo: 'slidevjs/slidev',
    branch: 'main',
    skills: [
      { name: 'slidev', category: 'presentation-creation' },
    ],
  },
  {
    repo: 'anthropics/skills',
    branch: 'main',
    skills: [
      { name: 'frontend-design', category: 'web-development' },
    ],
  },
  {
    repo: 'vercel-labs/agent-skills',
    branch: 'main',
    skills: [
      { name: 'web-design-guidelines', category: 'web-development' },
    ],
  },
  {
    repo: 'github/gh-stack',
    branch: 'main',
    skills: [
      { name: 'gh-stack', category: 'core' },
    ],
  },
  {
    repo: 'getpaseo/paseo',
    branch: 'main',
    skills: [
      { name: 'paseo', category: 'paseo' },
      { name: 'paseo-advisor', category: 'paseo' },
      { name: 'paseo-committee', category: 'paseo' },
      { name: 'paseo-handoff', category: 'paseo' },
      { name: 'paseo-help', category: 'paseo' },
      { name: 'paseo-plugin', category: 'paseo' },
    ],
  },
];
