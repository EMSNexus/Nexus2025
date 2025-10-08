import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

const SubscriptionsPage = () => {
  const plans = [
    {
      name: 'Individual',
      coverage: 'Annual',
      cost: '2,000',
      features: ['Annual coverage for one individual', 'Emergency evacuation discounts'],
    },
    {
      name: 'Home',
      coverage: 'Home vicinity',
      cost: '5,000',
      features: ['Coverage for home residents', 'Home vicinity emergency evacuation'],
    },
    {
      name: 'Workplace',
      coverage: 'Workplace vicinity',
      cost: '50,000',
      features: ['Coverage for employees at workplace', 'Workplace vicinity emergency evacuation'],
    },
    {
      name: 'School',
      coverage: 'School vicinity + 3 free events/year',
      cost: '130,000',
      features: ['Coverage for students/staff at school', 'School vicinity emergency evacuation', '3 free event coverages per year'],
    },
  ];

  return (
    <div className="container mx-auto p-8 min-h-[calc(100vh-8rem)]">
      <h2 className="text-4xl font-bold text-center mb-12 text-ems-dark-blue">Our Subscription Plans</h2>
      <p className="text-xl text-center mb-10 text-gray-700">Choose the plan that best fits your needs for continuous peace of mind.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan, index) => (
          <Card key={index} className="flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-ems-dark-blue mb-2">{plan.name}</CardTitle>
              <CardDescription className="text-lg text-gray-600">{plan.coverage}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-center text-5xl font-extrabold text-ems-gold mb-6">
                Ksh {plan.cost}
              </div>
              <ul className="space-y-3 text-gray-700">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="pt-6">
              <Button className="w-full bg-ems-gold text-ems-dark-blue hover:bg-yellow-400 text-lg py-6">
                Subscribe Now
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="text-center mt-16 text-gray-600">
        <p className="text-lg">For offline payments (invoice, cheque, bank transfer), please contact our support team.</p>
      </div>
    </div>
  );
};

export default SubscriptionsPage;