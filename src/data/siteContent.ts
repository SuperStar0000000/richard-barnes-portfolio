export const siteContent = {
  name: 'Richard Barnes',
  location: 'Dhaka',
  roles: ['Full-Stack Developer', 'React Specialist', 'Freelance Engineer'],
  logoLight: '/images/logo-light.png',
  logoDark: '/images/logo-dark.png',
  nav: [
    { href: '#top', label: 'Home' },
    { href: '#section-about', label: 'About' },
    { href: '#section-services', label: 'Services' },
    { href: '#section-portfolio', label: 'Portfolio' },
    { href: '#section-experiences', label: 'Experience' },
    { href: '#section-contact', label: 'Contact' },
  ],
  hero: {
    eyebrow: 'Freelance Developer · Banani, Dhaka',
    ctaLabel: 'View My Work',
    ctaHref: '#section-portfolio',
  },
  about: {
    eyebrow: 'About Me',
    title: 'Building Reliable Products For Growing Teams',
    bio: "I'm Richard Barnes, a freelance full-stack developer based in Banani, Dhaka. I help startups and small businesses ship clean websites, dashboards, and client portals that clients actually use. Most of my work is remote with international teams, with steady delivery around a focused monthly retainer model. If you need someone who communicates clearly, ships on schedule, and keeps the codebase maintainable — let's talk.",
    skills: [
      { name: 'React & Next.js', value: 92 },
      { name: 'TypeScript', value: 88 },
      { name: 'Node.js & APIs', value: 85 },
      { name: 'UI Implementation', value: 90 },
      { name: 'WordPress / CMS', value: 78 },
      { name: 'Performance & SEO', value: 82 },
    ],
  },
  services: {
    eyebrow: 'My Services',
    title: 'Available For Freelance Projects',
    items: [
      {
        icon: 'icon_pencil-edit',
        title: 'Web Development',
        description:
          'Custom marketing sites and product pages built with React, Next.js, or WordPress — fast, responsive, and easy to update.',
      },
      {
        icon: 'icon_laptop',
        title: 'Web Applications',
        description:
          'Dashboards, booking systems, and internal tools with clean UI, solid authentication, and maintainable backend APIs.',
      },
      {
        icon: 'icon_cart_alt',
        title: 'E-Commerce',
        description:
          'Online stores and payment-ready flows for local and international sellers, including inventory and order management basics.',
      },
      {
        icon: 'icon_phone',
        title: 'Mobile-Ready UI',
        description:
          'Interfaces that feel native on phones and tablets, with careful layout, touch targets, and performance on slower networks.',
      },
      {
        icon: 'icon_cloud_alt',
        title: 'API & Integration',
        description:
          'REST/GraphQL APIs, third-party services, CRM hooks, and payment gateways wired cleanly into your product.',
      },
      {
        icon: 'icon_search',
        title: 'Support & Retention',
        description:
          'Ongoing fixes, feature work, and retainer support so your site stays secure, updated, and aligned with business goals.',
      },
    ],
  },
  portfolio: {
    eyebrow: 'Portfolio',
    title: 'Selected Client Work',
    filters: [
      { id: '*', label: 'all projects' },
      { id: 'website', label: 'website' },
      { id: 'webapp', label: 'web app' },
      { id: 'ecommerce', label: 'e-commerce' },
      { id: 'mobile', label: 'mobile ui' },
    ],
    items: [
      {
        id: '1',
        name: 'Northwind Analytics Dashboard',
        image: '/images/portfolio/pf (1).jpg',
        categories: ['webapp', 'website'],
      },
      {
        id: '2',
        name: 'Banani Bistro Ordering Site',
        image: '/images/portfolio/pf (2).jpg',
        categories: ['ecommerce', 'mobile'],
      },
      {
        id: '3',
        name: 'Atlas Hiring Portal',
        image: '/images/portfolio/pf (3).jpg',
        categories: ['webapp'],
      },
      {
        id: '4',
        name: 'GreenCart Storefront',
        image: '/images/portfolio/pf (4).jpg',
        categories: ['ecommerce', 'mobile', 'website'],
      },
      {
        id: '5',
        name: 'Pulse Fitness Booking App',
        image: '/images/portfolio/pf (5).jpg',
        categories: ['mobile', 'webapp'],
      },
      {
        id: '6',
        name: 'Studio Lane Agency Site',
        image: '/images/portfolio/pf (6).jpg',
        categories: ['website', 'mobile'],
      },
    ],
  },
  experiences: {
    work: [
      {
        period: '2021 — Present',
        title: 'Freelance Full-Stack Developer',
        description:
          'Independent contractor based in Banani, Dhaka. Deliver websites, SaaS interfaces, and retainers for clients in Bangladesh, the UK, and the US. Typical monthly engagement around product maintenance plus feature delivery.',
      },
      {
        period: '2019 — 2021',
        title: 'Frontend Developer · Dhaka product startups',
        description:
          'Built React interfaces for local startups and digital agencies in Dhaka. Owned component libraries, responsive layouts, and handoff from Figma to production code.',
      },
      {
        period: '2017 — 2019',
        title: 'Junior Web Developer · Dhaka digital studio',
        description:
          'Started with WordPress and jQuery sites, then moved into modern JavaScript stacks. Learned client communication, deadlines, and shipping under real business constraints.',
      },
    ],
    education: [
      {
        period: '2017',
        title: 'B.Sc. in Computer Science · BRAC University',
        description:
          'Focused on software engineering, databases, and web systems. Capstone project: a campus resource booking web app with role-based access.',
      },
      {
        period: '2018 — 2020',
        title: 'Professional certifications & continuous learning',
        description:
          'Completed practical tracks in React, Node.js, and cloud fundamentals. Keep skills current through client work and targeted courses rather than theory alone.',
      },
      {
        period: 'Ongoing',
        title: 'Open-source & side products',
        description:
          'Maintain small open-source utilities and personal experiments in TypeScript to stay sharp between client projects.',
      },
    ],
  },
  testimonials: {
    eyebrow: 'Testimonials',
    title: 'What Clients Say',
    items: [
      {
        name: 'Nadia Rahman · Founder, GreenCart BD',
        image: '/images/people/1.jpg',
        quote:
          '"Richard rebuilt our storefront in six weeks and stayed on for retainer support. Clear updates, realistic timelines, and the site finally loads well on mobile data."',
      },
      {
        name: 'James Whitfield · Product Lead, UK SaaS',
        image: '/images/people/2.jpg',
        quote:
          '"We needed a dependable remote engineer in our timezone overlap. Richard shipped dashboard features every sprint without drama — exactly what a small product team needs."',
      },
      {
        name: 'Farhana Ahmed · Marketing Director, Studio Lane',
        image: '/images/people/3.jpg',
        quote:
          '"Our agency site looked dated and slow. Richard modernized the stack, improved Core Web Vitals, and made content edits painless for our team."',
      },
      {
        name: 'Omar Hassan · Ops Manager, Pulse Fitness',
        image: '/images/people/4.jpg',
        quote:
          '"The booking UI Richard built cut our front-desk calls significantly. He listened, proposed simpler flows, and delivered something our staff actually enjoys using."',
      },
    ],
  },
  funFacts: [
    { value: 6, label: 'Years Freelancing' },
    { value: 90, label: 'Projects Delivered' },
    { value: 45, label: 'Happy Clients' },
    { value: 12, label: 'Countries Served' },
  ],
  contact: {
    eyebrow: 'Have a Project?',
    title: 'Contact Me Now',
    phone: '+880 1712-458920',
    addressLines: [
      'Ahsan Tower',
      '56, Kemal Ataturk Avenue, Banani',
      'Dhaka, Bangladesh-1213',
    ],
    email: 'RichardBarnes843@outlook.com',
  },
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Ahsan+Tower,+56+Kemal+Ataturk+Avenue,+Banani,+Dhaka+1213&hl=en&z=16&output=embed',
  footer: {
    copyright: '© 2026 Richard Barnes — Freelance Developer, Dhaka',
  },
} as const;
