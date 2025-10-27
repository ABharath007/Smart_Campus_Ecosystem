import React from 'react';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';

export default function SharedEvents() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Shared Events</h1>
        <Card className="p-6">
          <p className="text-gray-400 text-center py-12">No shared events yet</p>
        </Card>
      </div>
    </MainLayout>
  );
}
