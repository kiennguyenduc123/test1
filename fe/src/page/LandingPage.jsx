import Header from "../Component/Header.jsx";
import { Outlet } from "react-router-dom";
import Content from "../Component/Content.jsx";
import Footer from "../Component/Footer.jsx";
const LandingPage = () => {
    return (
        <>
        <div className="flex flex-col min-h-screen">
            <Header />

            {/* Nội dung co giãn */}
            <main className="flex-1">
                <Content>
                    <Outlet />
                </Content>
            </main>

            <Footer />
        </div>
        </>
    )
}

export default LandingPage;