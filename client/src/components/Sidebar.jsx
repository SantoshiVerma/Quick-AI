import React from 'react';
import { useUser, useClerk, Protect } from '@clerk/clerk-react';
import { NavLink } from 'react-router-dom';
import {
  Eraser, FileText, Hash, House, Image,
  Scissors, SquarePen, Users, LogOut
} from 'lucide-react';

const navItems = [
  { to: '/ai', label: 'Dashboard', Icon: House },
  { to: '/ai/write-article', label: 'Write-Article', Icon: SquarePen },
  { to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash },
  { to: '/ai/generate-images', label: 'Genrate Images', Icon: Image },
  { to: '/ai/remove-background', label: 'Remove-Background', Icon: Eraser },
  { to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors },
  { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
  { to: '/ai/community', label: 'Community', Icon: Users },
];

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  return (
    <div
      className={`w-60 bg-white border-r border-gray-200 flex flex-col justify-between items-center max-sm:absolute top-14 bottom-0 
      ${sidebar ? 'translate-x-0' : 'max-sm:-translate-x-full'} 
      transition-all duration-300 ease-in-out z-20`}
    >
      {/* Profile Section */}
      <div className='my-7 w-full'>
        <img
          src={user.imageUrl}
          alt="User avatar"
          className='w-8 h-8 rounded-full mx-auto'
        />
        <h1 className="mt-2 text-center font-semibold text-gray-800 text-sm">
          {user.fullName}
        </h1>

        {/* Navigation Items */}
        <div className="mt-6 px-4 flex flex-col gap-2">
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/ai'}
              onClick={() => setSidebar(false)}
              className={({ isActive }) =>
                `px-3.5 py-2.5 flex items-center gap-3 rounded-md font-medium text-sm transition 
                 ${isActive ? 'bg-gradient-to-r from-[#3c81F6] to-[#9234EA] text-white' : 'text-gray-700 hover:bg-gray-100'}`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom User Info & Logout */}
      <div className='w-full border-t border-gray-200 p-4 px-6 flex items-center justify-between'>
        <div onClick={openUserProfile} className='flex gap-2 items-center cursor-pointer'>
          <img src={user.imageUrl} className='w-8 h-8 rounded-full' alt="" />
          <div>
            <h1 className='text-sm font-medium'>{user.fullName}</h1>
            <p className='text-xs text-gray-500'>
              <Protect plan='premium' fallback="Free">Premium</Protect>
            </p>
          </div>
        </div>
        <LogOut
          onClick={signOut}
          className='w-5 h-5 text-gray-400 hover:text-gray-700 transition cursor-pointer'
        />
      </div>
    </div>
  );
};

export default Sidebar;
