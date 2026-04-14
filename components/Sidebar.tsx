import { FileEdit } from 'lucide-react'
import React from 'react'

const Sidebar = ({ className }: { className?: string }) => {
  return (
    <div className={`flex flex-col h-full bg-[#0b1733] border-r border-white/10 text-white md:w-64 w-full ${className || ''}`}>
      <div className='p-4 text-xl font-bold'>AI CHAT</div>
      <div className='mt-4 flex items-center space-x-2 p-4 text-lg font-semibold cursor-pointer'>
        <FileEdit className='w-4 h-4' />
        <span>New Chat</span>
      </div>
      <div className='flex-1 overflow-y-auto'>
        <h1 className='px-4 mt-4 text-gray-400 text-sm font-semibold cursor-pointer'>Recent History</h1>
        <ul className='space-y-2 p-2'>
          <li className='p-2 hover:bg-white/10 rounded cursor-pointer'>Mern Stack roadmap</li>
          <li className='p-2 hover:bg-white/10 rounded cursor-pointer'>What is Next js</li>
          <li className='p-2 hover:bg-white/10 rounded cursor-pointer'>Next js vs React js</li>
        </ul>
      </div>
      <div className='p-4 text-sm text-gray-400'>
        Settings & Help
      </div>
    </div>
  )
}

export default Sidebar
