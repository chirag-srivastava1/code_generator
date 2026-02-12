import React from 'react';
import styles from '../styles/components.module.css';

interface TableProps {
  headers: string[];
  rows: (string | number)[][];
  variant?: 'default' | 'striped';
}

export const Table: React.FC<TableProps> = ({ 
  headers,
  rows,
  variant = 'default'
}) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={`${styles.table} ${styles[`table-${variant}`]}`}>
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index} className={styles.tableHeader}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={styles.tableRow}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className={styles.tableCell}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
