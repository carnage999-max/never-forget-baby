"use client";

import { Weight, BellRing, MapPin, ShieldAlert } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import styles from './Features.module.css';

export default function Features() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="features" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={`is-visible-target ${isInView ? 'is-visible' : ''}`}>
          <div className={styles.label}>IN DEVELOPMENT</div>
          <h2 className={styles.title}>A Caregiver Alert Concept</h2>
        </div>

        <div className={styles.grid}>
          {/* Card 1 */}
          <div className={`${styles.card} is-visible-target delay-100 ${isInView ? 'is-visible' : ''}`}>
            <Weight size={48} className={styles.icon} />
            <h3 className={styles.cardTitle}>Pressure Pad & Compatibility</h3>
            <p className={styles.cardBody}>Car-seat compatibility is being evaluated. We will publish supported models and installation instructions before launch.</p>
            <ul className={styles.list}>
              <li><span className={styles.check}>•</span> Possible occupancy detection is being explored</li>
              <li><span className={styles.check}>•</span> Prototype testing is in preparation</li>
              <li><span className={styles.check}>•</span> Performance validation is pending</li>
            </ul>
          </div>

          {/* Card 2 */}
          <div className={`${styles.card} is-visible-target delay-200 ${isInView ? 'is-visible' : ''}`}>
            <BellRing size={48} className={styles.icon} />
            <h3 className={styles.cardTitle}>Planned Caregiver Alerts</h3>
            <p className={styles.cardBody}>Caregiver notifications are planned. Alert delivery and timing have not been validated.</p>
            <ul className={styles.list}>
              <li><span className={styles.check}>•</span> Follow-up notifications are planned</li>
              <li><span className={styles.check}>•</span> Connected-device requirements under evaluation</li>
              <li><span className={styles.check}>•</span> Supported phones to be confirmed</li>
            </ul>
          </div>

          {/* Card 3 */}
          <div className={`${styles.card} is-visible-target delay-300 ${isInView ? 'is-visible' : ''}`}>
            <MapPin size={48} className={styles.icon} />
            <h3 className={styles.cardTitle}>Location-Aware Alert Design</h3>
            <p className={styles.cardBody}>Location-aware alert behavior is being explored and will be described after testing.</p>
            <ul className={styles.list}>
              <li><span className={styles.check}>•</span> Location behavior under evaluation</li>
              <li><span className={styles.check}>•</span> Caregiver context is part of the design</li>
              <li><span className={styles.check}>•</span> Privacy controls in development</li>
            </ul>
          </div>

          {/* Card 4 */}
          <div className={`${styles.card} is-visible-target delay-400 ${isInView ? 'is-visible' : ''}`}>
            <ShieldAlert size={48} className={styles.icon} />
            <h3 className={styles.cardTitle}>Emergency Escalation</h3>
            <p className={styles.cardBody}>NeverForgetBaby is being developed to notify caregivers and designated contacts. 911 integration and emergency-response partnerships are not confirmed.</p>
            <ul className={styles.list}>
              <li><span className={styles.check}>•</span> Additional caregiver alerts are planned</li>
              <li><span className={styles.check}>•</span> Alert timing awaits testing</li>
              <li><span className={styles.check}>•</span> Emergency-response options are not confirmed</li>
            </ul>
          </div>
        </div>
      </div>

      <div className={`${styles.specsStrip} is-visible-target delay-400 ${isInView ? 'is-visible' : ''}`}>
        <div className={styles.specsContainer}>
          <div className={styles.specCol}>
            <h4 className={styles.specTitle}>Connectivity</h4>
            <ul>
              <li>Connectivity is under development</li>
              <li>Caregiver alerts are planned</li>
              <li>Location-aware design under evaluation</li>
              <li>Supported devices to be confirmed</li>
              <li>Final specifications before launch</li>
            </ul>
          </div>
          
          <div className={styles.specCol}>
            <h4 className={styles.specTitle}>Power</h4>
            <ul>
              <li>Battery design under development</li>
              <li>Charging method to be confirmed</li>
              <li>Battery-alert behavior to be tested</li>
              <li>Final specifications before launch</li>
            </ul>
          </div>
          
          <div className={styles.specCol}>
            <h4 className={styles.specTitle}>Compatibility</h4>
            <ul>
              <li>Car-seat compatibility is being evaluated</li>
              <li>Supported models to be published before launch</li>
              <li>Installation instructions to be published before launch</li>
              <li>Vehicle fit is not yet confirmed</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
