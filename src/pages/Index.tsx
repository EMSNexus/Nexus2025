import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Index = () => {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center bg-gradient-to-br from-ems-dark-blue to-blue-900 text-white p-4">
      <div className="text-center max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-ems-gold leading-tight">
          EMS Nexus
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light">
          Connecting People to Lifesaving Care
        </p>
        <p className="text-lg md:text-xl mb-10">
          Your trusted partner for emergency medical services in Kenya. Fast, reliable, and compassionate care when you need it most.
        </p>
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <Button asChild className="bg-ems-gold text-ems-dark-blue hover:bg-yellow-400 text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
            <Link to="/public">Book an Ambulance</Link>
          </Button>
          <Button asChild variant="outline" className="border-2 border-ems-gold text-ems-gold hover:bg-ems-gold hover:text-ems-dark-blue text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
            <Link to="/public/subscriptions">View Subscriptions</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;