import React, { Component, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiPlus, FiFilter } from 'react-icons/fi';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import SearchBar from '../../components/SearchBar';
import Loader from '../../components/Loader';
import lostFoundService from '../../api/lostFoundService';

function LostFoundList() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    const filtered = items.filter((item) => {
      const matchesSearch =
        (item.itemName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.description || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab =
        activeTab === 'all' || item.type === activeTab;
      return matchesSearch && matchesTab;
    });
    setFilteredItems(filtered);
  }, [searchTerm, items, activeTab]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await lostFoundService.getAllItems();
      // Handle both array and paginated response formats
      const itemData = response.data.items || response.data || [];
      setItems(itemData.map(item => ({
        ...item,
        _id: item._id || item.id, // Handle both _id and id
        itemName: item.itemName || item.name, // Handle both itemName and name
        dateReported: item.dateReported || item.date || new Date().toISOString()
      })));
    } catch (error) {
      console.error('Error fetching items:', error);
      // Show user-friendly error message
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader fullScreen message="Loading items..." />;

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white">Lost & Found</h1>
          <div className="flex gap-2">
            <button 
              onClick={() => navigate('/lost-found/report-lost')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
            >
              <FiPlus size={20} />
              <span>Report Lost</span>
            </button>
            <button 
              onClick={() => navigate('/lost-found/report-found')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center space-x-2"
            >
              <FiPlus size={20} />
              <span>Report Found</span>
            </button>
          </div>
        </div>

        <Card className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <SearchBar
                value={searchTerm}
                onChange={setSearchTerm}
                onClear={() => setSearchTerm('')}
                placeholder="Search by item name..."
              />
            </div>
            <button className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-700 transition flex items-center space-x-2 text-gray-300">
              <FiFilter size={20} />
              <span>Filter</span>
            </button>
          </div>
        </Card>

        <div className="flex gap-2 mb-4">
          {['all', 'lost', 'found'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg transition ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-300 hover:bg-gray-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const imageUrl = item.imageUrl
              ? item.imageUrl.startsWith('http')
                ? item.imageUrl
                : `http://localhost:5000${item.imageUrl.startsWith('/') ? item.imageUrl : '/' + item.imageUrl}`
              : null;
            
            return (
              <Card key={item._id} className="overflow-hidden">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={item.name || item.itemName}
                    className="w-full h-48 object-cover"
                    onError={(e) => { 
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/300x200/1e293b/64748b?text=No+Image'; 
                    }}
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-700 flex items-center justify-center">
                    <div className="text-center">
                      <svg className="mx-auto h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="mt-2 text-sm text-gray-500">No Image</p>
                    </div>
                  </div>
                )}
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-white">{item.name || item.itemName}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      item.type === 'lost'
                        ? 'bg-red-100 text-red-300'
                        : 'bg-green-900 text-green-300'
                    }`}>
                      {item.type === 'lost' ? '🔍 Lost' : '🎁 Found'}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                  <p className="text-gray-500 text-xs mt-2">📍 {item.location}</p>
                  <p className="text-gray-500 text-xs">📅 {new Date(item.dateReported).toLocaleDateString()}</p>
                  <button className="w-full mt-3 px-3 py-2 bg-blue-900 text-blue-600 rounded-lg hover:bg-blue-900 transition font-semibold">
                    Contact Owner
                  </button>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No items found</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

// Error Boundary Component
class LostFoundErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('LostFoundList Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <MainLayout>
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Something went wrong</h2>
            <p className="text-gray-400 mb-4">We're having trouble loading the lost & found items.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Try Again
            </button>
          </div>
        </MainLayout>
      );
    }

    return this.props.children;
  }
}

// Wrap the component with error boundary
export default function LostFoundListWithErrorBoundary() {
  return (
    <LostFoundErrorBoundary>
      <LostFoundList />
    </LostFoundErrorBoundary>
  );
}
