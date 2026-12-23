import { useState } from 'react'
import myImage from './assets/DSCF9177.jpg'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
  <div className="bg-slate-900 text-white min-h-screen flex flex-col items-center justify-center">
    <div>
      <div className="hero flex flex-row gap-10">
        <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-100">
          <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-100 shadow-yellow-200/50"></div>
        </div>
        <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-gray-300 to-gray-50">
          <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-gray-300 to-gray-50 shadow-yellow-200/50"><img
            src={myImage}
            className="w-full h-full object-cover rounded-full object-top"
            alt="William Ehud Gunawan"
          /></div>    
        </div>
        
        <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-100">
          <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-100 shadow-yellow-200/50"></div>
        </div>
        <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-100">
        <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-100 shadow-yellow-200/50"></div>
        </div>
        <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-100">
          <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-100 shadow-yellow-200/50"></div>
        </div>
        <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-10OTH shadow-yellow-20₀/5₀">
          <div className="w-[170px] h-[260px] rounded-full border-[10px] border-slate-900 bg-gradient-to-b from-yellow-400 to-orange-10OTH shadow-yellow-20₀/5₀"></div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex flex-row justify-between">
          <h1 className="text-yellow-400 font-semibold italic text-4xl text-shadow-lg text-shadow-yellow-400/50 ">
            William Ehud Gunawan, IT Staff and Web Developer
          </h1>
          <div className="flex flex-row gap-5">
          <ul>
            <li>
               <a href="https://github.com/williamjyp/" target="_blank">
                 <svg
                   className="fill-yellow-400 hover:fill-yellow-300 transition-colors"
                   role="presentation"
                   aria-hidden="true" width="24" height="24" 
                 >
                   <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path>
                 </svg>
               </a>
             </li>
             <li>
               <a href="https://www.linkedin.com/in/willaim-ehud-gunawan-14010b271" target="_blank">
                 <svg
                   className="button-icon fill-yellow-400 hover:fill-yellow-300 transition-colors"
                   role="presentation"
                   aria-hidden="true" width="24" height="24"
                 >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                 </svg>
               </a>
             </li>
          </ul>
          </div>
        </div>

        <div className="text-yellow-200 flex flex-row justify-between">
          <code>Universitas Widya Kartika - IT Staff Web Developer</code> <p>2024-2026</p>
        </div>

        <p>|</p>
        <p>|</p>
        <p>|</p>

        <div className="text-yellow-200 flex flex-row justify-between text-3xl text-shadow-lg text-shadow-yellow-400/50">
          <code>Open To Work</code> <p>2026</p>
        </div>
      </div>
    </div>

    
  </div>
    // <>
    //   <section id="center">
    //     <div className="hero">
    //       <img src={heroImg} className="base" width="170" height="179" alt="" />
    //       <img src={reactLogo} className="framework" alt="React logo" />
    //       <img src={viteLogo} className="vite" alt="Vite logo" />
    //     </div>
    //     <div>
    //       <h1>Get started</h1>
    //       <p>
    //         Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
    //       </p>
    //     </div>
    //     <button
    //       type="button"
    //       className="counter"
    //       onClick={() => setCount((count) => count + 1)}
    //     >
    //       Count is {count}
    //     </button>
    //   </section>

    //   <div className="ticks"></div>

    //   <section id="next-steps">
    //     <div id="docs">
    //       <svg className="icon" role="presentation" aria-hidden="true">
    //         <use href="/icons.svg#documentation-icon"></use>
    //       </svg>
    //       <h2>Documentation</h2>
    //       <p>Your questions, answered</p>
    //       <ul>
    //         <li>
    //           <a href="https://vite.dev/" target="_blank">
    //             <img className="logo" src={viteLogo} alt="" />
    //             Explore Vite
    //           </a>
    //         </li>
    //         <li>
    //           <a href="https://react.dev/" target="_blank">
    //             <img className="button-icon" src={reactLogo} alt="" />
    //             Learn more
    //           </a>
    //         </li>
    //       </ul>
    //     </div>
    //     <div id="social">
    //       <svg className="icon" role="presentation" aria-hidden="true">
    //         <use href="/icons.svg#social-icon"></use>
    //       </svg>
    //       <h2>Connect with us</h2>
    //       <p>Join the Vite community</p>
    //       <ul>
    //         <li>
    //           <a href="https://github.com/vitejs/vite" target="_blank">
    //             <svg
    //               className="button-icon"
    //               role="presentation"
    //               aria-hidden="true"
    //             >
    //               <use href="/icons.svg#github-icon"></use>
    //             </svg>
    //             GitHub
    //           </a>
    //         </li>
    //         <li>
    //           <a href="https://chat.vite.dev/" target="_blank">
    //             <svg
    //               className="button-icon"
    //               role="presentation"
    //               aria-hidden="true"
    //             >
    //               <use href="/icons.svg#discord-icon"></use>
    //             </svg>
    //             Discord
    //           </a>
    //         </li>
    //         <li>
    //           <a href="https://x.com/vite_js" target="_blank">
    //             <svg
    //               className="button-icon"
    //               role="presentation"
    //               aria-hidden="true"
    //             >
    //               <use href="/icons.svg#x-icon"></use>
    //             </svg>
    //             X.com
    //           </a>
    //         </li>
    //         <li>
    //           <a href="https://bsky.app/profile/vite.dev" target="_blank">
    //             <svg
    //               className="button-icon"
    //               role="presentation"
    //               aria-hidden="true"
    //             >
    //               <use href="/icons.svg#bluesky-icon"></use>
    //             </svg>
    //             Bluesky
    //           </a>
    //         </li>
    //       </ul>
    //     </div>
    //   </section>

    //   <div className="ticks"></div>
    //   <section id="spacer"></section>
    // </>
  )
}

export default App
