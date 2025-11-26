"use client";

import Image from "next/image";

const DocsSection = () => {
  return (
    <section className="bg-gradient-to-b from-[#0d0c08] to-[#080808] py-24">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Give your users the API docs they deserve
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Create beautiful API docs that match your brand and stay synced with your SDKs.
            Fully generated from OpenAPI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-lg overflow-hidden shadow-xl">
            <div className="bg-[#121212] p-4 flex items-center border-b border-zinc-800">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="ml-4 text-gray-400 text-sm">API Documentation</div>
            </div>
            <div className="bg-[#1E1E1E] aspect-video flex items-center justify-center">
              <div className="text-gray-400 text-sm">API Documentation Preview</div>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden shadow-xl">
            <div className="bg-[#121212] p-4 flex items-center border-b border-zinc-800">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="ml-4 text-gray-400 text-sm">AI Search</div>
            </div>
            <div className="bg-[#1E1E1E] aspect-video flex items-center justify-center">
              <div className="text-gray-400 text-sm">AI Search Preview</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DocsSection;
