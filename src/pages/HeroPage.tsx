import { memo } from 'react'
import heroSvg from '../assets/hero.svg?raw';

function HeroViewComponent() {
  return (
    <div className="class-retention-mfe__hero-container">
      <div className="class-retention-mfe__hero-grid">
        {/* Left: Logo/Image */}
        <div className="class-retention-mfe__hero-left">
          <div className="class-retention-mfe__hero-logo-wrapper">
            <div dangerouslySetInnerHTML={{ __html: heroSvg }} />
          </div>
          <p className="class-retention-mfe__hero-tagline">Bayerns Schulen in Zahlen</p>
        </div>

        {/* Right: Text & CTA */}
        <div className="class-retention-mfe__hero-right">
          <h1 className="class-retention-mfe__hero-title">
            Klassenwiederholungen in Bayern
          </h1>
          
          <p className="class-retention-mfe__hero-primary">
            Klassenwiederholungen geben einen wichtigen Einblick in den schulischen Erfolg und zeigen, wo Lernschwierigkeiten entstehen.
          </p>

          <p className="class-retention-mfe__hero-secondary">
            In dieser App können Sie die Entwicklung der Wiederholungsquoten in Bayern über die Jahre 2018 bis 2024 erkunden.
          </p>

          <div className="class-retention-mfe__hero-features">
            <div className="class-retention-mfe__hero-feature">
              <strong>Wiederholungsquoten</strong>
              <span>Quer- und Längsschnitt (2018 bis 2024)</span>
            </div>
            <div className="class-retention-mfe__hero-feature">
              <strong>Ergebnisse nach</strong>
              <span>Geschlecht & Migrationshintergrund</span>
            </div>
            <div className="class-retention-mfe__hero-feature">
              <strong>Quelle</strong>
              <span>Bayerns Schulen in Zahlen (LfStat)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const HeroView = memo(HeroViewComponent)
