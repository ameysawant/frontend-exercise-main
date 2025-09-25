import React from 'react';
import { Outlet } from 'react-router-dom';
const MainLayout: React.FC = () => {
    return (
        <>
            <main className="dvMain">
                <Outlet />
            </main>
        </>
    );
};

export default MainLayout;
