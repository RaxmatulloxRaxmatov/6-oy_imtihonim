import React from 'react'
import { Search, User, Settings } from "lucide-react";

const header = ({children1, children2}) => {
  return (
    <header className="pl-70 w-full flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#0a1435] to-[#081029]">
          <div>
            <p className="text-xs text-white/70">
              Pages / <span className="text-white">{children2}</span>
            </p>
            <h1 className="text-sm font-semibold text-white">{children1}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-3 py-1.5 backdrop-blur-sm">
              <Search size={16} className="text-white/50" />
              <input
                type="text"
                placeholder="Type here..."
                className="bg-transparent text-white text-sm pl-2 outline-none placeholder-white/50"
              />
            </div>
            <button className="text-sm text-white hover:underline">
              Sign In
            </button>
            <User
              size={18}
              className="text-white/70 hover:text-white cursor-pointer"
            />
            <Settings
              size={18}
              className="text-white/70 hover:text-white cursor-pointer"
            />
          </div>
        </header>
  )
}

export default header