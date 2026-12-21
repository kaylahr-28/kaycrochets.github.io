import { useState } from 'react'
import blootLogo from './assets/bloot.svg'
import './App.css'

function Carousel(props) {
    const carouselImgs = [];
    for (let i = 0; i < props.images.length; i++) {
        console.log(carouselImgs);
        carouselImgs.push(<li>
            <img src={props.images[i]}
                alt={props.alt[i]} /></li>)
    }

    return (
        <ul className='carousel-ul'>
            {carouselImgs}

        </ul>)
}

export default Carousel
