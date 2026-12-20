import { useState } from 'react'
import './App.css'


function Project(props) {
    const [count, setCount] = useState(0)

    return (
         <a href="projects/mycoursesta.html">
                <div class="project">
                    <img src={props.img}/>
                    <h3>{props.title}</h3>
                    <h4>{props.date}</h4> 
                    {props.skills}                 
                </div>
            </a>
    )
}

export default Project