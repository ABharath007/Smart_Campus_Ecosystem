import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 md:ml-0 bg-gray-900">
          <div className="max-w-7xl mx-auto p-4 md:p-6 w-full">
            {children}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
