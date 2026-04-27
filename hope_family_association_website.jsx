import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function HopeFamilyWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-4"
        >
          Hope Family
        </motion.h1>
        <p className="text-lg max-w-xl mx-auto">
          Empowering communities in Cameroon through education, support, and opportunity.
        </p>
        <Button className="mt-6 bg-white text-blue-600">Donate Now</Button>
      </section>

      {/* About Section */}
      <section className="py-12 px-6 max-w-5xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">About Us</h2>
        <p>
          Hope Family is a non-profit association dedicated to improving lives in Cameroon.
          We focus on providing educational resources, food assistance, and community
          development programs to support vulnerable families.
        </p>
      </section>

      {/* Programs Section */}
      <section className="py-12 px-6 bg-white">
        <h2 className="text-2xl font-semibold text-center mb-8">Our Programs</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: "Education Support",
              desc: "Providing school supplies and scholarships to children.",
            },
            {
              title: "Food Assistance",
              desc: "Helping families with essential food supplies.",
            },
            {
              title: "Community Development",
              desc: "Supporting local initiatives for sustainable growth.",
            },
          ].map((program, index) => (
            <Card key={index} className="rounded-2xl shadow-md">
              <CardContent className="p-4">
                <h3 className="font-bold text-lg mb-2">{program.title}</h3>
                <p>{program.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 text-center">
        <h2 className="text-2xl font-semibold mb-4">Get Involved</h2>
        <p className="mb-6">Join us in making a difference.</p>
        <div className="flex justify-center gap-4">
          <Button>Donate</Button>
          <Button variant="outline">Volunteer</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>© {new Date().getFullYear()} Hope Family. All rights reserved.</p>
      </footer>
    </div>
  );
}
