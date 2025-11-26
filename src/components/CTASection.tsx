"use client";

import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="bg-[#ffd234] py-20">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-6">
            Start to Speakeasy!
          </h2>
          <p className="text-black text-lg md:text-xl mb-8">
            Create great integration experiences for your APIs
          </p>
          <Button
            className="bg-black hover:bg-zinc-800 text-white font-medium px-8 py-6 text-base rounded-lg"
          >
            Try now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
