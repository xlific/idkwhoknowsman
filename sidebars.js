// @ts-check

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const PAPER = '/paper/whitepaper';

/**
 * Manually built so the left rail doubles as the paper's own table of
 * contents, instead of a doc-nav sidebar on the left plus a separate
 * on-page TOC on the right.
 *
 * Each link's #anchor must match the {#anchor} at the end of a heading
 * in docs/whitepaper.md. If you rename a heading's anchor, change it here too.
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
      value: '<div class="sidebar-contents-label">Contents</div>',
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
      type: 'link',
      label: '3.0 Problem: Security & Access',
      href: `${PAPER}#problem`,
    },
    {
      type: 'link',
      label: '4.0 Proposed Improvements',
      href: `${PAPER}#proposal`,
    },
    {
      type: 'link',
      label: '5.0 Conclusion & Next Steps',
      href: `${PAPER}#conclusion`,
    },
    {
      type: 'link',
      label: '6.0 Appendix',
      href: `${PAPER}#appendix`,
      className: 'sidebar-contents-minor',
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
