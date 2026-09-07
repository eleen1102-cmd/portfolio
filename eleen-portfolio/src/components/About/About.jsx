import React from 'react';

import styles from './About.module.css';
export const About = () => {
  return (
  <section className={styles.container} id="about">
    {/* id "about" allows us to navigate to about screen when clicking about on nav screen. see Navbar.jsx*/}
    <h2 className={styles.title}>About</h2>
    <div className={styles.content}>
        <img src= "assets\about\laptop-icon.png" 
        alt="About Image" 
        className={styles.aboutImage}
        />
        <ul className={styles.aboutItems}>
            <li className={styles.aboutItem}>
                <img src = "assets/about/cursorIcon (1).png" alt="Cursor Icon" />
                <div className={styles.aboutItemText}>
                    <h3>Software Developer</h3>
                    <p>
                        I'm a software developer with experience in building websites, games, and tools.
                    </p>
                </div>
            </li>
            <li className={styles.aboutItem}>
                <img src = "assets/about/serverIcon (1).png" alt="Server Icon"/>
                <div className={styles.aboutItemText}>
                    <h3>Schulich Leader Scholarship</h3>
                    <p>
                        I have been awarded this scholarship, worth $100,000, for my academic excellence and leadership skills.
                    </p>
                </div>
            </li>
            <li className={styles.aboutItem}>
                <img src = "assets/about/uiIcon (1).png" alt="UI Icon"/>
                <div className={styles.aboutItemText}>
                    <h3>Computer Science Student</h3>
                    <p>
                        I am in my second year of Computer Science at York University.
                    </p>
                </div>
            </li>
        </ul>
        </div>
    </section>
  );
}