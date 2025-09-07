// import { React, useState } from 'react'
// import { Home as HomeIcon, User as UserIcon, Menu, X } from "lucide-react";
// import { Link} from 'react-router-dom';
// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);



//   return (
//     <header>
//       <nav className="bg-gradient-to-r from-purple-600 to-teal-500 text-white shadow-lg hover:shadow-xl transition-shadow">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

//           {/* Logo / Brand with Icon */}
//           <div className="flex items-center space-x-2">
//             <HomeIcon className="w-6 h-6 text-purple-600" />
//             <Link to='/' className="text-2xl font-bold text-purple-600">Propertyfinder</Link>
//           </div>

//           {/* Desktop Nav */}
//           <div className="hidden md:flex space-x-6">
//             <Link to='/'

//               className="flex items-center space-x-1 text-white/90 hover:text-purple-600 transition duration-200"
//             >
//               <HomeIcon className="w-5 h-5" />
//               Home
//             </Link>
//             <Link to='/login'

//               className="flex items-center space-x-1 text-white/90 hover:text-purple-600 transition duration-200"
//             >
//               <UserIcon className="w-5 h-5" />
//               Login
//             </Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden text-white/90 hover:text-purple-600"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Dropdown */}
//         {isOpen && (
//           <div className="md:hidden bg-gradient-to-r from-purple-600 to-teal-500 text-white shadow-lg hover:shadow-xl transition-shadow px-6 py-4 space-y-4">
//             <Link to='/'
//               className="flex items-center space-x-2 text-white/90 hover:text-purple-600 transition duration-200"
//             >
//               <HomeIcon className="w-5 h-5" />
//               Home
//             </Link>
//             <Link to='/login'
//               className="flex items-center space-x-2 text-white/90 hover:text-purple-600 transition duration-200"
//             >
//               <UserIcon className="w-5 h-5" />
//               Login
//             </Link>
//           </div>
//         )}
//       </nav>
//     </header>
//   )
// }



import { React, useState } from "react";
import { Home as HomeIcon, User as UserIcon, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          {/* Logo / Brand */}
          <div className="flex items-center space-x-2">
            <HomeIcon className="w-7 h-7 text-white drop-shadow-md" />
            <Link
              to="/"
              className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300"
            >
              PropertyFinder
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 font-medium">
            <Link
              to="/"
              className="flex items-center space-x-2 text-white/90 hover:text-yellow-300 transition duration-300"
            >
              <HomeIcon className="w-5 h-5" />
              <span>Home</span>
            </Link>
            <Link
              to="/login"
              className="flex items-center space-x-2 text-white/90 hover:text-yellow-300 transition duration-300"
            >
              <UserIcon className="w-5 h-5" />
              <span>Login</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white/90 hover:text-yellow-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-xl px-6 py-4 space-y-4 rounded-b-2xl">
            <Link
              to="/"
              className="flex items-center space-x-3 text-white/90 hover:text-yellow-300 transition duration-300"
            >
              <HomeIcon className="w-5 h-5" />
              <span>Home</span>
            </Link>
            <Link
              to="/login"
              className="flex items-center space-x-3 text-white/90 hover:text-yellow-300 transition duration-300"
            >
              <UserIcon className="w-5 h-5" />
              <span>Login</span>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
