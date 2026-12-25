import { useState } from 'react'
import cloud1 from './assets/clouds_1.png'
import cloud2 from './assets/clouds_2.png'
import arrow from './assets/down-arrow.svg'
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

import phase2mobile from "./assets/kaycrochets/phase2mobile.png"
import phase1 from "./assets/kaycrochets/phase1.png"
import phase2sketch from "./assets/kaycrochets/phase2sketch.png"

import p1hposter from "./assets/musicposters/p1hposter.png"
import katseyeposter from "./assets/musicposters/katseyeposter.png"
import beaposter from "./assets/musicposters/beaposter.png"
import andteamposter from "./assets/musicposters/andteamposter.png"

import wiciran from "./assets/wic/wiciran.png"

import prettyboysolo from "./assets/novafilm/prettyboy-solo.png"
import popthumbnail from "./assets/novafilm/pop-thumbnail.png"
import agassythumbnail from "./assets/novafilm/agassy-thumbnail.png"
import lovedivethumbnail from "./assets/novafilm/lovedive-thumbnail.png"

import blootlife from './assets/blootlife/blootlifethumb.png'
import blootlifefigma from './assets/blootlife/blootlifefigma.png'
import launchhomeshop from './assets/blootlife/launchhomeshop.png'
import gamepg from './assets/blootlife/gamepg.png'
import itemequip from './assets/blootlife/itemequip.png'
import homeloadassets from './assets/blootlife/homeloadassets.png'
import shopassets from './assets/blootlife/shopassets.png'
import gameassets from './assets/blootlife/gameassets.png'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <div id='div-cloud-1'>
        <img src={cloud1} id='cloud-1' className="cloud" alt="cloud bg" />
      </div>
      <div id='div-cloud-2'>
        <img src={cloud2} id='cloud-2' className="cloud" alt="cloud bg" />
      </div>
      <section id="center">

        <div>
          <h1>Hi, I'm Kaylah!</h1>
          <h2 id='intro-txt'>
            I am an aspiring interactive designer based in New York City.
            I enjoy problem-solving and using my creativity for a good cause.</h2>
          <div id='scroll-div'>
            <h3>Scroll for more!</h3>
            <img src={arrow} height="40" /></div>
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
            img={blootlife}
            images={[blootlifefigma, launchhomeshop, gamepg, itemequip, homeloadassets, shopassets, gameassets]}
            alt={["figma sketch", "launch, home, and shop pages", "game page", "home/shop page after equipping an item", "home page assets","shop page assets","game page assets"]}
            title="Bloot Life"
            date="Nov - Dec 2026"
            skills={<ul className='proj-skill'><li>Flutter</li>
              <li>Dart</li><li>C#</li><li>Aseprite</li></ul>}
            oneliner={<p>I developed a pet-simulator game for Android and iOS, featuring custom assets, background music, a game feature, and data persistence throughout reloads and restarts.
              Created in IGME 340: Multi-platform Media App Development.
            </p>}
            desc={<><p> I brainstormed this app concept with inspiration from my original character, Bloot. I wanted to combine it with a typical grow-your-own-pet app.
              I created a basic prototype in Figma to gather my ideas and play around with various colors and layouts. Using Flutter, Dart, and C#, I created a Flutter project and began building the
              general layout of the app. The primary packages I used were the Flame game and shared preferences packages. With Flame game, Flutter's own game engine, I was able to transform one of my
              app pages into a minigame that allows the user to earn coins to be used in the shop. In this minigame, asteroids fly across the screen and the user must drag their Bloot to avoid them, while
              also collecting coins. The shared preferences package was used in order to save data whenever it changed. When the app is reloaded or restarted, the data persists and still applies both visually
              and within the code. Another large component of this app is the custom assets. I created all of the assets for the game using Aseprite. When deciding what kinds of backgrounds and shop items to include in-game,
                I prioritized the "galaxy" concept I associated with Bloot. Importantly, I wanted the app to have a playful feel, so I kept that in mind when making choices on my styling.
              </p>
              </>}
          />

          <Project
            img={blootlife}
            images={[blootlifefigma, launchhomeshop, gamepg, itemequip, homeloadassets, shopassets, gameassets]}
            alt={["figma sketch", "launch, home, and shop pages", "game page", "home/shop page after equipping an item", "home page assets","shop page assets","game page assets"]}
            title="Harmonize"
            date="Nov - Dec 2026"
            skills={<ul className='proj-skill'><li>HTML</li>
              <li>CSS</li><li>Javascript</li><li>React</li></ul>}
            oneliner={<p>I created a web application for rating songs using Express.js server architecture and a React.js front-end.
              Created in IGME 430: Rich Media Web App Development II.
            </p>}
            desc={<><p> Inspired by my interest in music, I wanted to create an application for users to share their opinions on songs 
              and see what others had to say. </p>
              </>}
          />


          <Project
            img={hifihome}
            images={[initialsketchmycta, lofimycta, hifihomemycta, hifisubmissionsmycta, hififeedbackmycta]}
            alt={["initial planning sketch", "figma lo-fi prototype", "axure hi-fi home page", "hi-fi submissions page", "hi-fi feedback page"]}
            title="MyCourses TA Workflow"
            date="April 2026"
            skills={<ul className='proj-skill'><li>Figma</li>
              <li>Axure</li></ul>}
            oneliner={<p>This hi-fi prototype proposes an updated user flow of the MyCourses Teaching Assistant view.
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
            images={[startpg, customizepg, completepg, homebloots, blootmakersketch]}
            alt={["initial planning sketch", "figma lo-fi prototype", "axure hi-fi home page", "hi-fi submissions page", "hi-fi feedback page"]}
            title="Bloot Maker"
            date="December 2025"
            skills={<ul className='proj-skill'><li>HTML</li>
              <li>CSS</li><li>Javascript</li></ul>}
            oneliner={<p>This website displays an avatar creator experience based on an original character named Bloot.
            </p>}
            desc={<p> For this solo class project, I decided to build upon a character I created my freshman year named Bloot. I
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

          <Project
            img={kaycrochetsmain}
            images={[kaycrochetsmain, phase2mobile, phase1, phase2sketch]}
            alt={["kaycrochets landing page", "phase 2 mobile view", "phase 1 original vs html/css recreation", "phase 2 initial layout sketch"]}
            title="KayCrochets"
            date="October 2025"
            skills={<ul className='proj-skill'><li>HTML</li>
              <li>CSS</li></ul>}
            oneliner={<p>This website reflects proper usage of responsive design, utilizing HTML and CSS to reformat layouts and
              resize elements appropriately for various browser sizes. Completed in IGME 235: Introduction to Web
              Technology for Game Developers.</p>}
            desc={<p> For this solo class project, I decided to make my website focused on one of my favorite hobbies: crocheting.
              After completing Phase 1 of the project, where we were tasked to digitally recreate a layout from a printed
              media source, we then moved into Phase 2, in which we redesigned our digital layout to display our own
              content. I wanted to keep the magazine feel of the original, so I continued to use the column look from
              Phase 1. I chose a playful color palette and fonts to reflect the feeling I wanted to invoke within the
              user. Throughout the process of completing this project, I learned how to effectively use CSS flexboxes and
              grids to develop website page layouts.
            </p>}
          />

          <Project
            img={illitposter}
            images={[illitposter, p1hposter, katseyeposter, beaposter, andteamposter]}
            alt={["'jellyous' by ILLIT inspired poster", "'DUH!' by P1Harmony inspired poster", "'Gnarly' by Katseye inspired poster'", "'Beaches' by Beabadoobee inspired poster'", "'Go In Blind' by &Team inspired poster"]}
            title="Music Posters"
            date="May 2025 (Ongoing)"
            skills={<ul className='proj-skill'><li>Photoshop</li>
              <li>Illustrator</li></ul>}
            oneliner={<p>I created a Redbubble account to share posters I've been creating in my free time.
            </p>}
            desc={<p> I love music. And, I love design. After taking Digital Survey I and II my freshman year and getting
              comfortable with Adobe Photoshop and Illustrator, I decided to build upon my skills while doing something I
              enjoy. So, since completing my first year of college, I have been designing posters digitally and selling
              them through Redbubble. I create posters based on my personal music taste, as well as any music artists that
              inspire me. Since launching my account, I have sold over 65 products and made over $130 in profit. I hope to
              continue creating music posters throughout college and beyond as a way to refine my skills and promote
              artists I admire.
            </p>}
          />

          <Project
            img={wicaroundtheworld}
            images={[wicaroundtheworld, wiciran]}
            alt={["site map home page", "iran page"]}
            title="Women in Computing Around the World"
            date="March 2025"
            skills={<ul className='proj-skill'><li>Figma</li>
              <li>HTML</li><li>CSS</li></ul>}
            oneliner={<p>This website prototype highlights various women from around the world who have contributed to the
              field of computing. Created and presented at RIT’s first annual Women, Gender and Sexuality Studies
              Symposium, this group project features an interactive map that takes users to the profiles of various
              notable women from the country selected.
            </p>}
            desc={<><p> For this project, my two groupmates and I used Figma to design our prototype’s layout. Our project’s
              purpose was to educate others about women who have made an impact on the field of computing in an
              engaging way. We began by finding a color palette that would appropriately convey our goal. Then, we
              did research on different countries and their percentages of women who pursue computer science
              degrees in college. From there, we searched for specific women from
              these countries that have engaged in the world of computing in impactful ways. We created a template
              for the biography pages and applied it for all the women we researched. The main feature of our
              prototype is a world map that, when hovered over at designated countries, reveals the country name.
              When clicked, the user is led to a biography page on a woman in computing from that country.
              Throughout this project, I learned how to effectively engage an audience using UI
              features.</p>
              <p>In December 2025, I built upon this prototype and developed it into a website. </p></>}
          />

          <Project
            img={prettyboygrp}
            images={[prettyboygrp, prettyboysolo, popthumbnail, agassythumbnail, lovedivethumbnail]}
            alt={["Group concept photo for 'Pretty Boy' by P1Harmony film cover", "Solo concept photo for 'Pretty Boy' by P1Harmony film cover", "Thumbnail and video link to 'POP!' by NAYEON film cover", "Thumbnail and video link to 'AGASSY' by SOOJIN film cover","Thumbnail and video link to 'LOVE DIVE' by IVE film cover"]}
            title="NOVA Dance Crew (Film Team)"
            date="August 2024 (Ongoing)"
            skills={<ul className='proj-skill'><li>Photoshop</li>
              <li>Illustrator</li></ul>}
            oneliner={<p>I am the Film Team lead for RIT's NOVA Dance Crew, involved in planning, filming, and promoting the club.
            </p>}
            desc={<p> As a fan of both dance and K-Pop, I joined NOVA Dance Crew my freshman year to further pursue my interests. Not only am I a performer,
              but I am also a member of the club's E-Board subsection, Film Team. I help film bi-weekly workshops and create thumbnails to be posted on Youtube.
              Additionally, I help film and plan the logistics and promotion of 1-2 film covers per semester. As of August 2026, I was promoted to Film Team Lead.
              I now have the same responsibilities, alongside assigning tasks to other members and facilitating the creation of promotional reels for our club.
              I edit these film covers using Premiere Pro and Capcut. I also use Photoshop, Illustrator, and Adobe Express to edit concept photos for film covers
              to be posted on the club's Instagram.
            </p>}
          />

        </div>
      </section>
      <section id="contact">
        <h1>Contact Me!</h1>
        <ul id="links">
          <li> <a href="" target="_blank"
            onClick={() => window.open('https://mail.google.com/mail/?view=cm&fs=1&to=kr7284@rit.edu')}>Email</a></li>
          <li><a href="https://linkedin.com/in/kaylah-rouzier" target="_blank">LinkedIn</a></li>
          <li><a href="https://github.com/kaylahr-28" target="_blank">GitHub</a></li>
        </ul>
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
