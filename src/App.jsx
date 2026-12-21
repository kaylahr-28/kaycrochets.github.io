import { useState } from 'react'
import cloud1 from './assets/clouds_1.png'
import cloud2 from './assets/clouds_2.png'
import './App.css'
import Navbar from './Navbar'
import Project from './Project'

import hifihome from './assets/mycoursesta/hifihome.png'
import customizepg from './assets/blootmaker/customizepg.png'
import kaycrochetsmain from "./assets/kaycrochets/kaycrochetsmain.png"
import illitposter from "./assets/musicposters/illitposter.png"
import wicaroundtheworld from "./assets/wic/wicaroundtheworld.png"
import prettyboygrp from "./assets/novafilm/prettyboy-grp.png"

import initialsketchmycta from "./assets/mycoursesta/initialsketchmycta.png"
import lofimycta from "./assets/mycoursesta/lofimycta.png"
import hifihomemycta from "./assets/mycoursesta/hifihomemycta.png"
import hifisubmissionsmycta from "./assets/mycoursesta/hifisubmissionsmycta.png"
import hififeedbackmycta from "./assets/mycoursesta/hififeedbackmycta.png"

import blootmakersketch from './assets/blootmaker/blootmakersketch.png'
import completepg from './assets/blootmaker/completepg.png'
import homebloots from './assets/blootmaker/homebloots.png'
import startpg from './assets/blootmaker/startpg.png'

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
          <ul className="skills">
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
          <ul className="skills">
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
          <ul className="skills">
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
          img={hifihome}
            images={[initialsketchmycta,lofimycta,hifihomemycta,hifisubmissionsmycta,hififeedbackmycta]}
            alt={["initial planning sketch","figma lo-fi prototype","axure hi-fi home page","hi-fi submissions page","hi-fi feedback page"]}
            title="MyCourses TA Workflow"
            date="April 2026"
            skills={<ul className='proj-skill'><li>Figma</li>
              <li>Axure</li></ul>}
              oneliner={  <p>This hi-fi prototype proposes an updated user flow of the MyCourses Teaching Assistant view.
            </p>} 
              desc={<>  <p> As a Teaching Assistant during my sophomore year, I have experienced frustrations with the design and layout
            of MyCourses' TA view. Its inaccurate grouping of assignments on the Home page and overwhelming Submissions
            page made it difficult to effectively locate submissions I needed to grade. To see if this was a common
            issue, I collected data from other TAs on their experiences with MyCourses. They all shared similar
            anecdotes, finding a common ground in their issues with TA assignments being wrongly labelled as "Overdue".
            So, I sought to address this problem by improving the taxonomy of the Home page and simplifying the
            navigation of the Submissions page. </p>
        <p>My initial sketch compares the current MyCourses view and my proposed view. I used this as a baseline for my
            Figma lo-fi prototype,
            focusing on separation of information and navigation to the appropriate pages. After receiving feedback from
            five student TAs, I expanded upon my lo-fi prototype to create a hi-fi version in Axure. I implemented a
            responsive filter feature on the Submissions page and a responsive rubric on the Feedback page to further
            simulate the experience of locating and grading an assignment.
        </p></>}
        />

<Project
          img={customizepg}
            images={[startpg,customizepg,completepg,homebloots,blootmakersketch]}
            alt={["initial planning sketch","figma lo-fi prototype","axure hi-fi home page","hi-fi submissions page","hi-fi feedback page"]}
            title="Bloot Maker"
            date="December 2025"
            skills={<ul className='proj-skill'><li>HTML</li>
              <li>CSS</li><li>Javascript</li></ul>} 
              oneliner={ <p>This website displays an avatar creator experience based on an original character named Bloot.
            </p>}
              desc={    <p> For this solo class project, I decided to build upon a character I created my freshman year named Bloot. I
            aimed to create a fun and lighthearted interactive experience. I began by sketching out pages of the site
            such as the customization and completed character pages. I determined various characteristics of Bloot that
            I could use in this experience. I then coded in the bare bones of the website using JavaScript and HTML to
            implement DOM interactions and page navigation. I created sprites of Bloot's physical features using
            Aseprite and coded in those assets' display controls based on DOM user input. Then, I introduced a feature
            that saves the user's created characters to the home page. This was meant to give further meaning to the
            user's creations post-completion, rather than discarding any of the characters they worked on. After
            refining the layout of each page, I then determined a color palette and font choice to match the fun
            experience I hoped to convey. Finally, I included a button to play background music throughout the user's
            experience using the site, as well as sound effects activated by button clicks.
        </p>}
        />
          

          <a href="projects/kaycrochets.html">
            <div className="project">
              <img src={kaycrochetsmain} />
              <h3>KayCrochets</h3>
              <h4>October 2025</h4>
              <ul>
                <li>HTML</li>
                <li>CSS</li>
              </ul>
            </div>
          </a>

          <a href="projects/musicposter.html">
            <div className="project">
              <img src={illitposter} />
              <h3>Music Posters</h3>
              <h4>May 2025 (Ongoing)</h4>
              <ul>
                <li>Photoshop</li>
                <li>Illustrator</li>
              </ul>
            </div>
          </a>
          <a href="projects/wic.html">
            <div className="project">
              <img src={wicaroundtheworld} />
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
            <div className="project">
              <img src={prettyboygrp} />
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
      <section id="contact">
        <h1>Contact Me!</h1>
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
