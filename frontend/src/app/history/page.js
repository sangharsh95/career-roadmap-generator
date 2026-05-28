"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import RoadmapCard from '../../components/RoadmapCard';
import { Clock, Loader2, SearchX } from 'lucide-react';

export default function HistoryPage() {
  const [roadmaps, setRoadmaps] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRoadmaps();
  }, []);

  const fetchRoadmaps = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/roadmap`);
      if (!response.ok) throw new Error('Failed to fetch roadmaps');
      const data = await response.json();
      setRoadmaps(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this roadmap?')) return;
    
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/roadmap/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setRoadmaps(roadmaps.filter(r => r._id !== id));
      } else {
        alert('Failed to delete roadmap');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to the server');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-12">
      <div className="text-center space-y-4 pt-8">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-blue-400 mb-2"
        >
          <Clock size={16} />
          <span>Your Journey Log</span>
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
          Roadmap History
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          View all your previously generated career paths and track your progress over time.
        </p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <Loader2 size={48} className="animate-spin mb-4 text-emerald-500" />
          <p>Loading your history...</p>
        </div>
      ) : error ? (
        <div className="glass border-red-500/20 bg-red-500/5 text-center py-12 rounded-3xl">
          <p className="text-red-400">Error: {error}</p>
          <button 
            onClick={fetchRoadmaps}
            className="mt-4 px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-white transition-colors"
          >
            Try Again
          </button>
        </div>
      ) : roadmaps.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass text-center py-20 rounded-3xl flex flex-col items-center justify-center"
        >
          <SearchX size={64} className="text-slate-600 mb-4" />
          <h3 className="text-xl font-bold text-slate-300 mb-2">No history found</h3>
          <p className="text-slate-500 max-w-md">You haven't generated any career roadmaps yet. Head over to the dashboard to create your first one!</p>
        </motion.div>
      ) : (
        <div className="space-y-8">
          {roadmaps.map((roadmap, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={roadmap._id}
            >
              <RoadmapCard 
                roadmap={roadmap} 
                isHistoryView={true} 
                onDelete={handleDelete}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
