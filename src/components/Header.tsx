import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Header = () => {
  return (
    <header className="bg-ems-dark-blue text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <img src="/placeholder.svg" alt="EMS Nexus Logo" className="h-8 w-8 text-ems-gold" /> {/* Placeholder for logo */}
          <div>
            <h1 className="text-2xl font-bold text-ems-gold">EMS Nexus</h1>
            <p className="text-sm text-gray-300 hidden md:block">Connecting People to Lifesaving Care</p>
          </div>
        </Link>
        <nav className="space-x-4">
          <Button variant="ghost" className="text-white hover:bg-ems-gold hover:text-ems-dark-blue">
            <Link to="/public">Book Ambulance</Link>
          </Button>
          <Button variant="ghost" className="text-white hover:bg-ems-gold hover:text-ems-dark-blue">
            <Link to="/public/subscriptions">Subscriptions</Link>
          </Button>
          <Button variant="ghost" className="text-white hover:bg-ems-gold hover:text-ems-dark-blue">
            <Link to="/dashboard">Login</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;