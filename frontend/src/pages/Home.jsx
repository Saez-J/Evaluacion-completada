import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../components/nav.jsx' 

const Home = () => {
  const navigate = useNavigate() 
  const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')
  const user = localStorage.getItem('fakestore_user') || sessionStorage.getItem('fakestore_user') || ''

  useEffect(() => {
    if (!token) {
      navigate('/')
    }
  }, [navigate, token])

  const handleLogout = () => {
    localStorage.removeItem('fakestore_token')
    localStorage.removeItem('fakestore_user')
    localStorage.removeItem('fakestore_email')
    sessionStorage.removeItem('fakestore_token')
    sessionStorage.removeItem('fakestore_user')
    sessionStorage.removeItem('fakestore_email')
    navigate('/') 
  }

  return (
    <div className="flex flex-row min-h-screen bg-slate-50">
      {token && <Nav />} 
      
      <div className="flex flex-col items-center justify-center flex-grow p-4">
        <div className="w-full max-w-xl bg-[#5d595c] rounded-[2rem] p-10 shadow-xl text-white text-center">
          
          <header className="text-center">
            <h1 className="text-3xl font-bold tracking-wide">
              Bienvenido{user ? `, ${user}` : ''}
            </h1>
            <p className="mt-4 text-sm text-slate-300">
              Explora las funcionalidades y disfruta de la experiencia.
            </p>
          </header>

          <main className="mt-8">
            <button 
              onClick={handleLogout} 
              className="px-8 py-3 text-sm font-medium text-white bg-[#7679a8] rounded-xl hover:bg-[#666994] transition duration-200 shadow-md"
            >
              Cerrar Sesión
            </button>
          </main>

        </div>
      </div>
    </div>
  )
}

export default Home