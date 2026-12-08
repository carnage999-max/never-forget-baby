"use client";

import type { ReactNode } from 'react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import styles from './FAQ.module.css';

type FAQEntry = {
  question: string;
  answer: ReactNode;
};

const generalFaqs: FAQEntry[] = [
  {
    question: "How does NeverForgetBaby™ work?",
    answer: "The prototype is designed to detect possible seat occupancy and notify a caregiver when it detects separation. If the first alert is not acknowledged, the planned system can send additional caregiver alerts. We will share verified alert timing and escalation options after testing.",
  },
  {
    question: "Which car seats will the prototype support?",
    answer: "Car-seat compatibility is being evaluated. We will publish supported models and installation instructions before launch.",
  },
  {
    question: "Does it work with both Android and iPhone?",
    answer: "Support for Android and iOS is planned. Supported phone models and operating-system versions will be confirmed before launch.",
  },
  {
    question: "Do I need a smartphone to use NeverForgetBaby™?",
    answer: "A smartphone app is part of the current design. Setup requirements and supported operating-system versions will be confirmed after testing.",
  },
];

const caregiverFaqs: FAQEntry[] = [
  {
    question: "Can multiple caregivers be registered?",
    answer: "Multi-caregiver use is being evaluated. Supported caregiver setups will be shared after testing.",
  },
  {
    question: "How does the system know which caregiver is responsible?",
    answer: "Caregiver identification and alert routing are still in development. We will share verified behavior after testing.",
  },
  {
    question: "What happens if more than one caregiver is nearby?",
    answer: "Shared drop-offs, handoffs, and multiple-caregiver scenarios are planned areas of evaluation. Supported behavior is not yet confirmed.",
  },
  {
    question: "Is there a limit to the number of smartphones?",
    answer: "Supported devices and caregiver limits are still being evaluated. Details will be published before launch.",
  },
  {
    question: "What if I get a new phone?",
    answer: "Phone replacement and account setup flows are still in development. Instructions will be published when supported configurations are confirmed.",
  },
];

const alertsFaqs: FAQEntry[] = [
  {
    question: "How do emergency response features work?",
    answer: "NeverForgetBaby is being developed to notify caregivers and designated contacts. 911 integration and emergency-response partnerships are not confirmed.",
  },
  {
    question: "Will it contact 911 automatically?",
    answer: "No. 911 integration has not been confirmed. NeverForgetBaby is being developed to notify caregivers and designated contacts.",
  },
  {
    question: "Will it give false alerts?",
    answer: "False-alert behavior has not been validated. Occupancy detection and caregiver-device scenarios will need testing before performance claims can be made.",
  },
  {
    question: "What information is shared during an alert?",
    answer: "Information sharing is still being designed. The data used, recipients, and location behavior will be described in the product documentation before launch.",
  },
];

const powerFaqs: FAQEntry[] = [
  {
    question: "How long does the battery last?",
    answer: "Battery-life targets and tested performance have not been confirmed. Final battery specifications will be published after prototype testing.",
  },
  {
    question: "Will I receive low-battery alerts?",
    answer: "Low-battery notifications are being considered. Battery behavior and alert options will be confirmed after testing.",
  },
  {
    question: "Does this work without cellular service?",
    answer: "Connectivity requirements and alert behavior are still under evaluation. Supported configurations will be published before launch.",
  },
  {
    question: "Is the child device waterproof?",
    answer: "Water resistance has not been validated. Care and use guidance will be provided after testing.",
  },
];

const purchaseFaqs: FAQEntry[] = [
  {
    question: "Is there a subscription?",
    answer: "Our goal is to provide the core safety functions without requiring an ongoing subscription. If optional premium features or enhanced services are offered in the future, they will be entirely optional.",
  },
  {
    question: "What are the warranty and return policies?",
    answer: "Warranty and return policies will be clearly published before commercial release so every family can understand coverage before purchasing.",
  },
  {
    question: "Will NeverForgetBaby™ be independently tested?",
    answer: "Safety and reliability are top priorities. As development progresses, we intend to conduct extensive testing and pursue appropriate third-party evaluations before broad commercial deployment.",
  },
  {
    question: "Will there be setup guides and demonstration videos?",
    answer: "Yes. We are developing user guides, setup instructions, frequently asked questions, and demonstration videos that cover everyday use, including multiple caregiver scenarios.",
  },
];

const FAQItem = ({ question, answer }: FAQEntry) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.faqItem}>
      <button
        type="button"
        className={`${styles.questionRow} ${isOpen ? styles.openRow : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <h3 className={styles.question}>{question}</h3>
        <ChevronDown 
          className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`} 
          size={24} 
        />
      </button>
      <div 
        className={`${styles.answerWrap} ${isOpen ? styles.answerOpen : ''}`}
        aria-hidden={!isOpen}
      >
        <div className={styles.answer}>
          {answer}
        </div>
      </div>
    </div>
  );
};

export default function FAQ() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="faq" className={styles.section} ref={ref}>
      <div className={styles.container}>
        <div className={`is-visible-target ${isInView ? 'is-visible' : ''}`}>
          <div className={styles.label}>FREQUENTLY ASKED QUESTIONS</div>
          <h2 className={styles.title}>Everything You Need To Know</h2>
          <p className={styles.intro}>
            NeverForgetBaby™ is preparing for prototype testing. Alert timing, compatibility, emergency-response integrations, and final specifications have not been confirmed.
          </p>
        </div>

        <div className={styles.layout}>
          <div className={`${styles.column} is-visible-target delay-100 ${isInView ? 'is-visible' : ''}`}>
            <h3 className={styles.catTitle}>General</h3>
            {generalFaqs.map((item) => (
              <FAQItem key={item.question} {...item} />
            ))}

            <h3 className={styles.catTitle}>Caregivers & Devices</h3>
            {caregiverFaqs.map((item) => (
              <FAQItem key={item.question} {...item} />
            ))}
          </div>

          <div className={`${styles.column} is-visible-target delay-200 ${isInView ? 'is-visible' : ''}`}>
            <h3 className={styles.catTitle}>Safety & Alerts</h3>
            {alertsFaqs.map((item) => (
              <FAQItem key={item.question} {...item} />
            ))}

            <h3 className={styles.catTitle}>Battery & Connectivity</h3>
            {powerFaqs.map((item) => (
              <FAQItem key={item.question} {...item} />
            ))}

            <h3 className={styles.catTitle}>Launch, Policies & Testing</h3>
            {purchaseFaqs.map((item) => (
              <FAQItem key={item.question} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
