import React from 'react';
import styles from '../styles/components.module.css';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  footer?: React.ReactNode;
  variant?: 'default' | 'bordered' | 'elevated';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  title,
  footer,
  variant = 'default'
}) => {
  return (
    <div className={`${styles.card} ${styles[`card-${variant}`]}`}>
      {title && <div className={styles.cardTitle}>{title}</div>}
      <div className={styles.cardContent}>{children}</div>
      {footer && <div className={styles.cardFooter}>{footer}</div>}
    </div>
  );
};
