"use client";

import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-speakeasy-black pt-16 pb-8 border-t border-zinc-800">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
          <div className="col-span-2">
            <Link href="/" className="flex items-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="white" />
                <path d="M6.75 8.625C6.75 8.00368 7.00089 7.40734 7.44692 6.96131C7.89295 6.51528 8.48929 6.26439 9.11061 6.26439C9.73193 6.26439 10.3283 6.51528 10.7743 6.96131C11.2203 7.40734 11.4712 8.00368 11.4712 8.625C11.4712 9.24632 11.2203 9.84266 10.7743 10.2887C10.3283 10.7347 9.73193 10.9856 9.11061 10.9856C8.48929 10.9856 7.89295 10.7347 7.44692 10.2887C7.00089 9.84266 6.75 9.24632 6.75 8.625ZM12.5288 8.625C12.5288 7.99632 12.7797 7.39998 13.2257 6.95395C13.6717 6.50793 14.2681 6.25703 14.8894 6.25703C15.5107 6.25703 16.1071 6.50793 16.5531 6.95395C16.9991 7.39998 17.25 7.99632 17.25 8.625C17.25 9.25368 16.9991 9.85002 16.5531 10.296C16.1071 10.7421 15.5107 10.993 14.8894 10.993C14.2681 10.993 13.6717 10.7421 13.2257 10.296C12.7797 9.85002 12.5288 9.25368 12.5288 8.625ZM6.75 15.375C6.75 14.7537 7.00089 14.1573 7.44692 13.7113C7.89295 13.2653 8.48929 13.0144 9.11061 13.0144C9.73193 13.0144 10.3283 13.2653 10.7743 13.7113C11.2203 14.1573 11.4712 14.7537 11.4712 15.375C11.4712 15.9963 11.2203 16.5927 10.7743 17.0387C10.3283 17.4847 9.73193 17.7356 9.11061 17.7356C8.48929 17.7356 7.89295 17.4847 7.44692 17.0387C7.00089 16.5927 6.75 15.9963 6.75 15.375ZM12.5288 15.375C12.5288 14.7463 12.7797 14.15 13.2257 13.704C13.6717 13.2579 14.2681 13.007 14.8894 13.007C15.5107 13.007 16.1071 13.2579 16.5531 13.704C16.9991 14.15 17.25 14.7463 17.25 15.375C17.25 16.0037 16.9991 16.6 16.5531 17.046C16.1071 17.4921 15.5107 17.743 14.8894 17.743C14.2681 17.743 13.6717 17.4921 13.2257 17.046C12.7797 16.6 12.5288 16.0037 12.5288 15.375Z" fill="#0d0c08" />
              </svg>
              <span className="ml-2 text-white font-medium text-lg">Speakeasy</span>
            </Link>
            <div className="flex space-x-4 mb-8">
              <a href="https://github.com/speakeasy-api" className="text-gray-400 hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a href="https://twitter.com/speakeasydev" className="text-gray-400 hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a href="https://join.slack.com/t/speakeasy-dev/shared_invite/zt-1cwb3flxz-lS5SyZxAsF_3NOq5xc8Cjw" className="text-gray-400 hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
                </svg>
              </a>
              <a href="https://linkedin.com/company/76569023" className="text-gray-400 hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/post" className="text-gray-400 hover:text-white text-sm">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/openapi" className="text-gray-400 hover:text-white text-sm">
                  OpenAPI Hub
                </Link>
              </li>
              <li>
                <Link href="/docs" className="text-gray-400 hover:text-white text-sm">
                  Docs
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="text-gray-400 hover:text-white text-sm">
                  Changelog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/company" className="text-gray-400 hover:text-white text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="https://jobs.ashbyhq.com/Speakeasy" className="text-gray-400 hover:text-white text-sm">
                  We're Hiring!
                </Link>
              </li>
              <li>
                <Link href="/launch-week" className="text-gray-400 hover:text-white text-sm">
                  Launch Weeks
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white text-sm">
                  Get in touch
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Community</h3>
            <ul className="space-y-2">
              <li>
                <Link href="https://join.slack.com/t/speakeasy-dev/shared_invite/zt-1cwb3flxz-lS5SyZxAsF_3NOq5xc8Cjw" className="text-gray-400 hover:text-white text-sm">
                  Slack
                </Link>
              </li>
              <li>
                <Link href="https://status.speakeasyapi.dev/" className="text-gray-400 hover:text-white text-sm">
                  Status
                </Link>
              </li>
              <li>
                <Link href="https://speakeasyapi.dev/roadmap" className="text-gray-400 hover:text-white text-sm">
                  Roadmap
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Tools</h3>
            <ul className="space-y-2">
              <li>
                <Link href="https://zod.fyi/" className="text-gray-400 hover:text-white text-sm">
                  Validate Your Zod Errors!
                </Link>
              </li>
              <li>
                <Link href="https://overlay.speakeasy.com/" className="text-gray-400 hover:text-white text-sm">
                  Overlay Playground
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between">
          <div className="text-gray-500 text-sm">
            © 2025 Speakeasy, Inc. All Rights Reserved.
          </div>
          <div className="mt-4 md:mt-0 flex gap-6">
            <Link href="/docs/terms-of-service" className="text-gray-500 hover:text-white text-sm">
              Terms of Service
            </Link>
            <Link href="/docs/privacy-policy" className="text-gray-500 hover:text-white text-sm">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
