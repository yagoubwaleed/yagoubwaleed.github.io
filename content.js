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
export const GALLERY = [
  ['earthrise', 'Earthrise · Apollo 8, 1968'],
  ['neo', 'NEO, a humanoid robot at home in a kitchen · 1X'],
  ['athens', 'The School of Athens · Raphael, 1511'],
  ['spacewalk', 'An astronaut floats free in space · NASA'],
  ['launch', 'Space Shuttle Columbia lifts off · NASA, Kennedy Space Center'],
  ['wanderer', 'Wanderer above the Sea of Fog · Caspar David Friedrich, 1818'],
  ['seaside', 'A seaside town at dusk · photo by Nikita Pishchugin'],
  ['flight', 'First powered flight · Wright brothers, Kitty Hawk, 1903'],
  ['galileo', 'Sketches of the Moon · Galileo Galilei, 1609'],
  ['starry', 'The Starry Night · Vincent van Gogh, 1889'],
  ['orrery', 'A Philosopher Lecturing on the Orrery · Joseph Wright of Derby, c. 1766'],
  ['moon', 'Buzz Aldrin on the Moon · Apollo 11, 1969'],
  ['ywing', 'A Y-Wing from Star Wars · photo by Juan Lodola'],
  ['babel', 'The Tower of Babel · Pieter Bruegel the Elder, 1563'],
  ['cajal', 'Neurons of the cortex · Santiago Ramón y Cajal, c. 1899'],
  ['deepfield', 'Hubble Ultra Deep Field · Hubble Space Telescope, 2004'],
  ['nebula', 'A glowing nebula of gas and dust · NASA'],
  ['airpump', 'An Experiment on a Bird in the Air Pump · Joseph Wright of Derby, 1768'],
  ['flammarion', 'The Flammarion engraving · 1888'],
  ['temeraire', 'The Fighting Temeraire · J. M. W. Turner, 1839'],
  ['sunset', 'The sun setting over the sea · photo by Uliana Semenova'],
  ['copernicus', 'Planisphaerium Copernicanum · Andreas Cellarius, 1660'],
  ['solvay', 'Fifth Solvay Conference · Brussels, 1927'],
  ['pluto', 'Pluto, seen up close · NASA'],
  ['haeckel', 'Discomedusae · Ernst Haeckel, Art Forms in Nature, 1904'],
  ['socrates', 'The Death of Socrates · Jacques-Louis David, 1787'],
  ['tesla', "Tesla's laboratory · Colorado Springs, 1899"],
  ['clouds', 'The whole Earth\'s clouds laid flat over a world map · NASA'],
  ['anatomy', 'The Anatomy Lesson of Dr Nicolaes Tulp · Rembrandt, 1632'],
  ['darwin', '"I think" · Charles Darwin\'s first tree of life, 1837'],
  ['garden', 'The Garden of Earthly Delights · Hieronymus Bosch, c. 1500'],
  ['bluemarble', 'The Blue Marble · Apollo 17, 1972'],
  ['monet', 'Impression, Sunrise · Claude Monet, 1872'],
  ['pearl', 'Girl with a Pearl Earring · Johannes Vermeer, c. 1665'],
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
        <p>I'm very excited about making real-world reinforcement learning on pretrained robot policies
        dramatically more efficient. I think a big part of getting there is rethinking both how we pretrain these
        policies and how we subsequently optimize them. Pretraining should go beyond simply reproducing
        demonstrations, and instead produce policies whose behaviors are easy to explore, steer, and improve. At the
        same time, there's a lot left to figure out about how to make the most of limited real-world experience,
        particularly when it comes to exploration and credit assignment. I think making progress on both fronts
        could make adapting robots to new tasks lightning fast, which would be incredibly useful for deploying
        generalist robots in the real world.</p>
        <p>I don't love research statements like this, since they obscure how excited I am about pretty much
        everything else. I'm also really interested in dexterity, sensing, full-stack robotics, generative modeling
        for robotics, and much more. If you want someone to talk about any of it with, I'm always down to chat and
        learn, so reach out!</p>
        <p>I've also spent two summers as a software engineering intern at Amazon, and I've been a teaching
        assistant for UW's CSE 351.</p>`,
    },
  },
  {
    id: 'research', title: 'Research', icon: 'flask', place: 'research',
    intro: 'This is what I spend most of my waking hours on. Plenty more on the way, but for now, enjoy :)',
    items: [
      {
        id: 'learning-flows',
        title: 'Flow Pretraining',
        tagline: 'Regularization for efficient downstream steering',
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
        title: 'DSRL',
        tagline: 'Steering diffusion policies with latent space RL',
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
      {
        id: 'human-video',
        title: 'Robot Control from Human Video',
        tagline: 'Flow matching from human motion to robot actions',
        page: {
          meta: 'Project · Simulation',
          body: `
            <p>Flow matching usually starts from noise. I was curious what happens if you start from something
            more meaningful instead: if the source distribution is human video or keypoints, can you flow directly
            into the distribution of robot actions?</p>
            <p>I explored this in simulation over a few months, collecting humanoid teleoperation data as the
            starting point. It showed promising results but generalized poorly. With how fast I can iterate now,
            it's an idea I'd love to have pushed further.</p>
            <p>The bigger picture I had in mind: give a generative model like Nano Banana an image of a live scene,
            have it imagine a video of the task being done, then flow from that video to the actions that carry it
            out. A few months later NVIDIA released <a href="https://arxiv.org/abs/2602.15922">DreamZero</a>, which was a nice sign I'd picked a problem worth
            solving. Oh well, what could have been!</p>`,
        },
      },
    ],
  },
  {
    id: 'experience', title: 'Experience', icon: 'briefcase', place: 'experience',
    // one entry per role; add another company by copying an entry
    items: [
      {
        id: 'amazon',
        title: 'Amazon',
        tagline: 'Software Development Engineer Intern',
        summary: "Summers '25 and '26 · Seattle",
        page: {
          title: 'Amazon',
          meta: "Software Development Engineer Intern · Summers '25 and '26",
          facts: [
            ['Role', 'Software Development Engineer Intern'],
            ['Location', 'Seattle'],
            ['When', "Summers '25 and '26"],
          ],
          body: `
            <h3>2026: an agent for merchants</h3>
            <p>I designed, built, and released an agent that lets 100,000+ merchants query, create, and modify data
            on Amazon Supply Chain Services' core platform, which powers 150+ systems. It handles validation and
            security itself, so common support requests no longer need an account manager, product manager, or engineer.</p>
            <p>To ground its answers I built a self-updating vector knowledge base, which I released as a service other
            Amazon agents now use. I also built its debugging, tracing, and evaluation infrastructure, and an MCP server
            entry point for onboarding new tools.</p>
            <h3>2025: serial-number ingestion</h3>
            <p>I built the core ingestion API behind serial-number tracking for 140 million item enrollments. Moving to
            asynchronous streaming, parallel execution, and batching on AWS Lambda and DynamoDB cut ingestion from about
            four hours to twenty seconds.</p>`,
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
            <p>I taught weekly sections of about 30 students on C, assembly, computer architecture, memory management,
            debugging, processes, and concurrency, and I prepared and delivered a full course lecture.</p>
            <p>Outside of section I held 100+ tutoring and office-hour sessions, built Docker-based autograder
            environments, maintained course infrastructure, and mentored incoming TAs.</p>`,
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
            <p>I'm leaving out four years' worth of detail here, but this was my life all through high school.</p>
            <p>I had the opportunity to lead our FTC team, and we did very well without the external mentors and
            parent contributions many other teams rely on. I was lucky to lead a group of genuinely passionate people,
            who have gone on to do really impressive things with their lives. Through the competition I
            also got to work with and meet some incredible competitors, who I'm sure are doing impressive things too.</p>
            <p>In my senior year, two of my best friends and I had promised each other we'd do FRC together, so we
            did, and the team was just the three of us. In that one season we made it to the Silicon Valley Regional
            final (the video has about 8,000 views on YouTube) and went on to the World Championship. I made so many
            good memories that year.</p>
            <p>This is also where my love of teaching comes from. FTC was a great opportunity to do outreach: working
            with professional companies and organizations to put on thoughtful events that reached thousands of
            students in regions around the world. I'm still really interested in mentoring teams and students who
            are excited about robotics.</p>`,
        },
      },
    ],
  },
  {
    id: 'fun', title: 'Just for fun', icon: 'sparkle', place: 'fun',
    intro: "Things I like when I'm not training policies.",
    items: [
      {
        id: 'images',
        title: 'A few of my favorite images',
        page: {
          body: `<div class="image-grid">${GALLERY.map(([key, caption]) => `
            <figure><img src="img/gallery/${key}.jpg" alt="${caption.replace(/"/g, '&quot;')}" loading="lazy" /><figcaption>${caption}</figcaption></figure>`).join('')}
          </div>`,
        },
      },
    ],
  },
  {
    id: 'blog', title: 'Thoughts & Ideas', icon: 'pen', place: 'blog',
    intro: 'Notes and writing.',
    items: [],
    empty: 'No posts yet.',
  },
];
