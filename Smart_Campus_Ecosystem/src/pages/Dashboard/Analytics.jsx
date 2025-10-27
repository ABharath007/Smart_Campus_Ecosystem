import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';

export default function Analytics() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Analytics</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold text-white mb-4">Event Statistics</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total Events Attended</span>
                <span className="font-bold text-2xl text-white">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Events Registered</span>
                <span className="font-bold text-2xl text-white">8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Clubs Joined</span>
                <span className="font-bold text-2xl text-white">5</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold text-white mb-4">Activity Overview</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Feedback Submitted</span>
                <span className="font-bold text-2xl text-white">3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Items Lost/Found</span>
                <span className="font-bold text-2xl text-white">1</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Profile Completion</span>
                <span className="font-bold text-2xl text-white">85%</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
