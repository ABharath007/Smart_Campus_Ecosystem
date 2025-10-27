import React, { useEffect, useState } from 'react';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import feedbackService from '../../api/feedbackService';

export default function FeedbackList() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await feedbackService.getAllFeedback();
      setFeedbacks(response.data || []);
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader fullScreen message="Loading feedback..." />;

  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Feedback</h1>

        <div className="space-y-4">
          {feedbacks.map((feedback) => (
            <Card key={feedback._id} className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-white">{feedback.title}</h3>
                <span className="px-3 py-1 bg-blue-900 text-blue-300 rounded-full text-xs font-semibold">
                  {feedback.category}
                </span>
              </div>
              <p className="text-gray-400 mb-3">{feedback.message}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <div>
                  <span>⭐ {'★'.repeat(feedback.rating)}{'☆'.repeat(5 - feedback.rating)}</span>
                </div>
                <span>{new Date(feedback.createdAt).toLocaleDateString()}</span>
              </div>
            </Card>
          ))}
        </div>

        {feedbacks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No feedback yet</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
