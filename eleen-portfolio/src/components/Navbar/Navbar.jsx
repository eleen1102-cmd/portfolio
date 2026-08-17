import React, {useState} from 'react';

import styles from "./Navbar.module.css";
//import {getImageUrl} from "../../utils";

export const Navbar = () => {
    const[menuOpen, setMenuOpen] = useState(false);
    return (
    <nav className ={styles.navbar}>
       <a className={styles.title}href="/">Portfolio</a>  
       <div className={styles.menu}>
        <img 
        className ={styles.menuBtn} 
        src={ menuOpen 
            ? "assets/nav/closeIcon (2).png" 
            : "assets/nav/menuIcon.png"
        }
        alt="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        />
        <ul className={`${styles.menuItems} ${menuOpen && styles.menuOpen}`}
        onClick={() => setMenuOpen(false)}>
            <li>
                <a href="#about">About</a>
            </li>
            <li>
                <a href="#experience">Experience</a>
            </li>
            <li>
                <a href="#projects">Projects</a>
            </li>
            <li>
                <a href="#contact">Contact</a>
            </li>
            
        </ul>
       </div>
    </nav>);
    //a tag href takes us to the top of the page when portfolio is clicked
    //semantic html tag is like a div but has a specific name that lets the browser know what its function is
};