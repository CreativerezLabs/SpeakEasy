"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    title: "A Terraform Provider In Between Meetings",
    quote: "Thanks to Speakeasy's platform, the cost of offering a Terraform provider for Kong went from two engineers and 12 months to 'just sign off on this purchase order.' I was able to build the provider in between meetings.",
    languages: ["Terraform", "Go"],
    company: "Kong",
    link: "/customers/kong"
  },
  {
    id: 2,
    title: "How Codat Made Their API Experience Best In Class",
    quote: "Finding Speakeasy has been transformational in terms of our team's velocity. We've been able to progress our roadmap faster than we thought possible. We were able to get SDKs for 3 languages in production in a couple of weeks!",
    languages: ["TypeScript", "Python", "Go", "Java", "C#"],
    company: "Codat",
    link: "/customers/codat"
  },
  {
    id: 3,
    title: "A Terraform provider with hundreds of resources -- in just a few weeks",
    quote: "Epilot supports complex use cases for their clients, that means complex infrastructure provisioning. Fortunately Terraform makes their lives easier, and Speakeasy makes their Terraform easy",
    languages: ["Terraform", "Python", "Java"],
    company: "Airbyte",
    link: "/customers/airbyte"
  },
  {
    id: 4,
    title: "Powering modern financial experiences for $123B of assets",
    quote: "Automating our SDK production with Speakeasy allows us to cost-effectively cover our customers' language requirements and ease their integration cost quite a bit.",
    languages: ["TypeScript", "Python", "Java"],
    company: "Apex",
    link: "/customers/apex"
  }
];

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-[#080808] to-[#141414]">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-6">
            End-to-End Testing
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Developer-friendly workflows that enforce API standards and protect against breaking changes
          </p>
        </div>

        <div className="relative">
          <Card className="bg-[#1a1a1a] border-zinc-800 p-8 rounded-lg max-w-4xl mx-auto">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
              {testimonials[activeTestimonial].title}
            </h3>
            <blockquote className="text-gray-300 text-lg mb-8 italic">
              "{testimonials[activeTestimonial].quote}"
            </blockquote>
            <div className="flex flex-wrap gap-2 mb-4">
              <p className="text-gray-500 text-sm">Languages used:</p>
              {testimonials[activeTestimonial].languages.map((lang) => (
                <span
                  key={`${testimonials[activeTestimonial].id}-${lang}`}
                  className="bg-speakeasy-darkgray text-gray-300 px-3 py-1 text-xs rounded-full"
                >
                  {lang}
                </span>
              ))}
            </div>
            <div className="flex justify-between items-center">
              <a
                href={testimonials[activeTestimonial].link}
                className="text-[#ffd234] hover:underline text-sm font-medium"
              >
                Case study
              </a>
              <div className="flex items-center space-x-2">
                <button
                  onClick={prevTestimonial}
                  className="p-1 rounded-full bg-speakeasy-darkgray text-gray-400 hover:text-white"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="text-gray-500 text-sm">
                  {activeTestimonial + 1} / {testimonials.length}
                </div>
                <button
                  onClick={nextTestimonial}
                  className="p-1 rounded-full bg-speakeasy-darkgray text-gray-400 hover:text-white"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
