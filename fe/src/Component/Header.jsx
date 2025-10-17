import mascot from '../assets/mascot.svg'
import { Link } from 'react-router-dom'
const Header = () => {
    return ( 
      <header className="h-20 w-full border-b-2 border-slate-200 px-4">
            <div className="lg:max-w-screen-lg mx-auto flex items-center h-full justify-between">

                <div className="pt-8 pl-2 pb-7 flex items-center gap-x-3">
                    <img src= {mascot} alt="Mascot" height={40} width={40} />
                    <h1 className="text-2xl font-extrabold text-green-600 tracking-wide ">Lingo</h1>
                </div>
            
                <div className="w-auto h-auto gap-x-6">
                    <Link
                        to="/auth/login"
                        className="border-none text-zinc-400 px-6 py-2 rounded-lg
                        hover:bg-zinc-200 transition-colors duration-200 inline-block"
                    >
                        LOGIN
                    </Link>
                </div>

            </div>
      </header>
    )
}


export default Header;