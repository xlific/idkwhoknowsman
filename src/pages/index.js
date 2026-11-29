import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';
import Admonition from '@theme/Admonition';

const PAPER_URL = '/paper/whitepaper';

const takeaways = [
  'Bicycle thefts accounted for roughly 70% of reported larceny offenses at UCSB in 2025, while undergraduate bike commuting has fallen 18% since 2016.',
  'In our UCSB student survey (n = 42), 29.3% of valid respondents experienced bicycle theft or tampering, and 66.7% support visible surveillance cameras at major campus bike racks.',
  '50.0% of surveyed students without a personal bicycle are likely to use a university-operated short-term PERM/BARC bike checkout program paired with modernized, higher-density racks.',
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description={siteConfig.tagline}>
      <main className={styles.page}>
        <Link to={PAPER_URL} className={styles.titleLink}>
          <h1 className={styles.title}>
            Strengthening Campus Micromobility: Addressing Bicycle Theft and Temporary Transportation Access at UC Santa Barbara
          </h1>
        </Link>

        <div className="byline">
          <span><strong>[Author 1 Name]</strong><br/>IV Solutions, UC Santa Barbara</span>
          <span><strong>[Author 2 Name]</strong><br/>IV Solutions, UC Santa Barbara</span>
          <span><strong>[Author 3 Name]</strong><br/>IV Solutions, UC Santa Barbara</span>
          <span><strong>[Author 4 Name]</strong><br/>IV Solutions, UC Santa Barbara</span>
        </div><br />

        <Admonition type="note" title="Key Takeaways">
          <ul>
            {takeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Admonition>

        <Link to={PAPER_URL} className={styles.readMore}>
          Read the full white paper →
        </Link>
      </main>
    </Layout>
  );
}
