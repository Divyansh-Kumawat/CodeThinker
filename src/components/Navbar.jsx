import React from 'react'
import { Lightbulb, Flame, Sun } from 'lucide-react';
// This function returns a Navbar component
const Navbar = ({ theme = 'dark', toggleTheme = () => {}, route = 'home', setRoute = () => {} }) => {
  // Return a JSX element
  return (
    <>
      <div className="nav flex items-center justify-between h-[90px] bg-zinc-900" style={{padding:"0px 150px"}}>
        <div className="logo flex items-center gap-[10px]">
          <Lightbulb color='#eaff00ff'/>
          <Flame size={30} color='#ea4e33ff'/>
          <Lightbulb color='#eaff00ff'/>
          <span className="text-2xl font-bold text-white ml-2">CodeThinker</span>
        </div>

        {/* simple navigation links */}
        <div className="nav-links flex items-center gap-[20px]">
          <button
            onClick={() => setRoute('home')}
            className="px-3 py-1 rounded"
            style={{ color: route === 'home' ? '#ea4e33ff' : '#fff', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            Home
          </button>
          <button
            onClick={() => setRoute('about')}
            className="px-3 py-1 rounded"
            style={{ color: route === 'about' ? '#ea4e33ff' : '#fff', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            About
          </button>
        </div>

        <div className="icons flex items-center gap-[20px]">
          <i
            onClick={toggleTheme}
            className='cursor-pointer transition-all'
            title="Toggle theme"
            style={{ color: theme === 'dark' ? '#fbbf24' : '#ea4e33ff' }}
          >
            <Sun />
          </i>
        </div>
      </div>
    </>
  )
}

export default Navbar