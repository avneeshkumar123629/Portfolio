import React from 'react'
import { NavLink , useLocation , useNavigate} from 'react-router-dom';

const Navabar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollTo = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="bg-gray-950 fixed top-0 left-0 right-0 z-50 h-20 flex items-center">
      <div className="flex items-center justify-between px-8 w-full">
        <ul className="flex gap-8">
          <li className="text-white text-2xl cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-500 hover:via-sky-500 hover:to-emerald-500 transition duration-300">
            <button type="button" onClick={() => handleScrollTo('home')}>Home</button>
          </li>
          <li className="text-white text-2xl cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-500 hover:via-sky-500 hover:to-emerald-500 transition duration-300">
            <button type="button" onClick={() => handleScrollTo('about')}>About</button>
          </li>
          <li className="text-white text-2xl cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-500 hover:via-sky-500 hover:to-emerald-500 transition duration-300">
            <button type="button" onClick={() => handleScrollTo('skills')}>Skills</button>
          </li>
          <li className="text-white text-2xl cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-500 hover:via-sky-500 hover:to-emerald-500 transition duration-300">
            <button type="button" onClick={() => handleScrollTo('projects')}>Projects</button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navabar
