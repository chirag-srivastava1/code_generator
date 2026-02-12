import React from 'react';
import styles from '../styles/components.module.css';

interface InputProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number';
  label?: string;
  disabled?: boolean;
}

export const Input: React.FC<InputProps> = ({ 
  value,
  onChange,
  placeholder,
  type = 'text',
  label,
  disabled = false
}) => {
  return (
    <div className={styles.inputWrapper}>
      {label && <label className={styles.inputLabel}>{label}</label>}
      <input 
        className={styles.input}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
      />
    </div>
  );
};
