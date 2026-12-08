"use client";

import { Shield, Microscope, Heart, Handshake, Megaphone, Scale } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import styles from './Mission.module.css';

export default function Mission() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="mission" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={`is-visible-target ${isInView ? 'is-visible' : ''}`}>
          <div className={styles.label}>OUR MISSION</div>
          <h2 className={styles.title}>To Make Vehicular Heatstroke Deaths A Thing Of The Past.</h2>
        </div>

        <div className={styles.contentGrid}>
          {/* Left Column: Letter */}
          <div className={`${styles.letterCard} is-visible-target delay-100 ${isInView ? 'is-visible' : ''}`}>
            <div className={styles.letterHeader}>
              <div className={`imagePlaceholder ${styles.founderPhoto}`}>[P]</div>
              <div className={styles.founderInfo}>
                <div className={styles.founderName}>Nathan Reardon</div>
                <div className={styles.founderTitle}>Founder & CEO</div>
              </div>
            </div>
            
            <hr className={styles.letterRule} />
            
            <div className={styles.letterBody}>
              <p>My name is Nathan Reardon, and I created NeverForgetBaby™ after hearing one too many tragic stories of children dying in hot cars.</p>
              
              <p>As a father myself, these stories haunted me. What struck me most was that these were not always negligent parents — they were loving, caring individuals who simply had a momentary lapse in an otherwise normal day. A change in routine. A stressful morning. A sleeping child in the backseat.</p>
              
              <p>I began exploring how connected devices might help caregivers in these situations, while recognizing that any safety claim would need careful testing.</p>
              
              <p>NeverForgetBaby™ is being developed as a caregiver-alert concept. Prototype testing is in preparation; car-seat compatibility, alert timing, and performance have not been confirmed.</p>
              
              <p>The project is preparing for prototype validation. No 911 integration or emergency-response partnership is being announced.</p>
              
              <p>NeverForgetBaby™ is more than a product — it is a mission to save lives.</p>
            </div>
            
            <div className={styles.signature}>
              — Nathan Reardon, Founder & CEO
            </div>
          </div>

          {/* Right Column: Values */}
          <div className={`${styles.valuesGrid} is-visible-target delay-200 ${isInView ? 'is-visible' : ''}`}>
            <div className={styles.valueCard}>
              <Shield className={styles.valueIcon} size={32} />
              <h4 className={styles.valueTitle}>Safety First</h4>
              <p className={styles.valueDesc}>We ask what evidence families need before relying on a safety product.</p>
            </div>
            
            <div className={styles.valueCard}>
              <Microscope className={styles.valueIcon} size={32} />
              <h4 className={styles.valueTitle}>Innovation</h4>
              <p className={styles.valueDesc}>We are exploring practical ways connected technology could support caregivers.</p>
            </div>
            
            <div className={styles.valueCard}>
              <Heart className={styles.valueIcon} size={32} />
              <h4 className={styles.valueTitle}>Compassion</h4>
              <p className={styles.valueDesc}>Listening to caregivers is part of responsible product development.</p>
            </div>
            
            <div className={styles.valueCard}>
              <Handshake className={styles.valueIcon} size={32} />
              <h4 className={styles.valueTitle}>Partnership</h4>
              <p className={styles.valueDesc}>We are seeking planning conversations with caregivers and safety stakeholders.</p>
            </div>
            
            <div className={styles.valueCard}>
              <Megaphone className={styles.valueIcon} size={32} />
              <h4 className={styles.valueTitle}>Awareness</h4>
              <p className={styles.valueDesc}>Education is just as important as technology in preventing deaths.</p>
            </div>
            
            <div className={styles.valueCard}>
              <Scale className={styles.valueIcon} size={32} />
              <h4 className={styles.valueTitle}>Advocacy</h4>
              <p className={styles.valueDesc}>We support careful, evidence-based discussion about vehicle safety.</p>
            </div>
          </div>
        </div>

        <div className={`${styles.journeyStrip} is-visible-target delay-300 ${isInView ? 'is-visible' : ''}`}>
          <div>
            <div className={styles.statusLabel}>CURRENT DEVELOPMENT STAGE</div>
            <p className={styles.event}>Prototype testing is in preparation. Performance validation is pending.</p>
          </div>
          <p className={styles.event}>Car-seat compatibility and alert timing have not been confirmed.</p>
        </div>
      </div>
    </section>
  );
}
