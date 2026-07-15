import React from 'react'
import styles from './Button.module.scss'
interface ButtonProps {
title: string;
}

const Button  = ({title}:ButtonProps) => {
  return (
    <div className={styles.buttonContainer}>  
        <button>
            {title}
        </button>
    </div>
  )
}

export default Button 