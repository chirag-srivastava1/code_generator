import React from 'react';
import styles from '../styles/components.module.css';

interface SidebarProps {
  children: React.ReactNode;
  position?: 'left' | 'right';
  width?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  children,
  position = 'left',
  width = '250px'
}) => {
  return (
    <aside 
      className={`${styles.sidebar} ${styles[`sidebar-${position}`]}`}
      style={{ width }}
    >
      {children}
    </aside>
  );
};
