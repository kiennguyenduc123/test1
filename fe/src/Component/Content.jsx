import React from "react";
import { Outlet } from "react-router-dom";
const Content = ({children}) => {
    return (
        <div className="content">
            {children}
        </div>
    );
}

export default Content;