import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router';

function AppLayout() {
    return (
        <>
        <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow ">
        <Outlet /> {/* Render routed page content here */}
      </main>
      <Footer />
    </div>
        </>
    );
}

export default AppLayout;