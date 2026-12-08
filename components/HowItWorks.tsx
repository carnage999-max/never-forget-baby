"use client";

import Image from 'next/image';
import { Baby, Smartphone, BellRing } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import styles from './HowItWorks.module.css';

export default function HowItWorks() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="how-it-works" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={`is-visible-target ${isInView ? 'is-visible' : ''}`}>
          <div className={styles.label}>HOW IT WORKS</div>
          <h2 className={styles.title}>Planned alert flow</h2>
          <p className={styles.intro}>
            The prototype is designed to detect possible seat occupancy and notify a caregiver when it detects separation. If the first alert is not acknowledged, the planned system can send additional caregiver alerts. We will share verified alert timing and escalation options after testing.
          </p>
        </div>

        <div className={styles.stepsGrid}>
          <div className={`${styles.stepCard} is-visible-target delay-100 ${isInView ? 'is-visible' : ''}`}>
            <Baby size={40} className={styles.icon} />
            <h3 className={styles.stepTitle}>Possible occupancy detected</h3>
            <p className={styles.stepBody}>The prototype is being designed to detect possible seat occupancy.</p>
            <figure className={styles.imageWrap}>
              <Image src="/images/child-connected-to-seat-sensor.png" alt="Concept illustration of a caregiver app connected to a seat sensor" width={400} height={600} className={styles.stepImg} />
              <figcaption className={styles.caption}>Illustrative concept only. Hardware performance has not been validated.</figcaption>
            </figure>
          </div>

          <div className={`${styles.stepCard} is-visible-target delay-200 ${isInView ? 'is-visible' : ''}`}>
            <Smartphone size={40} className={styles.icon} />
            <h3 className={styles.stepTitle}>Caregiver alert</h3>
            <p className={styles.stepBody}>A caregiver notification is planned when the system detects separation.</p>
            <figure className={styles.imageWrap}>
              <Image src="/images/did-you-leave-your-child-in-car.png" alt="Concept illustration of a planned caregiver alert" width={400} height={400} className={styles.stepImg} />
              <figcaption className={styles.caption}>Illustrative interface only. Alert delivery and timing are unvalidated.</figcaption>
            </figure>
          </div>

          <div className={`${styles.stepCard} is-visible-target delay-300 ${isInView ? 'is-visible' : ''}`}>
            <BellRing size={40} className={styles.icon} />
            <h3 className={styles.stepTitle}>Follow-up alert if unacknowledged</h3>
            <p className={styles.stepBody}>Additional caregiver alerts are planned if the first alert is not acknowledged.</p>
            <figure className={styles.imageWrap}>
              <Image src="/images/i-think-you-forgot-your-baby-in-the-car-alert.png" alt="Concept illustration of a planned follow-up caregiver alert" width={400} height={400} className={styles.stepImg} />
              <figcaption className={styles.caption}>Illustrative interface only. Escalation options await testing.</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
