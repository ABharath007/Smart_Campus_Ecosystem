import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';

export default function Settings() {
  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6">Settings</h1>

        <Card className="p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-4">Notification Settings</h2>
          <div className="space-y-4">
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="ml-3 text-gray-300">Email notifications for new events</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="ml-3 text-gray-300">Push notifications</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4" />
              <span className="ml-3 text-gray-300">Newsletter subscriptions</span>
            </label>
          </div>
        </Card>

        <Card className="p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-4">Privacy Settings</h2>
          <div className="space-y-4">
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="ml-3 text-gray-300">Make profile visible to others</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" defaultChecked className="w-4 h-4" />
              <span className="ml-3 text-gray-300">Show my event attendance</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4" />
              <span className="ml-3 text-gray-300">Allow others to message me</span>
            </label>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-white mb-4">Theme Settings</h2>
          <div className="space-y-4">
            <label className="flex items-center">
              <input type="radio" name="theme" defaultChecked className="w-4 h-4" />
              <span className="ml-3 text-gray-300">Light Mode</span>
            </label>
            <label className="flex items-center">
              <input type="radio" name="theme" className="w-4 h-4" />
              <span className="ml-3 text-gray-300">Dark Mode</span>
            </label>
            <label className="flex items-center">
              <input type="radio" name="theme" className="w-4 h-4" />
              <span className="ml-3 text-gray-300">System Default</span>
            </label>
          </div>
        </Card>

        <button className="w-full mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
          Save Settings
        </button>
      </div>
    </MainLayout>
  );
}
