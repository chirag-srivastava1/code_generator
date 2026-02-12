import React from 'react';
import styles from '../styles/components.module.css';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary',
  size = 'medium',
  disabled = false
}) => {
  return (
    <button 
      className={`${styles.button} ${styles[`button-${variant}`]} ${styles[`button-${size}`]}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
