import { Link } from "react-router-dom";
import { Button } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";

const HeaderLearn = ({ title }) => {
  return (
    <div
      className="sticky top-0 z-50 flex items-center justify-between 
                 border-b border-green-600 mb-5 px-6 py-3
                 bg-[#58CC02] text-white rounded-xl shadow-lg"
    >
      {/* Nút Back */}
      <Link to="/app/courses">
        <Button
          type="text"
          size="small"
          className="flex items-center justify-center bg-transparent text-white 
                     hover:bg-green-600 hover:text-white transition-all duration-200"
        >
          <ArrowLeftOutlined className="text-white text-lg" />
        </Button>
      </Link>

      {/* Tiêu đề */}
      <h1 className="font-extrabold text-xl text-white tracking-wide">
        {title}
      </h1>

      {/* Nút hướng dẫn (giống ảnh Duolingo thật) */}
      <Button
        type="text"
        className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400
                   text-white font-semibold px-5 py-2 rounded-lg transition-all duration-200"
      >
        <span>HƯỚNG DẪN</span>
      </Button>
    </div>
  );
};

export default HeaderLearn;
