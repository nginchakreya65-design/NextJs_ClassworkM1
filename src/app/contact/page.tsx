import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  Headphones, 
  Award, 
  Users, 
  Smile, 
  MessageSquare,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const metadata = {
  title: 'About Us | Modern E-Commerce',
  description: 'Learn more about our mission, values, and why thousands of customers trust our e-commerce platform.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden bg-slate-900 border-b border-slate-800 py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-transparent to-teal-500/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-950/80 border border-emerald-800/50 rounded-full mb-6">
              <ShoppingBag className="w-3.5 h-3.5" /> About Our Store
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              We Work for Your <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Incredible Shopping</span> Experience
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed">
              Empowering global consumers with direct access to top-quality products, competitive pricing, and a seamless digital market infrastructure.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link 
                href="/products" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 text-slate-950 font-semibold hover:bg-emerald-400 transition-colors"
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE SECTION */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Visual Showcase */}
            <div className="relative">
              <div className="relative h-[420px] w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
                <Image
                  src="https://i.pinimg.com/736x/3b/98/c5/3b98c5ca9dbd3ce3d84b032b6afc479f.jpg"
                  alt="E-commerce operations and team"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-slate-950/20" />
              </div>
              
              {/* Floating Stat Badge */}
              <div className="absolute -bottom-6 -right-2 sm:right-6 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 p-5 rounded-xl shadow-xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Award className="w-6 h-6" /> 
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">$45,290,000+</p>
                  <p className="text-xs text-slate-400">Total Value Delivered</p>
                </div>
              </div>
            </div>

            {/* Narrative Content */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Who We Are</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 leading-tight">
                Building the Next-Gen Marketplace for Everyday Buyers
              </h2>
              <p className="mt-4 text-slate-400 leading-relaxed">
                Our platform provides consumers with a modern, reliable, and secure environment to purchase curated goods. We remove traditional retail barriers to deliver direct value, fast shipping, and absolute price transparency.
              </p>
              
              <ul className="mt-6 space-y-3">
                {[
                  'Verified quality assurance on all vendor catalog products.',
                  'Direct-to-consumer logistics eliminating unnecessary markups.',
                  'Dedicated 24/7 client support and post-purchase guarantee.'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-medium text-sm transition-all"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US GRID */}
      <section className="py-20 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-white">Why Choose Us</h2>
            <p className="text-slate-400 mt-3 text-sm">
              Explore why thousands of buyers trust our digital marketplace for their technology, fashion, and lifestyle needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'High Quality Products',
                desc: 'Every item on our store undergoes strict quality control checks prior to dispatch.'
              },
              {
                icon: Truck,
                title: 'Express Global Delivery',
                desc: 'Fast, trackable international fulfillment ensuring your package arrives on schedule.'
              },
              {
                icon: Headphones,
                title: 'Dedicated Support',
                desc: 'Our customer care team is ready to help with questions before and after your purchase.'
              },
              {
                icon: Users,
                title: 'Customer First',
                desc: 'We listen to our community and continually improve the shopping experience.'
              },
              {
                icon: Smile,
                title: 'Easy Shopping',
                desc: 'A straightforward checkout and clear product information make shopping simple.'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div key={index} className="rounded-2xl border border-slate-800 bg-slate-950 p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}