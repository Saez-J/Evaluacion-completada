import { Link } from 'react-router' 

const Nav = () => {
  return (
    <nav className="bg-[#5d595c] text-white shadow-md w-64 min-h-screen p-6 flex flex-col justify-between shrink-0 border-r border-white/10">
      <div className="space-y-8">
        <div className="text-xl font-bold tracking-wide pt-4 pl-2">
          Evaluacion de Jared
        </div>

        <ul className="flex flex-col gap-3">
          <li>
            <Link 
              to="/home" 
              className="block w-full bg-[#757276] text-sm text-slate-100 py-3 px-5 rounded-xl font-medium tracking-wide text-left transition hover:bg-[#686569]"
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/products" 
              className="block w-full bg-[#757276] text-sm text-slate-100 py-3 px-5 rounded-xl font-medium tracking-wide text-left transition hover:bg-[#686569]"
            >
              Users
            </Link>
          </li>
        </ul>
      </div>

      <div className="pb-4 text-xs text-slate-400 pl-2">
        v1.0.0
      </div>
    </nav>
  )
}

export default Nav