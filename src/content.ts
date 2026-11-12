export const slugs = ['feedback', 'design', 'teamwork', 'about', 'contact'] as const;
export type Slug = (typeof slugs)[number];

export const company = {
  name: 'Greenlight-IT',
  street: 'Postulaatguldenhof 22',
  postalCode: '3541 GC',
  locality: 'Utrecht',
  kvk: '60942819',
  person: 'Cirilo Wortel',
  email: 'info@greenlight-it.nl',
  linkedin: 'https://nl.linkedin.com/in/cirilowortel/',
};

export type PageImg = 'feedback' | 'design' | 'teams' | 'portrait';
type Page = { title: string; description: string; tagline?: string; lead?: string; sections: { h?: string; p?: string[]; ul?: string[] }[] };

export const ui = {
    nav: { feedback: 'Accelerate Feedback', design: 'Accelerate Design', teamwork: 'Accelerate Teamwork', about: 'About', contact: 'Contact' },
    skip: 'Skip to content',
    tagline: 'Software Quality Engineering',
    description: 'Greenlight-IT helps organisations move from traditional testing to Software Quality Engineering through consultancy, coaching, training and audits.',
    getInTouch: 'Get in touch',
    form: {
      intro: 'Please fill out the form and we will get back to you as soon as possible:',
      name: 'Name', email: 'Email', phone: 'Telephone number', subject: 'Subject', message: 'Message',
      required: '(required)', send: 'Send', sending: 'Sending…',
      ok: 'Your message was sent successfully. Thanks.',
      fail: 'Failed to send your message. Please try again later or email us directly.',
    },
    contactLabels: { founder: 'Founder and Principal Consultant', kvk: 'KVK' },
} as const;

export const home: { title: string; paras: string[]; cards: { slug: Slug; text: string }[] } = {
    title: 'Greenlight-IT',
    paras: [
      'Greenlight-IT envisions a world where testing is no longer treated as a second class citizen and where quality is the cherry on the pie of a smooth and effective delivery process. We have witnessed that testing can be the cornerstone of successful software development and we firmly believe that testing, when done right, is the lubricant for continuous delivery and continuous deployment.',
      'Greenlight-IT helps organisations to transition from traditional testing to true Software Quality Engineering. We do not believe in the role of an individual tester; we do believe in testing as an extremely important skill that is indispensable in any successful team. We help testers and teams experience what it means to have testing embedded in the software development and requirements process.',
      "Any team or organisation can benefit, whether through small steps or radical changes; it is always a good moment to embrace change and improve your process. Through consultancy, coaching, training and audits Greenlight-IT helps identify and realise improvements that bring you one step closer to your goals. We live and breathe change and don't mind getting our hands dirty in the process.",
    ],
    cards: [
      { slug: 'design', text: 'Effective requirements that drive development and testing.' },
      { slug: 'feedback', text: 'Test automation that gives continuous, trustworthy feedback.' },
      { slug: 'teamwork', text: 'Multidisciplinary teams that share ownership of quality.' },
    ],
};

export const pages: Record<Exclude<Slug, 'contact'>, Page & { img?: PageImg }> = {
    feedback: {
      title: 'Effective Test Automation',
      description: 'Effective test automation for Agile teams: fast, reliable feedback, readable tests and an architecture ready for continuous delivery.',
      img: 'feedback',
      sections: [
        { p: [
          'Agile software development calls for a different approach to automated testing. In Agile projects multidisciplinary teams commit themselves to continuously deliver high quality, working software. This short cyclic delivery demands continuous trust in the quality of a product. Trust can only exist when there is continuous insight into the status of the product. At any given moment the (side)effects of changing or adding functionality must be visible in order to retain this trust.',
          'In this setting automated testing is the key element for providing continuous feedback. Test automation lets the team perform at high speed with confidence. When done right, unexpected behaviour is quickly detected and test execution keeps up with the pace of the team. Modern test automation frameworks help teams to get this in place.',
          'When doing BDD (Behaviour Driven Development) or ATDD (Acceptance Test Driven Development) automated functional tests are created even before development has started. This approach allows teams to go as far as documenting the system in one go, often referred to as Living Documentation or Executable Specifications.',
        ] },
        { h: 'Guidelines for choosing a test automation tool', p: ['When working in an Agile environment automation is of vital importance to keep up with the pace of the project; relying only on manual testing is not an option.'], ul: [
          'Automation must be possible within the multidisciplinary team; no external expertise should be required to create or maintain tests.',
          'A test tool should be flexible, making it easy to respond to change in terms of environment, data and technical constraints.',
          'Creating automated tests should be relatively simple and intuitive.',
          'Tests should be readable and understandable (for anybody). Documenting and formatting tests in unambiguous and ubiquitous language supports this.',
          'Tests should be easily accessible and interchangeable between team members and preferably also for other stakeholders. Anyone in the team should be capable of adding, viewing and running tests.',
          'Test execution should be fast and reliable, since fast feedback is the main objective.',
        ] },
        { h: 'Get it done', p: ['Greenlight-IT can help to more effectively set up and maintain test automation and to improve and expand its overall usage, by:'], ul: [
          'Improving the quality, reliability and speed of automated tests, in order to reduce runtime and simplify fault analysis.',
          'Improving the readability of tests and reporting capabilities, making interpretation easy and allowing tests to be used as the knowledge base of the system.',
          'Improving the test automation architecture, creating an infrastructure suitable for Continuous Integration, Continuous Delivery and ultimately Continuous Deployment.',
        ] },
        { p: ['Test automation can only be successful when it is the result of a strong process and great teamwork. Besides helping to get test automation to a higher level, Greenlight-IT can improve the feedback cycle in all other stages of a project, by:'], ul: [
          'Improving the underlying process, enabling teams to create effective test automation.',
          'Improving communication, so that requirements are understood and validated early, removing bugs before anything is even built.',
        ] },
      ],
    },
    design: {
      title: 'Effective Requirements',
      description: 'Effective requirements through Impact Mapping, Specification by Example, BDD and ATDD, so teams build the right thing with little rework.',
      img: 'design',
      sections: [
        { p: [
          "A team can only give commitment and be effective when a common understanding about the intention of a requirement is reached. Requirements can only be implemented successfully when they are, in Agile terminology, 'ready': complete and clear to all parties involved. Getting requirements 'ready' cannot be done in solitude; it is performed by the entire delivery team. At the minimum it must involve a delegation of the team, bringing test, development and business perspectives.",
          'A team needs to fully understand the intent of a feature and the underlying need for that feature, in order to truly implement a business request. Breaking down feature requests into viable executable units, for instance user stories, makes it possible to plan and determine scope. Describing user stories with clear and self-explanatory examples leaves no doubt about the scope and the intended goal, which is essential for successful software development.',
          "Techniques like Impact Mapping, Specification by Example, BDD (Behaviour Driven Development) and ATDD (Acceptance Test Driven Development) help to create meaningful requirements with clear and measurable acceptance criteria. Knowing when a feature is truly 'done', and exactly what is in scope and what is out, allows teams to build the right thing, with little to no rework, resulting in maximum value and great customer satisfaction.",
          'Effective requirements drive development, drive testing and form the basis for the documentation of the system. When done right, requirements largely determine the overall quality of the system. With automated tests the requirements can form the living documentation of the system, continuously validating that it remains of high quality.',
        ] },
        { h: 'Get it done', p: ['Greenlight-IT offers training, consultancy and guidance to help you accelerate your design phase and to create effective requirements.'] },
      ],
    },
    teamwork: {
      title: 'Effective Development',
      description: 'Helping multidisciplinary Agile teams share ownership of quality, share knowledge and build a culture of continuous improvement.',
      img: 'teams',
      sections: [
        { p: [
          'In Agile software development it is essential that all disciplines work together and cooperation is maximised. Obstacles of an environmental, cultural or organisational nature should be identified and eliminated. Teams should be able to work independently with maximum autonomy and a strong focus on delivering business value in the most efficient way.',
          'Multidisciplinary teams are not bound to roles and share the responsibility for all required expertise. This does not imply that everybody is good at everything, but a balanced team has all the expertise needed to do the job. People are experts in their own field and knowledgeable in a wide range of disciplines. Cross-functional teams take shared ownership of the quality and efficiency of the team.',
          'A continuous focus on improvement is required to maintain a sustainable pace. To operate in team flow, box thinking should be banned and roles should be eliminated. Transparency, commitment and trust are key to successful teamwork. Successful teamwork relies on qualified people, shared responsibilities and good communication, which naturally leads to more job satisfaction, higher efficiency and higher quality output.',
        ] },
        { h: 'Get it done', p: [
          'Greenlight-IT can help teams to share knowledge more effectively and to improve and indulge craftsmanship. We can help to implement and refine the Agile practices that are required for successful Agile software development.',
          'Greenlight-IT can help to introduce a system of continuous improvement that contributes to higher quality and productivity with maximum team efficiency and satisfaction.',
        ] },
      ],
    },
    about: {
      title: 'Cirilo Wortel',
      description: 'Cirilo Wortel, founder of Greenlight-IT: independent Agile and DevOps consultant with nearly 30 years in IT, specialising in test automation and CI/CD.',
      tagline: 'IT and QA strategy and improvement',
      lead: 'Founder and Principal Consultant',
      img: 'portrait',
      sections: [
        { p: [
          "I'm an independent Agile and DevOps consultant with nearly 30 years in IT, including close to 20 years in Agile software development.",
          "Bottom-up, I lead by example — demonstrating Agile ways of working, building quality in, and hands-on test automation. Top-down, I coach teams and organisations strategically through Agile, DevOps, and CI/CD adoption. I'm typically brought in when testing has become a bottleneck, quality is slipping, or delivery has slowed down — I help fix both the process and the people side of things.",
          'My experience spans banking, insurance, government, aviation, logistics and more.',
        ] },
        { h: 'Expertise', ul: [
          'Agile/DevOps transformation coaching and consulting — hands-on and strategic, from team to organisation level',
          'Hands-on test automation across .NET, Java, JavaScript/TypeScript, PHP',
          'CI/CD strategy and implementation',
          'Business-value collaboration techniques: BDD, Specification by Example, Impact Mapping, Event Storming, Story Mapping',
          'Objective quality assessments',
          'Agile and quality-awareness training, coaching, and workshop delivery',
          'Professional Scrum Product Owner (PSPO), Certified Scrum Master (CSM)',
          'Community & industry contributions: Founder, Federation of Agile Testers (FAT-NL); co-developer of the Agile Testing Masterclass with Janet Gregory; trainer for the Agile Testing Fellowship; international conference speaker',
        ] },
        { h: 'Experience', ul: [
          'Coöperatie DELA, Quality Consultant/DevOps Engineer (2023–present): test automation engineer and quality lead for the MS Dynamics Relationship Management team. Rebuilt an unreliable test suite into a pipeline-based one, cutting full regression time from 10 hours to 15 minutes, and introduced a DevOps mindset and a unified QA process.',
          'Greenlight-IT, Owner and Principal Consultant (2014–present): independent consultant combining Agile/DevOps coaching and training with hands-on work for clients across many sectors.',
          "LeasePlan, QA Manager & Strategy Advisor (2021–2023): defined the QA strategy for the global NGDA programme covering 30+ entities, and rolled out QA practices across 40 teams working in .NET/Java, SAP, Salesforce and other stacks.",
          'Belastingdienst, Senior Quality and Agile Coach (2020–2021): helped the Surcharges (Toeslagen) department improve delivery quality and throughput through cross-discipline collaboration, sharper specifications and DevOps awareness.',
          'Transavia, Senior Agile Coach (2019–2020): supported the shift to a business-oriented IT organisation focused on end-to-end value delivery, coached three DevOps teams and mentored internal Agile Coaches.',
          'Rabobank, Agile/DevOps Coach (2017–2019): coached cross-disciplinary teams in the Mortgages department and the Service & Management tribe, guiding the move to multidisciplinary business-IT teams.',
          'TMG Media Group, QA Specialist (2017): improved QA processes and testing standards for the Telegraaf 2.0 website.',
          "ING Nederland, QA/Agile Coach & Trainer (2015–2017): helped build ING's company-wide Reliability Programme, with testing policy, training and e-learning for about 400 DevOps teams.",
          'VNU Media, Agile Testing Consultant (2014–2015): introduced test and requirements processes in a continuous-deployment environment.',
          'ING Nederland, Agile Test Consultant (2012–2014) and Rabobank Private Banking, Agile Testing and Test Automation Consultant (2011–2012).',
          "Xebia, Senior Test Consultant (2007–2014): shaped Xebia's company-wide Agile test strategy and delivered test leadership, training and automation for clients including ING Private Banking, Rabobank, ProRail, NS and Vergelijk.nl, and helped establish Xebia's Test Automation business unit.",
          'Earlier: Atos Origin (2005–2007), ACI Worldwide (2000–2004) and Chipper (1997–2000), in test consultancy, software engineering and testing.',
        ] },
      ],
    },
};
