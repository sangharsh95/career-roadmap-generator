const express = require('express');
const router = express.Router();
const Roadmap = require('../models/Roadmap');

// Utility to generate a dynamic mock roadmap
function generateMockRoadmap(role, skills, exp) {
  const lowercaseRole = role.toLowerCase();
  let coreSteps = [];
  
  if (lowercaseRole.includes('frontend') || lowercaseRole.includes('react') || lowercaseRole.includes('ui')) {
    coreSteps = [
      'Master HTML semantic elements & advanced CSS (Flexbox/Grid, Animations)',
      'Deep dive into JavaScript (ES6+, DOM, Async/Await, Web APIs)',
      'Learn a modern framework like React or Next.js inside out',
      'Understand State Management (Redux, Zustand, or Context API)',
      'Learn CSS frameworks/libraries (Tailwind CSS, Material UI)',
      'Build 3 complex real-world projects and deploy to Vercel/Netlify'
    ];
  } else if (lowercaseRole.includes('backend') || lowercaseRole.includes('node') || lowercaseRole.includes('python')) {
    coreSteps = [
      'Master server-side programming languages (Node.js, Python, or Go)',
      'Learn SQL and NoSQL database design (PostgreSQL, MongoDB)',
      'Understand RESTful APIs and GraphQL principles',
      'Learn about caching, rate limiting, and performance optimization',
      'Master Docker and basic CI/CD pipelines',
      'Deploy backend services on AWS, GCP, or Heroku'
    ];
  } else if (lowercaseRole.includes('full stack') || lowercaseRole.includes('fullstack')) {
    coreSteps = [
      'Master Frontend fundamentals (HTML, CSS, JS, React/Next.js)',
      'Master Backend fundamentals (Node.js/Express, API Design)',
      'Learn Database management (MongoDB, PostgreSQL)',
      'Understand Authentication & Authorization (JWT, OAuth)',
      'Learn system design and architecture basics',
      'Build and deploy a complete End-to-End full stack application'
    ];
  } else {
    coreSteps = [
      `Research the core responsibilities of a ${role}`,
      `Identify the top 3 technologies required for ${role}`,
      `Find an online course or bootcamp focused on those technologies`,
      `Build 2-3 portfolio projects demonstrating your capabilities`,
      `Optimize your resume and LinkedIn profile for ${role} positions`,
      `Start applying for junior or entry-level roles in the field`
    ];
  }

  // Adjust slightly based on experience
  if (exp === 'Beginner') {
    coreSteps.unshift('Start with computer science fundamentals and basic programming concepts.');
  } else if (exp === 'Advanced') {
    coreSteps.unshift('Focus on system design, architecture, and leading complex technical projects.');
    coreSteps.pop(); // remove the basic deploy/apply step
    coreSteps.push('Mentor junior developers and contribute to open-source projects.');
  }

  return coreSteps;
}

// POST /roadmap/generate
router.post('/generate', async (req, res) => {
  try {
    const { targetRole, currentSkills, experienceLevel } = req.body;

    if (!targetRole || !currentSkills || !experienceLevel) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const steps = generateMockRoadmap(targetRole, currentSkills, experienceLevel);

    const roadmap = new Roadmap({
      targetRole,
      currentSkills,
      experienceLevel,
      steps
    });

    const savedRoadmap = await roadmap.save();
    res.status(201).json(savedRoadmap);
  } catch (error) {
    console.error('Error generating roadmap:', error);
    res.status(500).json({ error: 'Failed to generate roadmap' });
  }
});

// GET /roadmaps
router.get('/', async (req, res) => {
  try {
    const roadmaps = await Roadmap.find().sort({ createdAt: -1 });
    res.status(200).json(roadmaps);
  } catch (error) {
    console.error('Error fetching roadmaps:', error);
    res.status(500).json({ error: 'Failed to fetch roadmaps' });
  }
});

// DELETE /roadmap/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedRoadmap = await Roadmap.findByIdAndDelete(id);
    
    if (!deletedRoadmap) {
      return res.status(404).json({ error: 'Roadmap not found' });
    }
    
    res.status(200).json({ message: 'Roadmap deleted successfully', deletedRoadmap });
  } catch (error) {
    console.error('Error deleting roadmap:', error);
    res.status(500).json({ error: 'Failed to delete roadmap' });
  }
});

module.exports = router;
