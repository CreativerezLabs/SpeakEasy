"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-speakeasy-black to-[#030303] -z-10" />

      {/* Yellow highlight line */}
      <div className="absolute top-48 left-1/2 transform -translate-x-1/2 w-[260px] h-1.5 bg-[#ffd234]" />

      <div className="container-custom text-center relative">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          <span className="block">Build APIs</span>
          <span className="text-[#ffd234]">devs</span>
          <span className="hero-text">love</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          The modern API toolchain — generate SDKs, docs, and agent tools. Built on OpenAPI.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button className="yellow-btn py-6 px-8 text-base font-medium w-full sm:w-auto">
            Start Generating
          </Button>
          <Button variant="outline" className="border-gray-700 hover:bg-gray-800 text-white py-6 px-8 text-base font-medium w-full sm:w-auto">
            Book demo
          </Button>
        </div>

        <div className="mt-16">
          <p className="text-gray-500 text-sm mb-6">Trusted by top API companies</p>
          <div className="flex flex-wrap justify-center gap-10 items-center">
            <Image
              src="https://ext.same-assets.com/1970301206/3132301629.svg"
              alt="Mistral logo"
              width={110}
              height={32}
              className="opacity-70 hover:opacity-100 transition-opacity"
            />
            <Image
              src="https://ext.same-assets.com/1970301206/2417823502.svg"
              alt="Verizon logo"
              width={110}
              height={32}
              className="opacity-70 hover:opacity-100 transition-opacity"
            />
            <Image
              src="https://ext.same-assets.com/1970301206/3683253546.svg"
              alt="Clerk logo"
              width={90}
              height={32}
              className="opacity-70 hover:opacity-100 transition-opacity"
            />
            <Image
              src="https://ext.same-assets.com/1970301206/1025502413.svg"
              alt="Dub logo"
              width={80}
              height={32}
              className="opacity-70 hover:opacity-100 transition-opacity"
            />
            <Image
              src="https://ext.same-assets.com/1970301206/303350587.svg"
              alt="Livepeer logo"
              width={110}
              height={32}
              className="opacity-70 hover:opacity-100 transition-opacity"
            />
            <Image
              src="https://ext.same-assets.com/1970301206/2987450635.svg"
              alt="Apideck logo"
              width={110}
              height={32}
              className="opacity-70 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
