import { useState, useRef, useEffect } from 'react'
import './App.css'
import xIcon from "./assets/X.svg"
import Carousel from './Carousel'


function Project(props) {
    const [isOpen, setIsOpen] = useState(false);
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        console.log(dialog);
        console.log(isOpen);
        if (isOpen) {
            console.log('click')
            dialog?.showModal();
        } else {
            dialog?.close();
        }
    }, [isOpen]);

    return (
        <div>
            <button className="project" onClick={() => setIsOpen(true)}>
                <img className='x-icon'src={props.img} />
                <h3 class='proj-prev-title'>{props.title}</h3>
                <h4>{props.date}</h4>
                {props.skills}
            </button>
            <dialog className='popup-overlay' ref={dialogRef} onClose={() => setIsOpen(false)}>
                <div className='proj-details'>
                    <button className='close-popup' onClick={() => setIsOpen(false)}>
                        <img width="30" height="30" src={xIcon} alt="close popup" />
                        </button>
               <Carousel
               images={props.images}
               alt={props.alt}/>
               
                <h3>{props.title}</h3>
                <h4>{props.date}</h4>
                {props.skills}
                {props.oneliner}
                <h3>The Process</h3>
                {props.desc}                    
                </div>
            </dialog>
        </div>
    )
}

export default Project