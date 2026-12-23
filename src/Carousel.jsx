import { useState } from 'react'
import './App.css'
import agassy from"./assets/novafilm/agassy-thumbnail.png"
import pop from "./assets/novafilm/pop-thumbnail.png"
import lovedive from "./assets/novafilm/lovedive-thumbnail.png"

function Carousel(props) {
    const carouselImgs = [];
    for (let i = 0; i < props.images.length; i++) {
        console.log(carouselImgs);
        carouselImgs.push(<li>
          {  props.images[i] == agassy ||
           props.images[i] == pop||
           props.images[i]==lovedive?
          <a target="_blank" href={props.images[i] == agassy ?"https://youtu.be/1KvdY6O_lzE?si=jEi7fSK06LsyrCuT":
            ( props.images[i] == pop ? "https://youtu.be/4q5HDePte5w": "https://youtu.be/HCnnDIhSOmQ?si=cyGBD3_Z8-aGSlC3")}>
              <img src={props.images[i]}
                alt={props.alt[i]} />
            </a> :  <img src={props.images[i]}
                alt={props.alt[i]} />}
          </li>)
    }

    return (
        <ul className='carousel-ul'>
            {carouselImgs}

        </ul>)
}

export default Carousel
