// components/layout/Footer.tsx
'use client'

import Link from 'next/link'
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Globe, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-padding mx-auto max-w-7xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="font-display text-2xl font-bold mb-6">
              <span className="text-movement-green">20K</span> Movement
            </h3>
            <p className="text-gray-400 mb-6">
              A national movement proving that Nigerian youths can fund leadership, 
              build systems, and create change. Starting in Bokkos, scaling across Nigeria.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">The Movement</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#movement" className="text-gray-400 hover:text-white transition-colors">
                  Why 20,000?
                </Link>
              </li>
              <li>
                <Link href="#vision" className="text-gray-400 hover:text-white transition-colors">
                  Our Vision
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-gray-400 hover:text-white transition-colors">
                  About Yildum
                </Link>
              </li>
              <li>
                <Link href="#donate" className="text-gray-400 hover:text-white transition-colors">
                  Donate
                </Link>
              </li>
              <li>
                <Link href="#volunteer" className="text-gray-400 hover:text-white transition-colors">
                  Join the Movement
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Connect With Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-movement-green mt-1" />
                <span className="text-gray-400">movement@20k.ng</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-movement-green mt-1" />
                <span className="text-gray-400">+234 800 200 0000</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-movement-green mt-1" />
                <span className="text-gray-400">Bokkos (HQ) • Nationwide</span>
              </li>
            </ul>
          </div>

          {/* Movement Stats */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Movement Milestone</h4>
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-5 h-5 text-movement-green" />
                <span className="text-sm text-gray-300">Nigerians United</span>
              </div>
              <div className="text-3xl font-bold text-white mb-2">20,000</div>
              <p className="text-sm text-gray-400 mb-4">Target movement members</p>
              <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                <div className="bg-movement-green h-2 rounded-full" style={{ width: '4.2%' }} />
              </div>
              <p className="text-xs text-gray-400 mt-2">847 joined so far • Every contribution counts</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 The 20,000 Movement. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Heart className="w-4 h-4 text-movement-green" />
              <span>Powered by Nigerian youths. For Nigeria.</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center md:text-left mt-4">
            Paid for by The 20,000 Movement | Building a blueprint for youth-funded leadership across Nigeria
          </p>
        </div>
      </div>
    </footer>
  )
}