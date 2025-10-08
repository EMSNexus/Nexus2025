import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import { MadeWithDyad } from './made-with-dyad';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <MadeWithDyad />
    </div>
  );
};

export default Layout;