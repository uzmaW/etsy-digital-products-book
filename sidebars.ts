import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Part 1: Foundations',
      items: [
        'part-1-foundations/chapter-1',
        'part-1-foundations/chapter-2',
        'part-1-foundations/chapter-3',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Part 2: Creation & Preparation',
      items: [
        'part-2-creation/chapter-4',
        'part-2-creation/chapter-5',
        'part-2-creation/chapter-6',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Part 3: Launch & Marketing',
      items: [
        'part-3-marketing/chapter-7',
        'part-3-marketing/chapter-8',
        'part-3-marketing/chapter-9',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Part 4: Operations & Growth',
      items: [
        'part-4-operations/chapter-10',
        'part-4-operations/chapter-11',
      ],
      collapsed: false,
    },
  ],
};

export default sidebars;
