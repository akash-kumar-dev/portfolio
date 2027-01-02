import type { ImageMetadata } from 'astro';
import pairExtraordinaire from '../assets/badges/pair-extraordinaire.png';
import pullShark from '../assets/badges/pull-shark.png';
import quickdraw from '../assets/badges/quickdraw.png';
import yolo from '../assets/badges/yolo.png';
import codemod from '../assets/codemod.png';
import litellm from '../assets/litellm.png';
import webpack from '../assets/webpack.png';

export const site = {
  name: 'Akash Kumar',
  role: 'AI Engineer 1',
  bio: [
    'I love building things and playing with AI. Sometimes it even listens to me.',
    'I get curious about everything. So far that means cybersecurity, web3, and trading meme coins with more risk than I should.',
  ],
  description: 'AI Engineer. I love building things and playing with AI.',
  github: 'akash-kumar-dev',
  email: 'akashkumar.dev00@gmail.com',
  // Web3Forms key for the message form. It is made to be public: it can only send messages to your inbox.
  formKey: 'f3fbb1f0-356a-4296-b4a1-0877bd959611',
};

export const links = [
  { label: 'GitHub', url: 'https://github.com/akash-kumar-dev' },
  { label: 'X', url: 'https://x.com/akash_kumar_dev' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/akashkumar-dev' },
];

// From github.com/akash-kumar-dev?tab=achievements. Update this when you earn a new one.
export const badges: { name: string; text: string; image: ImageMetadata; times?: number }[] = [
  { name: 'Pull Shark', text: 'Opened pull requests that got merged', image: pullShark, times: 3 },
  { name: 'YOLO', text: 'Merged a pull request without a review', image: yolo },
  { name: 'Quickdraw', text: 'Closed an issue or pull request within 5 minutes', image: quickdraw },
  { name: 'Pair Extraordinaire', text: 'Wrote merged code together with someone', image: pairExtraordinaire },
];

export interface PullRequest {
  title: string;
  repo: string;
  number: number;
  merged: string;
  added: number;
  removed: number;
  logo: ImageMetadata;
}

export const pullRequests: PullRequest[] = [
  {
    title: 'Fix image generation failing on valid Black Forest Labs URLs',
    repo: 'BerriAI/litellm',
    number: 28697,
    merged: '2026-06-01',
    added: 134,
    removed: 42,
    logo: litellm,
  },
  {
    title: 'Rework the JSON imports codemod and its tests',
    repo: 'codemod/commons',
    number: 64,
    merged: '2025-04-22',
    added: 117,
    removed: 222,
    logo: codemod,
  },
  {
    title: 'Add codemods to the webpack 5 migration guide',
    repo: 'webpack/webpack.js.org',
    number: 7388,
    merged: '2025-03-15',
    added: 46,
    removed: 0,
    logo: webpack,
  },
  {
    title: 'Add codemods that move a project from webpack 4 to 5',
    repo: 'codemod/codemod',
    number: 1317,
    merged: '2024-09-20',
    added: 1178,
    removed: 0,
    logo: codemod,
  },
];

export const browseping = {
  name: 'BrowsePing',
  text: 'See where your browsing time goes',
  url: 'https://browseping.com',
};

// Newest first. The first one is shown as the current one.
export const timeline: { when: string; title: string; text: string }[] = [
  {
    when: 'Jul 2026',
    title: 'Spike AI',
    text: 'AI Engineer 1',
  },
  {
    when: 'Jan 2026',
    title: 'Spike AI',
    text: 'AI Engineer Intern',
  },
  {
    when: '2025',
    title: 'Claw Legaltech',
    text: 'Backend Engineer Intern',
  },
  {
    when: '2024',
    title: 'Codemod Kickstart',
    text: 'One of 25 people selected from 1,200+ applicants',
  },
  {
    when: '2024',
    title: "Code4GovTech, DMP'24",
    text: 'Selected from 2,600+ proposals for the Dedicated Mentoring Program by Samagra Governance. Built dashboards for NISE, a skills platform by a2i Bangladesh.',
  },
  {
    when: '2022 to 2026',
    title: 'NIT Uttarakhand',
    text: 'BTech in Electrical and Electronics Engineering',
  },
];
