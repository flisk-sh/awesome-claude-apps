// What is different between the catalogs that share this code (docs/adr/0002). Everything else is the same file in each.
export const KIND = {
  id: 'apps',
  one: 'app',
  title: 'Awesome Claude Apps',
  lede: 'Apps to use with Claude. Open one and start.',
  about: 'An app is something you open and use yourself. Many of these can also be used by Claude, through an MCP server.',
  repo: 'flisk-sh/awesome-claude-apps',
  site: 'https://apps.flisk.si',
  icon: 'studio',
  care: 'An app from outside Flisk has its own rules about your data. Read them before you give it something private.',
  more: [
    ['Awesome Claude Skills', 'https://github.com/flisk-sh/awesome-claude-skills', 'Teach Claude a job'],
    ['Awesome Claude Agents', 'https://github.com/flisk-sh/awesome-claude-agents', 'Workers that finish a job'],
    ['Awesome MCP Servers', 'https://github.com/flisk-sh/awesome-mcp-servers', 'Tools that Claude can use'],
  ],
  // In the order of the page. "flisk" groups are for our own.
  groups: [
    { title: 'Everyday', by: 'flisk' },
    { title: 'Build and run', by: 'flisk' },
    { title: 'Publish and get found', by: 'flisk' },
    { title: 'Check your work', by: 'flisk' },
    { title: 'Learn and compare', by: 'flisk' },
    { title: 'Community apps', by: 'community', about: 'Made by people outside Flisk. We looked at each one when it was added, and we do not run them.' },
  ],
  // Fields only this catalog has: name -> [is it right?, what to write]
  fields: {},
  facts: () => [],
};
