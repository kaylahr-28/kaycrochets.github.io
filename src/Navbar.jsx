import { useState } from 'react'
import blootLogo from './assets/bloot.svg'
import './App.css'

function Navbar() {
    const scroll = (e, id)=>{
        e.preventDefault();
        const element = document.getElementById(id);
        element?.scrollIntoView();
    }

    return (
        <section id='navbar'>
            <a href="" target="_blank">
                <img className="logo" src={blootLogo} alt="" />
            </a>
            <a href="#center" onClick={(e)=>scroll(e,"center")}>
                About
            </a>
            <a href="#skill" onClick={(e)=>scroll(e,"skill")}>
                Skills
            </a>
            <a href="#projects"onClick={(e)=>scroll(e,"projects")} >
                Projects
            </a>
            <a href="#contact" onClick={(e)=>scroll(e,"contact")}>
                Contact
            </a>
            <a href="assets/Rouzier_Kaylah_Resume.pdf" target="_blank">
                Resume
            </a>
        </section>
    )
}

export default Navbar
