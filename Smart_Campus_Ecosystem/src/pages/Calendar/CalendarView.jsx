import React, { useState } from 'react';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Calendar</h1>

        <Card className="p-6">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={handlePrevMonth}
              className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition text-gray-300"
            >
              ← Previous
            </button>
            <h2 className="text-2xl font-bold text-white">
              {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </h2>
            <button
              onClick={handleNextMonth}
              className="px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition text-gray-300"
            >
              Next →
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="text-center font-bold text-gray-400 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg text-center ${
                  day
                    ? 'bg-gray-700 hover:bg-gray-600 cursor-pointer border border-gray-600'
                    : 'bg-transparent'
                }`}
              >
                {day && <p className="font-semibold text-white">{day}</p>}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Upcoming Events</h2>
          <div className="space-y-3">
            <div className="p-4 border-l-4 border-blue-500 bg-blue-900 rounded">
              <p className="font-semibold text-white">Tech Meetup</p>
              <p className="text-sm text-gray-400">Tomorrow at 3:00 PM</p>
            </div>
            <div className="p-4 border-l-4 border-green-500 bg-green-900 rounded">
              <p className="font-semibold text-white">Campus Open Day</p>
              <p className="text-sm text-gray-400">In 5 days</p>
            </div>
            <div className="p-4 border-l-4 border-purple-500 bg-purple-50 rounded">
              <p className="font-semibold text-white">Club Sports Tournament</p>
              <p className="text-sm text-gray-400">In 2 weeks</p>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
