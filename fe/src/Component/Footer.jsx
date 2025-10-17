import { Button } from "antd";
import croatia from "../assets/hr.svg";
import france from "../assets/fr.svg";
import spanish from "../assets/es.svg";
import japan from "../assets/jp.svg";
import italy from "../assets/it.svg";
const Footer = () => {
    return (
        <>
        <footer className="hidden lg:block h-20 w-full border-t-2 border-slate-200 p-2">
            <div className="max-w-screen-lg mx-auto flex items-center h-full justify-evenly">
                <Button
                    type="link"
                    className="group flex items-center gap-2 text-gray-500
                     transition-all duration-300 ease-in-out px-4 py-2 rounded-lg"
                >
                    <div
                        className="flex items-center gap-2 px-3 py-1 rounded-lg 
                       group-hover:bg-green-100 group-hover:scale-105 
                       transition-all duration-300 ease-in-out"
                    >
                        <img
                            src={croatia}
                            alt="Croatia"
                            height={24}
                            width={32}
                        className="rounded-sm transition-transform duration-300 group-hover:scale-110"
                        />
                         <span className="text-sm font-medium text-gray-500 
                         group-hover:text-[#58cc02] transition-colors duration-300">CROATIAN</span>
                    </div>
                </Button>

                <Button
                    type="link"
                    className="group flex items-center gap-2 text-gray-500
                     transition-all duration-300 ease-in-out px-4 py-2 rounded-lg"
                >
                    <div
                        className="flex items-center gap-2 px-3 py-1 rounded-lg 
                       group-hover:bg-green-100 group-hover:scale-105 
                       transition-all duration-300 ease-in-out"
                    >
                        <img
                            src={france}
                            alt="France"
                            height={24}
                            width={32}
                        className="rounded-sm transition-transform duration-300 group-hover:scale-110"
                        />
                         <span className="text-sm font-medium text-gray-500 
                         group-hover:text-[#58cc02] transition-colors duration-300">FRANCE</span>
                    </div>
                </Button>


                   <Button
                    type="link"
                    className="group flex items-center gap-2 text-gray-500
                     transition-all duration-300 ease-in-out px-4 py-2 rounded-lg"
                >
                    <div
                        className="flex items-center gap-2 px-3 py-1 rounded-lg 
                       group-hover:bg-green-100 group-hover:scale-105 
                       transition-all duration-300 ease-in-out"
                    >
                        <img
                            src={spanish}
                            alt="Spanish"
                            height={24}
                            width={32}
                        className="rounded-sm transition-transform duration-300 group-hover:scale-110"
                        />
                         <span className="text-sm font-medium text-gray-500 
                         group-hover:text-[#58cc02] transition-colors duration-300">SPANISH</span>
                    </div>
                </Button>

                <Button
                    type="link"
                    className="group flex items-center gap-2 text-gray-500
                     transition-all duration-300 ease-in-out px-4 py-2 rounded-lg"
                >
                    <div
                        className="flex items-center gap-2 px-3 py-1 rounded-lg 
                       group-hover:bg-green-100 group-hover:scale-105 
                       transition-all duration-300 ease-in-out"
                    >
                        <img
                            src={italy}
                            alt="Italy"
                            height={24}
                            width={32}
                        className="rounded-sm transition-transform duration-300 group-hover:scale-110"
                        />
                         <span className="text-sm font-medium text-gray-500 
                         group-hover:text-[#58cc02] transition-colors duration-300">ITALY</span>
                    </div>
                </Button>

                   <Button
                    type="link"
                    className="group flex items-center gap-2 text-gray-500
                     transition-all duration-300 ease-in-out px-4 py-2 rounded-lg"
                >
                    <div
                        className="flex items-center gap-2 px-3 py-1 rounded-lg 
                       group-hover:bg-green-100 group-hover:scale-105 
                       transition-all duration-300 ease-in-out"
                    >
                        <img
                            src={japan}
                            alt="Japan"
                            height={24}
                            width={32}
                        className="rounded-sm transition-transform duration-300 group-hover:scale-110"
                        />
                         <span className="text-sm font-medium text-gray-500 
                         group-hover:text-[#58cc02] transition-colors duration-300">JAPAN</span>
                    </div>
                </Button>
                
            </div>
        </footer>
        </>
    )
}

export default Footer;