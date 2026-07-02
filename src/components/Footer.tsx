import Link from "next/link";
import { company } from "@/lib/company";

function FacebookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const socialIcons = [FacebookIcon, TwitterIcon, LinkedinIcon, InstagramIcon];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-gold rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">JH</span>
              </div>
              <div>
                <span className="text-xl font-display font-bold">{company.brandName}</span>
                <p className="text-sm text-gray-400">{company.tagline}</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {company.legalName} is a direct zamak and zinc alloy perfume cap
              manufacturer with production, mold development, OEM/ODM support,
              and export service for fragrance packaging buyers.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((Icon, i) => (
                <span key={i} className="text-gray-400 hover:text-yellow-500 cursor-pointer transition-colors">
                  <Icon />
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-lg font-semibold text-gradient-gold inline-block">Quick Links</span>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm">About Us</Link></li>
              <li><Link href="/products" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm">Products</Link></li>
              <li><Link href="/customization" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm">Customization</Link></li>
              <li><Link href="/quality" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm">Quality & Service</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <span className="text-lg font-semibold text-gradient-gold inline-block">Our Services</span>
            <ul className="space-y-2">
              <li><Link href="/customization" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm">Custom Design</Link></li>
              <li><Link href="/customization" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm">OEM/ODM Service</Link></li>
              <li><Link href="/quality" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm">Quality Control</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-yellow-500 transition-colors text-sm">Technical Support</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <span className="text-lg font-semibold text-gradient-gold inline-block">Contact Info</span>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start space-x-2">
                <span className="text-yellow-500 mt-0.5">&#x1f4cd;</span>
                <span>{company.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-yellow-500">&#x1f4de;</span>
                <span>{company.primaryContact.name}: {company.primaryPhone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-yellow-500">&#x1f4de;</span>
                <span>{company.secondaryContact.name}: {company.secondaryContact.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-yellow-500">&#x2709;&#xfe0f;</span>
                <span>{company.email}</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-yellow-500">&#x1f550;</span>
                <span>{company.workTime}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} {company.legalName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
