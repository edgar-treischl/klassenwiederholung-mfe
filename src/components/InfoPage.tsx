import { memo } from 'react'
import heroSvg from '../assets/hero.svg?raw'

function InfoViewComponent() {
  return (
    <div className="class-retention-mfe__info-container">
      <div className="class-retention-mfe__info-grid">
        {/* Left: Image */}
        <div className="class-retention-mfe__info-left">
          <div className="class-retention-mfe__info-logo-wrapper">
            <div dangerouslySetInnerHTML={{ __html: heroSvg }} />
          </div>
          <p className="class-retention-mfe__info-tagline">Datenquelle & Hintergrund</p>
        </div>

        {/* Right: Text Content */}
        <div className="class-retention-mfe__info-right">
          <h1 className="class-retention-mfe__info-title">
            Datenquelle & Hintergrund
          </h1>
          
          <p className="class-retention-mfe__info-primary">
            Die Daten stammen aus der jährlichen Dokumentation <strong>„Bayerns Schulen in Zahlen"</strong> vom Bayerischen Staatsministerium für Unterricht und Kultus.
          </p>

          <p className="class-retention-mfe__info-secondary">
            Diese App zeigt die Entwicklung der Klassenwiederholungsquoten in Bayern von <strong>2018 bis 2024</strong>. Die Daten sind nach Schultyp, Geschlecht und Migrationshintergrund differenziert.
          </p>

          <div className="class-retention-mfe__info-features">
            <div className="class-retention-mfe__info-feature">
              <strong>Datenumfang</strong>
              <span>7 Schuljahre (2018–2024)</span>
            </div>
            <div className="class-retention-mfe__info-feature">
              <strong>Schultypen</strong>
              <span>Grund-, Mittel-, Real-, Gymnasien & Gesamtschulen</span>
            </div>
            <div className="class-retention-mfe__info-feature">
              <strong>Gliederungen</strong>
              <span>Nach Geschlecht & Migrationshintergrund</span>
            </div>
          </div>

          <p className="class-retention-mfe__info-footer">
            Weitere Informationen zur Datenquelle:{' '}
            <a 
              href="https://www.km.bayern.de/ministerium/statistik-und-forschung/bayerns-schulen-in-zahlen" 
              target="_blank" 
              rel="noopener noreferrer"
              className="class-retention-mfe__info-link"
            >
              Bayerns Schulen in Zahlen (LfStat)
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export const InfoView = memo(InfoViewComponent)
