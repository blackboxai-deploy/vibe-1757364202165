'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function HomePage() {
  const [currentTheme, setCurrentTheme] = useState('neuefische');

  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  const features = [
    {
      title: 'Asset Lifecycle Management',
      description: 'Complete tracking from acquisition to disposal with automated depreciation',
      icon: '💻',
      stats: '1,247 assets • €2.8M portfolio'
    },
    {
      title: 'Enhanced Return Flows',
      description: 'Prepaid and on-demand return labels with 3-click generation',
      icon: '📦',
      stats: '3-click process • DHL/UPS/DPD'
    },
    {
      title: 'Mobile Applications',
      description: 'PWA and React Native with QR scanning and offline sync',
      icon: '📱',
      stats: 'Sub-second scanning • Offline queue'
    },
    {
      title: 'Financial Intelligence',
      description: 'Depreciation calculations and cost optimization',
      icon: '💰',
      stats: '€18.7K monthly depreciation'
    },
    {
      title: 'GDPR Compliance',
      description: 'Data retention policies and automated compliance',
      icon: '🔒',
      stats: '3.2s deletion • Hash-chained logs'
    },
    {
      title: 'SLA Management',
      description: 'P1/P2/P3 priority system with automated escalation',
      icon: '⚡',
      stats: 'P1: 1h/8h • Slack alerts'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Navigation */}
      <nav className="bg-card/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-3">
                <div 
                  className="h-8 w-8 rounded-lg"
                  style={{ 
                    backgroundColor: currentTheme === 'neuefische' ? '#00BFA6' : '#5F2EEA' 
                  }}
                ></div>
                <span className="text-xl font-bold">AssetHub Enterprise</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Theme Switcher */}
              <div className="flex space-x-2">
                <button
                  onClick={() => setCurrentTheme('neuefische')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                    currentTheme === 'neuefische' 
                      ? 'bg-[#00BFA6] text-white' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  🎓 Neuefische
                </button>
                <button
                  onClick={() => setCurrentTheme('spiced')}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                    currentTheme === 'spiced' 
                      ? 'bg-[#5F2EEA] text-white' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  🌶️ Spiced
                </button>
              </div>
              
              <Link
                href="/dashboard"
                className="bg-primary hover:opacity-90 text-primary-foreground font-semibold py-2 px-6 rounded-lg transition-all"
              >
                Dashboard →
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
              {currentTheme === 'neuefische' ? '🎓 Neuefische Academy' : '🌶️ Spiced Academy'} • Enterprise Ready
            </span>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Next-Generation
            <br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Asset Management
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
            Comprehensive enterprise solution with mobile support, financial intelligence, 
            GDPR compliance, and advanced automation features.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard"
              className="bg-primary hover:opacity-90 text-primary-foreground font-bold py-4 px-8 rounded-lg text-lg transition-all shadow-lg"
            >
              🚀 Explore Dashboard
            </Link>
            <Link
              href="/dashboard/assets/scan"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold py-4 px-8 rounded-lg text-lg transition-all"
            >
              📱 Try QR Scanner
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Enterprise Features
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive asset management with advanced automation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border shadow-sm hover:shadow-md transition-all">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-card-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground mb-4">{feature.description}</p>
                <div className="text-sm font-medium text-primary">{feature.stats}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Ready for Enterprise Deployment
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Complete solution tested and validated for production use
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center bg-primary hover:opacity-90 text-primary-foreground font-bold py-4 px-8 rounded-lg text-lg transition-all"
            >
              Access Full System
              <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}