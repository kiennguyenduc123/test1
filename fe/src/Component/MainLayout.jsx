import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const { Sider, Content } = Layout;

const layoutStyle = {
  borderRadius: 15,
  width: "100vw",
  minHeight: "100vh",
  overflow: "hidden",
  position: "relative",
};

const siderStyle = {
  textAlign: "center",
  lineHeight: "30px",
  color: "#fff",
  zIndex: 1,
  position: "sticky",
  top: 0,
  height: "100vh", // full chiều cao
};

const contentStyle = {
  lineHeight: "25px",
  height: "100vh",
  color: "#000",
  overflow: "auto",
  padding: "20px",
  background: "#f9fafb", // bg-gray-50
};

const MainLayout = () => {
  return (
    <Layout style={layoutStyle}>
      {/* Sidebar */}
      <Sider width="15%" style={siderStyle}>
        <Sidebar />
      </Sider>

      {/* Content */}
      <Content style={contentStyle}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default MainLayout;
