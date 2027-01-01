import { ChevronDown } from 'lucide-react';
import type { AppFaq } from '@/types/catalog';
import styles from './FaqAccordion.module.css';

interface FaqAccordionProps {
  faqs: AppFaq[];
  defaultOpenFirst?: boolean;
}

export function FaqAccordion({ faqs, defaultOpenFirst = true }: FaqAccordionProps) {
  return (
    <div className={styles.list}>
      {faqs.map((faq, idx) => (
        <details key={faq.question} className={styles.item} open={defaultOpenFirst && idx === 0}>
          <summary className={styles.summary}>
            <span>{faq.question}</span>
            <ChevronDown size={18} className={styles.chevron} aria-hidden="true" />
          </summary>
          <p className={styles.answer}>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
