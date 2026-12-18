// Everything the sidebar shows. Each section (and optionally each item) names the
// `place` in the village that the character walks to when it's opened.

export const PROFILE = {
  name: 'Waleed Yagoub',
  intro: [
    "Hi! I'm Waleed, I study robot learning at the University of Washington.",
    'I love art and history, so I let myself have some fun with this website.',
    '<strong>Welcome and enjoy! :)</strong>',
  ],
};

// Banner gallery at the top: art and science, mostly public domain via Wikimedia Commons, plus photos from Unsplash.
// Each image is stored whole; the optional number is how far down (0-100%) the banner frames it, to keep the subject in view.
export const GALLERY = [
  ['earthrise', 'Earthrise · Apollo 8, 1968', 55],
  ['neo', 'NEO, a humanoid robot at home in a kitchen · 1X', 30],
  ['figure', 'A Figure humanoid robot watering a plant · Figure AI', 20],
  ['athens', 'The School of Athens · Raphael, 1511', 65],
  ['spacewalk', 'An astronaut floats free in space · NASA', 38],
  ['launch', 'Space Shuttle Columbia lifts off · NASA, Kennedy Space Center'],
  ['wanderer', 'Wanderer above the Sea of Fog · Caspar David Friedrich, 1818', 40],
  ['seaside', 'A seaside town at dusk · photo by Nikita Pishchugin'],
  ['flight', 'First powered flight · Wright brothers, Kitty Hawk, 1903', 40],
  ['galileo', 'Sketches of the Moon · Galileo Galilei, 1609'],
  ['starry', 'The Starry Night · Vincent van Gogh, 1889', 40],
  ['orrery', 'A Philosopher Lecturing on the Orrery · Joseph Wright of Derby, c. 1766', 60],
  ['moon', 'Buzz Aldrin on the Moon · Apollo 11, 1969', 10],
  ['ywing', 'A Y-Wing from Star Wars · photo by Juan Lodola'],
  ['babel', 'The Tower of Babel · Pieter Bruegel the Elder, 1563', 50],
  ['cajal', 'Neurons of the cortex · Santiago Ramón y Cajal, c. 1899'],
  ['deepfield', 'Hubble Ultra Deep Field · Hubble Space Telescope, 2004', 50],
  ['nebula', 'A glowing nebula of gas and dust · NASA', 50],
  ['airpump', 'An Experiment on a Bird in the Air Pump · Joseph Wright of Derby, 1768', 45],
  ['flammarion', 'The Flammarion engraving · 1888', 50],
  ['temeraire', 'The Fighting Temeraire · J. M. W. Turner, 1839', 55],
  ['sunset', 'The sun setting over the sea · photo by Uliana Semenova'],
  ['copernicus', 'Planisphaerium Copernicanum · Andreas Cellarius, 1660', 50],
  ['solvay', 'Fifth Solvay Conference · Brussels, 1927', 70],
  ['pluto', 'Pluto, seen up close · NASA'],
  ['haeckel', 'Discomedusae · Ernst Haeckel, Art Forms in Nature, 1904', 10],
  ['socrates', 'The Death of Socrates · Jacques-Louis David, 1787', 55],
  ['tesla', "Tesla's laboratory · Colorado Springs, 1899", 50],
  ['clouds', 'The whole Earth\'s clouds laid flat over a world map · NASA', 50],
  ['anatomy', 'The Anatomy Lesson of Dr Nicolaes Tulp · Rembrandt, 1632', 35],
  ['darwin', '"I think" · Charles Darwin\'s first tree of life, 1837'],
  ['garden', 'The Garden of Earthly Delights · Hieronymus Bosch, c. 1500'],
  ['bluemarble', 'The Blue Marble · Apollo 17, 1972', 50],
  ['monet', 'Impression, Sunrise · Claude Monet, 1872'],
  ['pearl', 'Girl with a Pearl Earring · Johannes Vermeer, c. 1665', 38],
];

export const SECTIONS = [
  {
    id: 'about', title: 'About', icon: 'person', place: 'about',
    page: {
      meta: 'Computer Science · University of Washington',
      pills: [
        { label: 'GitHub', href: 'https://github.com/yagoubwaleed', primary: true },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/waleedyagoub' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=NQIiKFsAAAAJ&hl=en' },
      ],
      facts: [
        ['Studying', 'B.S. Computer Science, UW'],
        ['Graduating', '2027'],
        ['Lab', 'WEIRD Lab'],
        ['Advisor', 'Abhishek Gupta'],
        ['Based in', 'Seattle & Bay Area'],
      ],
      body: `
        <p>I work with <a href="https://homes.cs.washington.edu/~abhgupta/">Abhishek Gupta</a> in the
        <a href="https://weirdlab.cs.washington.edu/">WEIRD Lab</a> at UW. I'm interested in improving pretrained robot
        policies with real-world reinforcement learning, specifically pretraining that preserves the behavioral
        coverage RL needs to find better behaviors, and RL algorithms that decide how far to depart from pretrained
        behaviors and extract more learning signal from each physical interaction.
        Previously, I spent two summers as a software engineering intern at Amazon, and I've been a teaching
        assistant for UW's CSE 351.</p>`,
    },
  },
  {
    id: 'research', title: 'Research', icon: 'flask', place: 'research',
    intro: 'This is what I spend most of my waking hours on. Plenty more on the way, but for now, enjoy :)',
    items: [
      {
        id: 'learning-flows',
        title: 'Lipschitz-Regularized Pretraining for Efficient Downstream Finetuning',
        authors: 'Shubham Mittal*, Yunchu Zhang*, <strong>Waleed Yagoub</strong>*, William Huey, Zev Alvidrez, Kanta Hamasaki, Andrew Wagenmaker, Abhishek Gupta',
        summary: '<strong>In submission, RSS 2027 · CoRL 2026 2x Workshop Orals</strong>',
        page: {
          title: 'Learning Flows for Efficient Policy Finetuning',
          meta: 'In submission, RSS 2027 · CoRL 2026 workshops, two <strong>Orals</strong>',
          pills: [
            { label: 'Project page', href: 'https://weirdlabuw.github.io/lipschitz-flows/#intro', primary: true },
            { label: 'CSIR workshop', href: 'https://csircorl.github.io/website/' },
            { label: 'R2RL workshop · Oral', href: 'https://r2rl-workshop.github.io/' },
            { label: 'Pretrain to Adapt workshop · Oral', href: 'https://corl2026-robotcl.github.io/index.html' },
          ],
          facts: [['Status', 'In submission, RSS 2027'], ['Workshops', 'CoRL 2026: CSIR; R2RL (<strong>Oral</strong>); Pretrain to Adapt (<strong>Oral</strong>)'], ['Authorship', 'Co-first author (ordered by coin flip)']],
          body: `
            <p>Flow policies learn a map from noise to actions whose geometry is often badly behaved, which makes
            them hard to steer after pretraining. We propose a pretraining objective that corrects this geometry.</p>
            <p>The resulting latent space supports supervised noise learning through flow inversion, noise-space
            reinforcement learning for action optimization, and smoother gradients for backpropagation through time.
            It enables precise task selection in highly multimodal, multitask policies, including vision-language-action
            models like &pi;<sub>0</sub>, in simulation and on real Franka and YAM robots.</p>`,
        },
      },
      {
        id: 'dsrl',
        title: 'Steering Your Diffusion Policy with Latent Space Reinforcement Learning',
        authors: 'Andrew Wagenmaker, Mitsuhiko Nakamoto, Yunchu Zhang, Seohong Park, <strong>Waleed Yagoub</strong>, Anusha Nagabandi, Abhishek Gupta, Sergey Levine',
        summary: '<strong>CoRL 2025 Oral</strong>, <strong>Best Paper Finalist</strong>',
        page: {
          title: 'Steering Your Diffusion Policy with Latent Space Reinforcement Learning',
          meta: '<strong>CoRL 2025 Oral</strong> · <strong>Best Paper Finalist</strong>',
          pills: [
            { label: 'Paper', href: 'https://arxiv.org/abs/2506.15799', primary: true },
            { label: 'Project page', href: 'https://diffusion-steering.github.io' },
          ],
          facts: [['Venue', 'CoRL 2025'], ['Recognition', '<strong>CoRL 2025 Oral</strong>, <strong>Best Paper Finalist</strong>'], ['Authorship', 'Co-author']],
          body: `
            <p>Instead of fine-tuning a diffusion policy's weights, DSRL runs reinforcement learning over its
            input noise, learning which noise to sample to get better actions. That makes real-world policy
            improvement sample-efficient, and works even for policies we can only sample from.</p>
            <p>I built the data-collection and behavior-cloning pipelines for our Franka robots, trained the
            diffusion policies, ran the real-world RL experiments, and ran MuJoCo benchmarks against DPPO.</p>`,
        },
      },
    ],
  },
  {
    id: 'experience', title: 'Experience', icon: 'briefcase', place: 'experience',
    // one entry per role; add another company by copying an entry
    items: [
      {
        id: 'amazon-2026',
        title: 'Amazon',
        tagline: 'Software Development Engineer Intern',
        summary: "Summer '26 · Seattle",
        page: {
          title: 'Amazon',
          meta: "Software Development Engineer Intern · Summer '26",
          facts: [
            ['Role', 'Software Development Engineer Intern'],
            ['Location', 'Seattle'],
            ['When', "Summer '26"],
          ],
          body: `
            <p>I built an agent that lets 100,000+ merchants query and modify data on Amazon Supply Chain Services'
            core platform.</p>`,
        },
      },
      {
        id: 'amazon-2025',
        title: 'Amazon',
        tagline: 'Software Development Engineer Intern',
        summary: "Summer '25 · Seattle",
        page: {
          title: 'Amazon',
          meta: "Software Development Engineer Intern · Summer '25",
          facts: [
            ['Role', 'Software Development Engineer Intern'],
            ['Location', 'Seattle'],
            ['When', "Summer '25"],
          ],
          body: `
            <p>I built the ingestion API behind serial-number tracking for 140 million items, cutting ingestion
            from about four hours to twenty seconds.</p>`,
        },
      },
    ],
  },
  {
    id: 'teaching', title: 'Teaching/Leadership', icon: 'board', place: 'teaching',
    // one entry per role; add another by copying an entry
    items: [
      {
        id: 'cse-351',
        title: 'CSE 351: Hardware/Software Interface',
        tagline: 'Teaching Assistant',
        summary: "'24 – '26 · University of Washington · <strong>Guest Lecturer</strong>",
        page: {
          title: 'CSE 351: Hardware/Software Interface',
          meta: "Teaching Assistant · '24 – '26 · <strong>Guest Lecturer</strong>",
          facts: [
            ['Role', 'Teaching Assistant'],
            ['Location', 'University of Washington'],
            ['When', 'Sep 2024 – Jun 2025, Jan – Apr 2026'],
            ['Students supported', '800+'],
            ['Office hours', '100+ sessions'],
          ],
          body: `
            <p>I taught weekly sections of about 30 students on C, assembly, computer architecture, memory, and
            concurrency, delivered a full course lecture, held 100+ office-hour sessions, and mentored incoming TAs.</p>`,
        },
      },
      {
        id: 'ftc',
        title: 'FTC/FRC: Robotics Competitions',
        tagline: 'Team Captain, Mentor',
        summary: "'19 – '23 · Bay Area · <strong>3x World Championship Qualifier</strong>",
        page: {
          meta: "Team Captain, Mentor · '19 – '23 · <strong>3x World Championship Qualifier</strong>",
          facts: [['Role', 'Team Captain, Mentor'], ['Captain', "'21 – '22"], ['Location', 'Bay Area'], ['When', "'19 – '23"], ['Global rank', '26th of ~8,000 teams']],
          body: `
            <p>I led my high school FTC team, which ranked 26th of ~8,000 teams globally, and in my senior year formed a
            three-person FRC team with two friends that reached the Silicon Valley Regional final and the World
            Championship.</p>`,
        },
      },
    ],
  },
  {
    id: 'fun', title: 'Just for fun', icon: 'sparkle', place: 'fun',
    hidden: true,   // off the page for now
    intro: "Things I like when I'm not training policies.",
    items: [
      {
        id: 'images',
        title: 'A few of my favorite images',
        collapsed: true,
        page: {
          body: `<div class="image-grid">${GALLERY.map(([key, caption, y = 50]) => `
            <figure><img src="img/gallery/${key}.jpg" style="object-position: 50% ${y}%" alt="${caption.replace(/"/g, '&quot;')}" loading="lazy" /><figcaption>${caption}</figcaption></figure>`).join('')}
          </div>`,
        },
      },
    ],
  },
  {
    id: 'blog', title: 'Thoughts & Ideas', icon: 'pen', place: 'blog',
    hidden: true,   // off the page for now
    intro: 'Notes and writing.',
    items: [],
    empty: 'No posts yet.',
  },
];
