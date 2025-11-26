"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MenuIcon, ChevronDown } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800 bg-speakeasy-black/80 backdrop-blur-md">
      <div className="container-custom flex items-center justify-between h-16">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="white"/>
              <path d="M6.75 8.625C6.75 8.00368 7.00089 7.40734 7.44692 6.96131C7.89295 6.51528 8.48929 6.26439 9.11061 6.26439C9.73193 6.26439 10.3283 6.51528 10.7743 6.96131C11.2203 7.40734 11.4712 8.00368 11.4712 8.625C11.4712 9.24632 11.2203 9.84266 10.7743 10.2887C10.3283 10.7347 9.73193 10.9856 9.11061 10.9856C8.48929 10.9856 7.89295 10.7347 7.44692 10.2887C7.00089 9.84266 6.75 9.24632 6.75 8.625ZM12.5288 8.625C12.5288 7.99632 12.7797 7.39998 13.2257 6.95395C13.6717 6.50793 14.2681 6.25703 14.8894 6.25703C15.5107 6.25703 16.1071 6.50793 16.5531 6.95395C16.9991 7.39998 17.25 7.99632 17.25 8.625C17.25 9.25368 16.9991 9.85002 16.5531 10.296C16.1071 10.7421 15.5107 10.993 14.8894 10.993C14.2681 10.993 13.6717 10.7421 13.2257 10.296C12.7797 9.85002 12.5288 9.25368 12.5288 8.625ZM6.75 15.375C6.75 14.7537 7.00089 14.1573 7.44692 13.7113C7.89295 13.2653 8.48929 13.0144 9.11061 13.0144C9.73193 13.0144 10.3283 13.2653 10.7743 13.7113C11.2203 14.1573 11.4712 14.7537 11.4712 15.375C11.4712 15.9963 11.2203 16.5927 10.7743 17.0387C10.3283 17.4847 9.73193 17.7356 9.11061 17.7356C8.48929 17.7356 7.89295 17.4847 7.44692 17.0387C7.00089 16.5927 6.75 15.9963 6.75 15.375ZM12.5288 15.375C12.5288 14.7463 12.7797 14.15 13.2257 13.704C13.6717 13.2579 14.2681 13.007 14.8894 13.007C15.5107 13.007 16.1071 13.2579 16.5531 13.704C16.9991 14.15 17.25 14.7463 17.25 15.375C17.25 16.0037 16.9991 16.6 16.5531 17.046C16.1071 17.4921 15.5107 17.743 14.8894 17.743C14.2681 17.743 13.6717 17.4921 13.2257 17.046C12.7797 16.6 12.5288 16.0037 12.5288 15.375Z" fill="#0d0c08"/>
            </svg>
            <span className="ml-2 text-white font-medium text-lg">Speakeasy</span>
          </Link>

          <nav className="hidden lg:flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="group flex items-center text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
                <span>Product</span>
                <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-speakeasy-dark border-zinc-800">
                <DropdownMenuItem>
                  <Link href="/" className="w-full text-gray-300 hover:text-white">SDKs</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/" className="w-full text-gray-300 hover:text-white">Docs</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/" className="w-full text-gray-300 hover:text-white">Terraform</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/pricing" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
              Pricing
            </Link>

            <Link href="/docs" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
              Docs
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger className="group flex items-center text-gray-300 hover:text-white px-3 py-2 text-sm font-medium">
                <span>Company</span>
                <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-speakeasy-dark border-zinc-800">
                <DropdownMenuItem>
                  <Link href="/" className="w-full text-gray-300 hover:text-white">About</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/" className="w-full text-gray-300 hover:text-white">Customers</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/automatehub" className="w-full text-gray-300 hover:text-white">AutomateHub</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </div>

        <div className="hidden lg:flex items-center space-x-4">
          <Link href="https://app.speakeasy.com" className="text-gray-300 hover:text-white text-sm font-medium">
            Log in
          </Link>
          <Button className="yellow-btn">Book Demo</Button>
        </div>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="text-gray-300 hover:text-white">
              <MenuIcon className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] bg-speakeasy-dark border-l border-zinc-800">
            <div className="flex flex-col h-full">
              <div className="flex flex-col space-y-4 mt-8">
                <Link
                  href="/"
                  className="text-gray-300 hover:text-white py-2 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Product
                </Link>
                <Link
                  href="/pricing"
                  className="text-gray-300 hover:text-white py-2 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Pricing
                </Link>
                <Link
                  href="/docs"
                  className="text-gray-300 hover:text-white py-2 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Docs
                </Link>
                <Link
                  href="/company"
                  className="text-gray-300 hover:text-white py-2 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Company
                </Link>
                <Link
                  href="/automatehub"
                  className="text-gray-300 hover:text-white py-2 text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  AutomateHub
                </Link>
              </div>
              <div className="mt-auto mb-8 flex flex-col space-y-4">
                <Link
                  href="https://app.speakeasy.com"
                  className="text-gray-300 hover:text-white text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Log in
                </Link>
                <Button
                  className="yellow-btn w-full"
                  onClick={() => setIsOpen(false)}
                >
                  Book Demo
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navbar;
