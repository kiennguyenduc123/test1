import { NavLink } from "react-router-dom";
import {
  BookOutlined,
  TrophyOutlined,
  FireOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";
import mascot from "../assets/mascot.svg";

const Sidebar = () => {
  const menuItems = [
    { name: "Learn", path: "/app/learn", icon: <BookOutlined /> },
    { name: "Leaderboard", path: "/app/leaderboard", icon: <TrophyOutlined /> },
    { name: "Quests", path: "/app/quests", icon: <FireOutlined /> },
    { name: "Shop", path: "/app/shop", icon: <ShoppingCartOutlined /> },
  ];

  return (
    <aside className="h-screen w-64 bg-white border-r-2 border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 p-6 border-b-2 border-gray-200">
        <img src={mascot} alt="Mascot" className="w-10 h-10" />
        <h1 className="text-2xl font-extrabold text-green-600">Lingo</h1>
      </div>

      {/* Menu */}
      <nav className="flex flex-col p-4 gap-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition-all
               ${
                 isActive
                   ? "border-2 border-green-400 text-green-600 bg-green-50"
                   : "text-gray-600 hover:bg-gray-100"
               }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
