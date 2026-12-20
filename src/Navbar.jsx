import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import blootLogo from './assets/bloot.svg'
import './App.css'

function Navbar() {
    const [count, setCount] = useState(0)

    return (
        <section id='navbar'>
            <a href="" target="_blank">
                <img className="logo" src={blootLogo} alt="" />
            </a>
            <a href="" target="_blank">
                About
            </a>
            <a href="" target="_blank">
                Skills
            </a>
            <a href="" target="_blank">
                Projects
            </a>
            <a href="" target="_blank">
                Contact
            </a>
            <a href="" target="_blank">
                Resume
            </a>
        </section>
    )
}

export default Navbar
