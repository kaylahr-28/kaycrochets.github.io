import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import cloud1 from './assets/clouds_1.png'
import cloud2 from './assets/clouds_2.png'

import './App.css'
import Navbar from './Navbar'
import Project from './Project'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <img src={cloud1} id='cloud-1' className="cloud" alt="cloud bg" />
      <img src={cloud2} id='cloud-2' className="cloud" alt="cloud bg" />
      <section id="center">

        <div>
          <h1>Hi, I'm Kaylah!</h1>
          <h2 id='intro-txt'>
            I am an aspiring interactive designer based in New York City.
            I enjoy problem-solving and using my creativity for a good cause.</h2>
        </div>

      </section>
      <section id="skill">
        <h3>Skills</h3>
        <div id="skilldiv">
          <ul class="skills">
            <li>Visual Studio Code</li>
            <li>Figma</li>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>Flutter</li>
            <li>React</li>
            <li>Photoshop</li>
            <li>Illustrator</li>
            <li>Premiere Pro</li>
            <li>Aseprite</li>
            <li>Axure</li>
            <li>p5.js library</li>
            <li>C#</li>
          </ul>
          <ul class="skills">
            <li>Visual Studio Code</li>
            <li>Figma</li>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>Flutter</li>
            <li>React</li>
            <li>Photoshop</li>
            <li>Illustrator</li>
            <li>Premiere Pro</li>
            <li>Aseprite</li>
            <li>Axure</li>
            <li>p5.js library</li>
            <li>C#</li>
          </ul>
          <ul class="skills">
            <li>Visual Studio Code</li>
            <li>Figma</li>
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>Flutter</li>
            <li>React</li>
            <li>Photoshop</li>
            <li>Illustrator</li>
            <li>Premiere Pro</li>
            <li>Aseprite</li>
            <li>Axure</li>
            <li>p5.js library</li>
            <li>C#</li>
          </ul>
        </div>
      </section>

      <section id="projects">
        <h3>Projects</h3>
        <p>Click on one of my projects to learn more!</p>
        <div id="allprojects">
         
          <Project
            img="/media/mycoursesta/hifihome.png"
            title="MyCourses TA Workflow"
            date="April 2026"
            skills={<ul><li>Figma</li>
              <li>Axure</li></ul>} />
          <a href="projects/blootmaker.html">
            <div class="project">
              <img src="media/blootmaker/customizepg.png" />
              <h3>Bloot Maker</h3>
              <h4>December 2025</h4>
              <ul>
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
              </ul>
            </div>
          </a>

          <a href="projects/kaycrochets.html">
            <div class="project">
              <img src="media/kaycrochets/kaycrochetsmain.png" />
              <h3>KayCrochets</h3>
              <h4>October 2025</h4>
              <ul>
                <li>HTML</li>
                <li>CSS</li>
              </ul>
            </div>
          </a>

          <a href="projects/musicposter.html">
            <div class="project">
              <img src="media/musicposters/illitposter.png" />
              <h3>Music Posters</h3>
              <h4>May 2025 (Ongoing)</h4>
              <ul>
                <li>Photoshop</li>
                <li>Illustrator</li>
              </ul>
            </div>
          </a>
          <a href="projects/wic.html">
            <div class="project">
              <img src="media/wic/wicaroundtheworld.png" />
              <h3>Women in Computing Around the World</h3>
              <h4>March 2025</h4>
              <ul>
                <li>Figma</li>
                <li>HTML</li>
                <li>CSS</li>

              </ul>
            </div>
          </a>



          <a href="projects/novafilmteam.html">
            <div class="project">
              <img src="media/novafilm/prettyboy-grp.png" />
              <h3>NOVA Dance Crew (Film Team)</h3>
              <h4>August 2024 (Ongoing)</h4>
              <ul>
                <li>Photoshop</li>
                <li>Premiere Pro</li>
                <li>Illustrator</li>
              </ul>
            </div>
          </a>


        </div>
      </section>

      {/* 
      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section> */}


    </>
  )
}

export default App
