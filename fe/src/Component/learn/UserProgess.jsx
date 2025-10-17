import { Button } from "antd";
import { InfinityIcon } from "lucide-react";
import { Link } from "react-router-dom";
import point from "../../assets/points.svg";
import heart from "../../assets/heart.svg";

const UserProgress = ({ activeCourse, hearts, points, hasActiveSubscription }) => {
  const { title, imageSrc } = activeCourse;

  return (
    <div className="flex items-center justify-end gap-x-4 w-full">
      {/* Ngôn ngữ đang học */}
      <Link to="/courses">
        <Button
          type="text"
          className="flex items-center gap-x-2 h-10 hover:bg-gray-50 transition rounded-lg px-2"
        >
          <img
            src={imageSrc}
            alt={title}
            className="rounded-md border border-gray-200"
            width={32}
            height={32}
          />
        </Button>
      </Link>

      {/* Streak (nếu có thể thêm sau) */}
      <Button
        type="text"
        className="flex items-center gap-x-1 hover:bg-gray-50 transition h-10 rounded-lg px-2 text-gray-400 cursor-default"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2.2}
          stroke="currentColor"
          className="text-gray-300"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v1m0 16v1m8.66-8.34h1M3.34 12.66h-1M18.36 5.64l.7-.7M5.64 18.36l-.7.7M18.36 18.36l.7.7M5.64 5.64l-.7-.7"
          />
        </svg>
        <span className="text-sm font-medium text-gray-400">0</span>
      </Button>

      {/* Points */}
      <Link to="/shop">
        <Button
          type="text"
          className="flex items-center gap-x-1 hover:bg-blue-50 transition h-10 rounded-lg px-3 text-blue-500 font-semibold"
        >
          <img src={point} alt="Points" width={24} height={24} />
          <span className="text-sm">{points}</span>
        </Button>
      </Link>

      {/* Hearts */}
      <Link to="/shop">
        <Button
          type="text"
          className="flex items-center gap-x-1 hover:bg-rose-50 transition h-10 rounded-lg px-3 text-rose-500 font-semibold"
        >
          <img src={heart} alt="Hearts" width={24} height={24} />
          {hasActiveSubscription ? (
            <InfinityIcon className="h-4 w-4 stroke-[3]" />
          ) : (
            <span className="text-sm">{hearts}</span>
          )}
        </Button>
      </Link>
    </div>
  );
};

export default UserProgress;
