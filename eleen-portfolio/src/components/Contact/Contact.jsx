import React from "react";

import styles from "./Contact.module.css";
export const Contact = () => {
    return ( 
    <footer id="contact" className={styles.container}>
    <div className={styles.text}>
        <h2>Contact</h2>
        <p>Feel free to reach out!</p>
        </div>
        <ul className={styles.links}>

            {/* email */}
            <li className={styles.link}>
                <img src = "assets\contact\emailIcon.png" alt = "Email icon"/>
                <a href="mailto:eleen1102@gmail.com">eleen1102@gmail.com</a>
            </li>

            {/* linkedin */}
            <li className={styles.link}>
                <img src = "assets\contact\linkedinIcon.png" alt = "LinkedIn icon"/>
                <a href="https://ca.linkedin.com/in/eleen-aliyeva-a50690285">linkedin.com/eleen-aliyeva</a>
            </li>

            {/* github */}
            <li className={styles.link}>
                <img src = "assets\contact\githubIcon.png" alt = "Github icon"/>
                <a href="https://github.com/eleen1102-cmd">github.com/eleen1102-cmd</a>
            </li>

        </ul>   
    </footer>
    );
}; 