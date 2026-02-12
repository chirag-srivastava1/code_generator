import React from 'react';
import styles from '../styles/components.module.css';

interface NavbarProps {
  title?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'dark';
}

export const Navbar: React.FC<NavbarProps> = ({ 
  title,
  children,
  variant = 'default'
}) => {
  return (
    <nav className={`${styles.navbar} ${styles[`navbar-${variant}`]}`}>
      {title && <div className={styles.navbarTitle}>{title}</div>}
      <div className={styles.navbarContent}>{children}</div>
    </nav>
  );
};
