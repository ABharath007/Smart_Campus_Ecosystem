import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import { FiWifiOff } from 'react-icons/fi';

export default function OfflineSupport() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <Card className="p-8 text-center bg-gradient-to-r from-gray-50 to-gray-100">
          <div className="flex justify-center mb-4">
            <FiWifiOff size={48} className="text-gray-500" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">You're Offline</h1>
          <p className="text-gray-400 mb-6">
            The app is currently in offline mode. Some features may be limited.
          </p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
            Try Again
          </button>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-white mb-4">Offline Features Available</h2>
          <ul className="space-y-3">
            <li className="flex items-center space-x-3">
              <span className="text-green-600 font-bold">✓</span>
              <span className="text-gray-300">View cached events</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="text-green-600 font-bold">✓</span>
              <span className="text-gray-300">Read stored notifications</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="text-green-600 font-bold">✓</span>
              <span className="text-gray-300">Access your profile</span>
            </li>
            <li className="flex items-center space-x-3">
              <span className="text-gray-400 font-bold">✗</span>
              <span className="text-gray-300">Submit new data</span>
            </li>
          </ul>
        </Card>
      </div>
    </MainLayout>
  );
}
