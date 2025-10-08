import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const PublicPortal = () => {
  return (
    <div className="container mx-auto p-8 min-h-[calc(100vh-8rem)]">
      <h2 className="text-4xl font-bold text-center mb-12 text-ems-dark-blue">Public Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-2xl text-ems-dark-blue">Emergency Evacuation</CardTitle>
            <CardDescription>Request an ambulance for urgent medical transport.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="bg-ems-gold text-ems-dark-blue hover:bg-yellow-400">
              Book Now
            </Button>
          </CardContent>
        </Card>

        <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-2xl text-ems-dark-blue">Hospital Referral</CardTitle>
            <CardDescription>Arrange transport between medical facilities.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="bg-ems-gold text-ems-dark-blue hover:bg-yellow-400">
              Request Transfer
            </Button>
          </CardContent>
        </Card>

        <Card className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
          <CardHeader>
            <CardTitle className="text-2xl text-ems-dark-blue">Event Coverage</CardTitle>
            <CardDescription>Secure medical standby for your event.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="bg-ems-gold text-ems-dark-blue hover:bg-yellow-400">
              Plan Event
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="text-center mt-16">
        <h3 className="text-3xl font-bold mb-6 text-ems-dark-blue">Looking for continuous coverage?</h3>
        <Button asChild variant="outline" className="border-2 border-ems-gold text-ems-gold hover:bg-ems-gold hover:text-ems-dark-blue text-lg px-8 py-4 rounded-full">
          <Link to="/public/subscriptions">Explore Our Subscription Plans</Link>
        </Button>
      </div>
    </div>
  );
};

export default PublicPortal;