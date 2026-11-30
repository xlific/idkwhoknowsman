// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/whitepaper';

/**
 * Interactive Google Docs-style left sidebar with collapsible section groups.
 * Clicking a section header expands or collapses its subsections, and each
 * link jumps directly to its matching {#anchor} in docs/whitepaper.md.
 */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'whitepaper',
      label: 'Strengthening Campus Micromobility at UCSB',
      className: 'sidebar-paper-title',
    },
    {
      type: 'html',
      value: '<div class="sidebar-contents-label">Document Outline</div>',
      defaultStyle: true,
    },
    {
      type: 'link',
      label: '1.0 Abstract',
      href: `${PAPER}#abstract`,
    },
    {
      type: 'link',
      label: '2.0 Introduction',
      href: `${PAPER}#introduction`,
    },
    {
      type: 'category',
      label: '3.0 Problem: Security & Access',
      collapsible: true,
      collapsed: true,
      items: [
        {
          type: 'link',
          label: '3.1 Extent of Bicycle Theft & Use',
          href: `${PAPER}#theft-extent`,
        },
        {
          type: 'link',
          label: '3.2 Mental & Emotional Well-Being',
          href: `${PAPER}#mental-health`,
        },
        {
          type: 'link',
          label: '3.3 Financial Barriers & Access',
          href: `${PAPER}#financial-barriers`,
        },
        {
          type: 'link',
          label: '3.4 Security Measure Limitations',
          href: `${PAPER}#security-limitations`,
        },
        {
          type: 'link',
          label: '3.5 Underreporting & Data Gaps',
          href: `${PAPER}#underreporting`,
        },
        {
          type: 'link',
          label: '3.6 Survey Methodology & Limitations',
          href: `${PAPER}#survey-methodology`,
        },
      ],
    },
    {
      type: 'category',
      label: '4.0 Proposed Improvements',
      collapsible: true,
      collapsed: true,
      items: [
        {
          type: 'link',
          label: '4.1 Overview of Proposal',
          href: `${PAPER}#proposal-overview`,
        },
        {
          type: 'link',
          label: '4.2 Short-Term Bike Rental Program',
          href: `${PAPER}#rental-program`,
        },
        {
          type: 'link',
          label: '4.3 Precedent: UA CAT Wheels',
          href: `${PAPER}#cat-wheels`,
        },
        {
          type: 'link',
          label: '4.4 Lessons from HOPR Bike Share',
          href: `${PAPER}#hopr-lessons`,
        },
        {
          type: 'link',
          label: '4.5 Implementation & Feasibility',
          href: `${PAPER}#implementation`,
        },
        {
          type: 'link',
          label: '4.6 Parking Infrastructure Upgrades',
          href: `${PAPER}#parking-infrastructure`,
        },
        {
          type: 'link',
          label: '4.7 Governed Parking Surveillance',
          href: `${PAPER}#surveillance`,
        },
        {
          type: 'link',
          label: '4.8 Integrated System Strategy',
          href: `${PAPER}#integration`,
        },
      ],
    },
    {
      type: 'link',
      label: '5.0 Conclusion & Next Steps',
      href: `${PAPER}#conclusion`,
    },
    {
      type: 'category',
      label: '6.0 Appendix',
      collapsible: true,
      collapsed: true,
      className: 'sidebar-contents-minor',
      items: [
        {
          type: 'link',
          label: '6.1 Survey Summary Data',
          href: `${PAPER}#survey-appendix`,
        },
        {
          type: 'link',
          label: '6.2 Team Division of Work',
          href: `${PAPER}#division-of-work`,
        },
      ],
    },
    {
      type: 'link',
      label: 'References',
      href: `${PAPER}#references`,
      className: 'sidebar-contents-minor',
    },
  ],
};

export default sidebars;
