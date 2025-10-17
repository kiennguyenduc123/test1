import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";
import Home from "./page/Home.jsx";
import Login from "./page/Login.jsx";
import SignUp from "./page/Signup.jsx";
import LandingPage from "./page/LandingPage.jsx";
import MainLayout from "./Component/MainLayout.jsx";
import LearnPage from "./Component/learn/LearnPage.jsx";
import { AuthProvider } from "./Context/AuthContext.jsx";
import CoursesPage from "./Component/courses/CoursePage.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
      <BrowserRouter>
      <AuthProvider>
      <Routes>
        <Route path="auth" element={<Outlet />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<SignUp />}/>
        </Route>

        <Route path="/" element={<LandingPage />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
        </Route>

        <Route path="/app" element={<MainLayout />}>
          <Route path="learn" element={<LearnPage />} />
          <Route path="courses" element={<CoursesPage/>}/>
          {/* <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="quests" element={<QuestsPage />} />
          <Route path="shop" element={<ShopPage />} /> */}
        </Route>
      </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
