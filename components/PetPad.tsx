"use client";

import { Dog, Layers, Thermometer, Zap, Battery, Bell } from 'lucide-react';
import Image from 'next/image';
import { useInView } from '../hooks/useInView';
import styles from './PetPad.module.css';

export default function PetPad() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="pet-pad" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={styles.contentGrid}>
          
          <div className={`${styles.leftCol} is-visible-target ${isInView ? 'is-visible' : ''}`}>
            <div className={styles.badge}>PET PAD</div>
            <h2 className={styles.title}>
              Not Just Kids.<br/>
              Your Pet Too.
            </h2>
            <p className={styles.body}>
              On a 90° day, the temperature inside a vehicle can reach 110°F in just 10 minutes. A pet can suffer heatstroke and die in as little as 15 minutes. Even with windows cracked, the temperature inside a car can become deadly for your furry family member.
            </p>

            <div className={styles.featureGrid}>
              <div className={styles.featureItem}>
                <Dog className={styles.featureIcon} size={28} />
                <div className={styles.featureTextWrap}>
                  <h4 className={styles.featureTitle}>Pet-size evaluation</h4>
                  <p className={styles.featureDesc}>Supported pet sizes and sensor placement are still being evaluated.</p>
                </div>
              </div>
              
              <div className={styles.featureItem}>
                <Layers className={styles.featureIcon} size={28} />
                <div className={styles.featureTextWrap}>
                  <h4 className={styles.featureTitle}>Anti-Slip Material</h4>
                  <p className={styles.featureDesc}>Material choice and stability are pending prototype testing.</p>
                </div>
              </div>
              
              <div className={styles.featureItem}>
                <Thermometer className={styles.featureIcon} size={28} />
                <div className={styles.featureTextWrap}>
                  <h4 className={styles.featureTitle}>Temperature Monitoring</h4>
                  <p className={styles.featureDesc}>Temperature monitoring and related alert behavior are under evaluation.</p>
                </div>
              </div>
              
              <div className={styles.featureItem}>
                <Zap className={styles.featureIcon} size={28} />
                <div className={styles.featureTextWrap}>
                  <h4 className={styles.featureTitle}>Easy Installation</h4>
                  <p className={styles.featureDesc}>Supported placement options will be shared after testing.</p>
                </div>
              </div>
              
              <div className={styles.featureItem}>
                <Battery className={styles.featureIcon} size={28} />
                <div className={styles.featureTextWrap}>
                  <h4 className={styles.featureTitle}>Battery Powered</h4>
                  <p className={styles.featureDesc}>Battery design and low-power alert behavior are not yet confirmed.</p>
                </div>
              </div>
              
              <div className={styles.featureItem}>
                <Bell className={styles.featureIcon} size={28} />
                <div className={styles.featureTextWrap}>
                  <h4 className={styles.featureTitle}>Planned Caregiver Alerts</h4>
                  <p className={styles.featureDesc}>Caregiver notifications are planned; emergency-response integrations are not confirmed.</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`${styles.rightCol} is-visible-target delay-200 ${isInView ? 'is-visible' : ''}`}>
            <div className={styles.imageWrap}>
              <Image 
                src="/images/pet-hero.jpeg" 
                alt="NeverForget Baby and Pet" 
                width={800} 
                height={533}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </div>

        <div className={`${styles.stepsStrip} is-visible-target delay-400 ${isInView ? 'is-visible' : ''}`}>
          <div className={styles.step}>
            <span className={styles.stepNum}>1</span>
            <div className={styles.stepWrap}>
              <h4 className={styles.stepTitle}>Place & Connect</h4>
              <p className={styles.stepDesc}>Setup and connectivity requirements are still in development.</p>
            </div>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>2</span>
            <div className={styles.stepWrap}>
              <h4 className={styles.stepTitle}>Automatic Detection</h4>
              <p className={styles.stepDesc}>Possible occupancy detection is a prototype design goal, pending validation.</p>
            </div>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>3</span>
            <div className={styles.stepWrap}>
              <h4 className={styles.stepTitle}>Planned Alerts</h4>
              <p className={styles.stepDesc}>Caregiver notifications are planned; delivery and timing will be shared after testing.</p>
            </div>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>4</span>
            <div className={styles.stepWrap}>
              <h4 className={styles.stepTitle}>Caregiver & Designated Contacts</h4>
              <p className={styles.stepDesc}>911 integration and emergency-response partnerships are not confirmed.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
