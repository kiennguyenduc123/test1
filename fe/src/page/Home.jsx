import hero from '../assets/hero.svg'
const Home = () => {
    return (
        <>
           <div className='max-w-[988px] mx-auto flex-1 w-full flex flex-col 
            items-center justify-center px-4 gap-2 lg:flex-row'>
                <div className='relative w-[240px] h-[240px] lg:w-[424px] lg:h-[424px] mb-8 lg:mb-0'>
                   <img src={hero} alt="Hero" className="w-full h-full object-contain" />               
                </div>
                
                <div className='flex flex-col items-center gap-y-8'>
                    <h1 className='text-xl lg:text-3xl
                     font-bold text-neutral-600 max-w-[480px] text-center whitespace-pre-line'>
                        Learn, practice and master new languages with
                        Lingo.
                     </h1>

                    <button className='bg-green-600 hover:bg-green-700 w-[432px] text-white
                     px-6 py-3 rounded-full font-semibold transition-colors duration-200'>
                        Get Started
                    </button>

                    <button className='w-full text-blue-500 font-bold text-lg'>I ALREADY HAVE AN ACCOUNT</button>
                </div>
                  
          
           </div>
        </>
    )
}

export default Home;