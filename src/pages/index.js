import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const PAPER_URL = '/paper/whitepaper';

const stats = [
  {value: '~70%', label: 'of 2025 UCSB larcenies were bike thefts (167 of 239)'},
  {value: '29.3%', label: 'of surveyed students experienced bike theft or tampering'},
  {value: '66.7%', label: 'support visible surveillance cameras at major bike racks'},
  {value: '50.0%', label: 'of non-bike owners likely to use campus short-term checkout'},
];

const explorerTabs = [
  {
    id: 'problem',
    tabLabel: '01. The Problem',
    title: 'Persistent Theft & Declining Bike Commuting',
    subtitle: 'Section 3.0 • Campus Crime & Commuter Trends',
    summary:
      'Despite 7 miles of dedicated bike paths and 20,000+ racks, undergraduate bike commuting at UCSB dropped 18% since 2016 as theft, stripped components, and underreporting erode rider confidence.',
    points: [
      'UCSB recorded 167 reported bike thefts out of 239 total larcenies in 2025 (~70%).',
      'Only 37% of bike theft victims report incidents to police, leaving high-risk racks underrepresented in official records.',
      'In our survey (n = 41 valid), 10 students lost a whole bike and 2 had parts stripped—concentrated at residence hall and Isla Vista racks.',
    ],
    href: `${PAPER_URL}#problem`,
    cta: 'Read Problem Analysis →',
  },
  {
    id: 'rental',
    tabLabel: '02. Rental Program',
    title: 'University-Operated Short-Term Bike Checkout',
    subtitle: 'Section 4.2–4.5 • PERM/BARC Integrated Fleet',
    summary:
      'Modeled on the University of Arizona CAT Wheels program while avoiding HOPR’s private-sponsorship collapse, a UCSB-owned fleet gives students immediate, zero-upfront emergency and short-term mobility.',
    points: [
      'Free 24-hour emergency loans and hourly class/exam checkouts authenticated via UCSB PERM & Duo SSO.',
      'Nominal quarterly leases (e.g., $20/quarter) for lower-income students, seeded by refurbishing legally recovered abandoned bikes.',
      'Operated jointly by TPS and the A.S. Bike Shop, backed by student transportation fees, TGIF, and the UCSB Coastal Fund.',
    ],
    href: `${PAPER_URL}#rental-program`,
    cta: 'Explore Rental Proposal →',
  },
  {
    id: 'infrastructure',
    tabLabel: '03. Racks & Lighting',
    title: 'Targeted Parking Infrastructure Modernization',
    subtitle: 'Section 4.6 • High-Density & Frame-Securing Racks',
    summary:
      'Upgrading overcrowded residence hall and academic bike lots directly addresses physical theft vulnerabilities and student-identified parking bottlenecks.',
    points: [
      '46.2% of surveyed students (n = 39) prioritized higher rack density to cut peak-hour overcrowding.',
      '35.9% favored redesigned racks with integrated locking bars that secure both frame and wheels with a U-lock.',
      '23.1% supported enclosed, badge-access bike cages at hubs like the Library and Isla Vista transition points, paired with better nighttime lighting (20.5%).',
    ],
    href: `${PAPER_URL}#parking-infrastructure`,
    cta: 'View Infrastructure Plan →',
  },
  {
    id: 'surveillance',
    tabLabel: '04. Surveillance',
    title: 'Privacy-Governed Bike Rack Surveillance',
    subtitle: 'Section 4.7 • 6–12 Month Targeted Rollout',
    summary:
      'Two-thirds of surveyed students (66.7%, mean 3.86/5.0) support visible surveillance cameras overlooking major bike racks when paired with transparent privacy rules.',
    points: [
      'Scoped placement focused strictly on public bike racks and high-risk commuter corridors, avoiding residential interiors.',
      'Clear automatic retention limits and restricted UCPD access tied only to formal theft or safety investigations.',
      'Paired with streamlined digital theft reporting so UCSB can map real-time hotspots accurately.',
    ],
    href: `${PAPER_URL}#surveillance`,
    cta: 'Read Governance Framework →',
  },
];

const highlights = [
  {
    num: '01.',
    title: 'Theft Prevalence & Campus Hotspots',
    description:
      'Survey breakdown of whole-bike vs. component thefts (29.3% affected) and where incidents cluster across residence halls and Isla Vista.',
    tags: ['n = 41 Survey', 'Hotspot Mapping', 'Figure 1'],
    href: `${PAPER_URL}#theft-extent`,
  },
  {
    num: '02.',
    title: 'Short-Term Checkout Demand Split',
    description:
      'Cross-tabulation showing 50.0% of students without a personal bike are likely to use a PERM/BARC checkout system, versus 23.8% of current owners.',
    tags: ['PERM / BARC', 'Access Equity', 'Figure 2'],
    href: `${PAPER_URL}#rental-program`,
  },
  {
    num: '03.',
    title: 'Physical Security Priorities',
    description:
      'Student rankings across five physical interventions—led by higher rack density (46.2%) and integrated locking racks (35.9%).',
    tags: ['Infrastructure', 'UC Davis & UBC Models', 'Figure 3'],
    href: `${PAPER_URL}#parking-infrastructure`,
  },
  {
    num: '04.',
    title: 'Surveillance Support & Roadmap',
    description:
      'Full 5-point Likert distribution of camera support (mean 3.86/5.0) plus a phased 6-month pilot and 6–12 month campus rollout plan.',
    tags: ['66.7% Support', 'Privacy Policy', 'Figure 4'],
    href: `${PAPER_URL}#surveillance`,
  },
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const [activeTab, setActiveTab] = useState(explorerTabs[0].id);
  const currentTab = explorerTabs.find((t) => t.id === activeTab) || explorerTabs[0];

  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <main className={styles.wrapper}>
        {/* HERO SECTION */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>
              IV SOLUTIONS • UC SANTA BARBARA • WHITE PAPER
            </span>
            <h1 className={styles.heroTitle}>
              Strengthening Campus Micromobility at{' '}
              <span className={styles.accentText}>UC Santa Barbara</span>
            </h1>
            <p className={styles.heroSubtitle}>
              An evidence-based technical proposal addressing bicycle theft,
              parking security gaps, and affordable short-term transportation
              access across UCSB and Isla Vista.
            </p>

            <div className={styles.heroActions}>
              <Link to={PAPER_URL} className={styles.primaryBtn}>
                Read the Full White Paper →
              </Link>
              <Link to={`${PAPER_URL}#survey-appendix`} className={styles.secondaryBtn}>
                View Survey Data
              </Link>
            </div>

            <div className={styles.authorStrip}>
              <span><strong>[Author 1 Name]</strong> · IV Solutions</span>
              <span><strong>[Author 2 Name]</strong> · IV Solutions</span>
              <span><strong>[Author 3 Name]</strong> · IV Solutions</span>
              <span><strong>[Author 4 Name]</strong> · IV Solutions</span>
            </div>
          </div>

          {/* METRIC CARDS */}
          <div className={styles.statsGrid}>
            {stats.map((item) => (
              <div key={item.value} className={styles.statCard}>
                <div className={styles.statValue}>{item.value}</div>
                <div className={styles.statLabel}>{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* INTERACTIVE TABBED EXPLORER */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>INTERACTIVE OVERVIEW</span>
            <h2 className={styles.sectionTitle}>Explore the Proposal</h2>
            <p className={styles.sectionDesc}>
              Select a pillar below to preview key findings, institutional
              precedents, and implementation steps before diving into the full paper.
            </p>
          </div>

          <div className={styles.explorerLayout}>
            <div className={styles.tabList} role="tablist" aria-label="Proposal pillars">
              {explorerTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`${styles.tabButton} ${
                    activeTab === tab.id ? styles.tabButtonActive : ''
                  }`}>
                  {tab.tabLabel}
                </button>
              ))}
            </div>

            <div className={styles.tabPanel} role="tabpanel">
              <div className={styles.panelMeta}>{currentTab.subtitle}</div>
              <h3 className={styles.panelTitle}>{currentTab.title}</h3>
              <p className={styles.panelSummary}>{currentTab.summary}</p>
              <ul className={styles.panelList}>
                {currentTab.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <Link to={currentTab.href} className={styles.panelLink}>
                {currentTab.cta}
              </Link>
            </div>
          </div>
        </section>

        {/* NUMBERED EVIDENCE CARDS */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionKicker}>DATA & VISUALIZATIONS</span>
            <h2 className={styles.sectionTitle}>Key Survey Evidence</h2>
            <p className={styles.sectionDesc}>
              Jump directly to any data visualization or analysis section in the white paper.
            </p>
          </div>

          <div className={styles.cardsGrid}>
            {highlights.map((card) => (
              <Link key={card.num} to={card.href} className={styles.featureCard}>
                <div className={styles.cardNumber}>{card.num}</div>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>{card.description}</p>
                <div className={styles.tagRow}>
                  {card.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* BOTTOM CALLOUT BANNER */}
        <section className={styles.ctaBanner}>
          <div>
            <h2 className={styles.ctaTitle}>Ready to review the full implementation roadmap?</h2>
            <p className={styles.ctaText}>
              Read the complete white paper with collapsible section navigation,
              four survey charts, summary tables, and IEEE-formatted references.
            </p>
          </div>
          <Link to={`${PAPER_URL}#conclusion`} className={styles.ctaBtn}>
            Jump to Roadmap →
          </Link>
        </section>
      </main>
    </Layout>
  );
}
