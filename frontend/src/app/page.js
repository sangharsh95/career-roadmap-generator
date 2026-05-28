"use client";

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import RoadmapCard from '../components/RoadmapCard';
import { Sparkles, ArrowRight, Code2, Briefcase, Zap } from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({
    targetRole: '',
    currentSkills: '',
    experienceLevel: 'Beginner'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [generatedRoadmap, setGeneratedRoadmap] = useState(null);
  const roadmapRef = useRef(null);

  useEffect(() => {
    if (generatedRoadmap && roadmapRef.current) {
      roadmapRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [generatedRoadmap]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    console.log("Submitting form with data:", formData);
    
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${apiUrl}/roadmap/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      console.log("Received response from backend:", data);
      
      if (response.ok) {
        setGeneratedRoadmap(data);
      } else {
        alert('Failed to generate roadmap: ' + data.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to connect to the server. Is the backend running?');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 pt-10 pb-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-emerald-400 mb-4"
        >
          <Sparkles size={16} />
          <span>AI-Powered Career Guidance</span>
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
          Map Your Journey to <br />
          <span className="gradient-text">Success</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Enter your dream role and current skills, and we'll generate a personalized, step-by-step roadmap to help you achieve your career goals.
        </p>
      </div>

      {/* Input Form */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="glass rounded-3xl p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
        
        <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Briefcase size={16} className="text-blue-400"/>
                Target Role
              </label>
              <input 
                type="text" 
                name="targetRole"
                value={formData.targetRole}
                onChange={handleChange}
                placeholder="e.g. Full Stack Developer, Data Scientist"
                required
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Code2 size={16} className="text-emerald-400"/>
                Current Skills
              </label>
              <input 
                type="text" 
                name="currentSkills"
                value={formData.currentSkills}
                onChange={handleChange}
                placeholder="e.g. HTML, CSS, Basic Python"
                required
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Zap size={16} className="text-amber-400"/>
              Experience Level
            </label>
            <select 
              name="experienceLevel"
              value={formData.experienceLevel}
              onChange={handleChange}
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none"
            >
              <option value="Beginner">Beginner (0-1 years)</option>
              <option value="Intermediate">Intermediate (1-3 years)</option>
              <option value="Advanced">Advanced (3+ years)</option>
            </select>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold rounded-xl px-4 py-4 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:hover:scale-100 shadow-lg shadow-blue-500/25"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating Roadmap...
              </span>
            ) : (
              <>
                Generate Roadmap
                <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>
      </motion.div>

      {/* Generated Roadmap Display */}
      {generatedRoadmap && (
        <div className="pt-8" ref={roadmapRef}>
          <h3 className="text-xl font-bold text-slate-300 mb-6 text-center">Your Personalized Roadmap</h3>
          <RoadmapCard roadmap={generatedRoadmap} />
        </div>
      )}
    </div>
  );
}
