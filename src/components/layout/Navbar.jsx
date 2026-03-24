import React from 'react';
import { HiOutlineSun, HiOutlineMoon, HiSearch, HiOutlineBookmark } from 'react-icons/hi';
import { useAppContext } from '../../context/AppContext';

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const { isDarkMode, toggleDarkMode, bookmarks } = useAppContext();

  return (
    <nav className="sticky top-0 z-50 glass px-4 py-3 mb-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = '/'}>
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
            <span className="font-bold text-xl leading-none">i</span>
          </div>
          <span className="font-bold text-xl hidden sm:block tracking-tight">Prep<span className="text-primary-500">Dash</span></span>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md relative">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-full pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary-500 transition-all outline-none"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button 
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
            title="Bookmarks"
          >
            <HiOutlineBookmark className="w-6 h-6" />
            {bookmarks.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-primary-500 text-white text-[10px] flex items-center justify-center rounded-full">
                {bookmarks.length}
              </span>
            )}
          </button>
          
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Theme"
          >
            {isDarkMode ? <HiOutlineSun className="w-6 h-6" /> : <HiOutlineMoon className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
