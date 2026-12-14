export const folders = [
  {
    name: 'ai',
    accent: '#8b7ec8',
    projects: [
      {
        slug: 'storm',
        name: 'storm',
        icon: '/icons/storm.png',
        tagline: 'an ai-assisted notes app',
        year: '2026',
        status: 'waitlist open',
        stack: ['typescript', 'electron', 'react'],
        links: [{ label: 'usestorm.dev', href: 'https://usestorm.dev' }],
        about:
          'a markdown editor with notes, a calendar and agents built in. it renders pdfs, mermaid diagrams, latex, excalidraw drawings and charts, and an agent can quiz you on your own notes to find what didn\'t stick.',
        highlights: [
          'live markdown editing',
          'pdfs, mermaid, latex, excalidraw and charts inside notes',
          'a calendar and a cli for scripting it',
          'agents that read and work in your notes with you',
        ],
      },
    ],
  },
  {
    name: 'macos',
    accent: '#4385be',
    projects: [
      {
        slug: 'ring',
        name: 'ring',
        icon: '/icons/ring.png',
        tagline: 'i3 for macos',
        year: '2026',
        status: 'in development',
        stack: ['swift', 'objective-c', 'c'],
        links: [{ label: 'github', href: 'https://github.com/1knth/ring-wm' }],
        about:
          'i3\'s container tree, commands, config file and ipc protocol on macos, with system integrity protection left on. workspaces switch in milliseconds with no animation, and agents can get a desktop of their own.',
        highlights: [
          'windows tile in a tree that splits, tabs or stacks',
          'each workspace is its own space, slid on and off screen in a few milliseconds',
          'reads i3\'s config format and speaks i3\'s ipc, so i3 tools carry over',
          'agent desktop: agents work on workspaces you aren\'t looking at',
        ],
      },
      {
        slug: 'prism',
        name: 'prism',
        icon: '/icons/prism.png',
        tagline: 'a raycast-style launcher, native to macos',
        year: '2026',
        status: 'active',
        stack: ['swift', 'appkit', 'swiftui'],
        links: [{ label: 'github', href: 'https://github.com/1knth/macos-launcher' }],
        about:
          'raycast wanted a subscription, so i wrote my own. appkit and swiftui with system vibrancy and sf symbols, no web views and no dependencies.',
        highlights: [
          'fuzzy search over apps, commands and settings, ranked by what you use',
          'spotlight file search with previews and filters',
          'clipboard history, text capture from screen, colour and emoji pickers',
          'window halves and thirds, and drag to move or resize from anywhere',
        ],
      },
      {
        slug: 'clippy',
        name: 'clippy',
        icon: '/icons/clippy.png',
        tagline: 'copy text from anywhere on screen',
        year: '2026',
        status: 'folded into prism',
        stack: ['swift', 'vision'],
        links: [{ label: 'github', href: 'https://github.com/1knth/image-to-clipboard' }],
        about:
          'a menu bar app: drag over any part of the screen, apple\'s vision framework reads the text on your mac, and it lands on your clipboard.',
        highlights: [
          'control-shift-t to capture, command-v to paste',
          'text recognition runs on device, nothing leaves your mac',
          'pick the ocr language and turn spelling correction off for code',
        ],
      },
      {
        slug: 'whisper',
        name: 'whisper',
        icon: '/icons/whisper.svg',
        tagline: 'local dictation from the menu bar',
        year: '2026',
        status: 'early',
        stack: ['swift', 'whisper.cpp'],
        links: [{ label: 'github', href: 'https://github.com/1knth/voice-to-text' }],
        about:
          'press a shortcut and talk. openai\'s whisper model transcribes it on your mac through whisper.cpp, and the text is pasted where you were typing or copied to the clipboard.',
        highlights: [
          'speech recognition runs locally',
          'a shortcut you choose',
          'pastes in place or copies to the clipboard',
          'checks the model and engine against approved hashes before every run',
        ],
      },
    ],
  },
  {
    name: 'terminal',
    accent: '#879a39',
    projects: [
      {
        slug: 'web-debug',
        name: 'web-debug',
        tagline: 'a terminal ui for local web development',
        year: '2026',
        status: '0.1',
        stack: ['python', 'curses'],
        links: [{ label: 'github', href: 'https://github.com/1knth/http-debug' }],
        about:
          'send http requests, check endpoint health, look at network settings, and see which processes hold which ports, then kill them, from one terminal ui. it uses only python\'s standard library.',
        highlights: [
          'requests with json, headers and bodies from stdin',
          'health checks that expect a status code',
          'listening ports with their processes, and a way to stop them',
          'no dependencies',
        ],
      },
      {
        slug: 'dotfiles',
        name: 'dotfiles',
        tagline: 'the setup that makes my machines feel like mine',
        year: '2026',
        status: 'never finished',
        stack: ['lua', 'shell'],
        links: [{ label: 'github', href: 'https://github.com/1knth/configs' }],
        about: 'my neovim and sketchybar configs and the rest of the setup, shared between macos and arch.',
        highlights: ['neovim, configured in lua', 'a sketchybar status bar', 'one repo for macos and arch'],
      },
    ],
  },
  {
    name: 'web',
    accent: '#da702c',
    projects: [
      {
        slug: 'komo',
        name: 'komo',
        icon: '/icons/komo.svg',
        tagline: 'an ambient pomodoro timer',
        year: '2026',
        status: 'live',
        stack: ['react', 'express', 'docker'],
        links: [
          { label: 'pomodoro.knthyang.xyz', href: 'https://pomodoro.knthyang.xyz' },
          { label: 'github', href: 'https://github.com/1knth/pomodoro' },
        ],
        about: 'focus sessions with youtube videos playing behind the timer. paste your own links, or let it find ambient ones for you.',
        highlights: [
          'any youtube video as the background',
          'ambient video discovery',
          'a video list per visitor, with rate-limited refresh',
          'client and server ship as one docker image',
        ],
      },
      {
        slug: 'cycle',
        name: 'cycle',
        icon: '/icons/cycle.png',
        tagline: 'forecast spending and sort transactions',
        year: '2026',
        status: 'work in progress',
        stack: ['javascript', 'plaid'],
        links: [{ label: 'github', href: 'https://github.com/1knth/Cycle' }],
        about:
          'a personal finance tracker. plaid syncs transactions securely, and statistical models forecast where the month is heading.',
        highlights: ['transaction sync through plaid', 'automatic categories', 'spending forecasts'],
      },
      {
        slug: 'doogle-gocs',
        name: 'doogle gocs',
        tagline: 'a google docs clone',
        year: '2026',
        status: 'experiment',
        stack: ['react', 'express', 'mongodb', 'tailwind'],
        links: [{ label: 'github', href: 'https://github.com/1knth/doogle-gocs' }],
        about: 'a rich text editor built on quill, made to try out ui libraries and frameworks.',
        highlights: ['create, edit and delete documents', 'rich text editing', 'save as .docx', 'rate limiting with upstash'],
      },
    ],
  },
  {
    name: 'games',
    accent: '#d14d41',
    projects: [
      {
        slug: 'five-nights-at-chows',
        name: 'five nights at chows',
        tagline: 'five nights at freddy\'s, with my teacher as the mascot',
        year: '2023',
        status: 'finished',
        stack: ['java', 'awt', 'swing'],
        links: [{ label: 'github', href: 'https://github.com/1knth/five-nights-at-chows' }],
        about:
          'my grade 11 intro to computer science final project, written with java\'s awt and swing. the first real thing i made.',
        highlights: ['grade 11 intro to computer science final project', 'plain java awt and swing, no game engine'],
      },
    ],
  },
]

export const projectsBySlug = Object.fromEntries(
  folders.flatMap((folder) => folder.projects.map((project) => [project.slug, { ...project, folder }])),
)
