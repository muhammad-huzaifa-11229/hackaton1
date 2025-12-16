const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data for the content API
const modules = [
  {
    id: 'physical-ai-humanoid-robotics',
    title: 'Physical AI & Humanoid Robotics',
    description: 'Module covering ROS 2 as the robotic nervous system',
    chapters_count: 3,
    created_at: '2025-12-16'
  }
];

const chapters = {
  'chapter-1-ros2-fundamentals': {
    id: 'chapter-1-ros2-fundamentals',
    title: 'Chapter 1 - ROS 2 Fundamentals',
    module_id: 'physical-ai-humanoid-robotics',
    content: '# Chapter 1: ROS 2 Fundamentals\n\n## Introduction to ROS 2\n\nRobot Operating System 2 (ROS 2) is not an actual operating system, but rather a flexible framework for writing robot software...',
    position: 1,
    word_count: 1250,
    estimated_reading_time: '5 minutes'
  },
  'chapter-2-ai-agents-ros2': {
    id: 'chapter-2-ai-agents-ros2',
    title: 'Chapter 2 - AI Agents to ROS 2',
    module_id: 'physical-ai-humanoid-robotics',
    content: '# Chapter 2: AI Agents to ROS 2\n\n## Bridging Python AI Agents via rclpy\n\nThe connection between AI decision-making algorithms and the physical robot control system...',
    position: 2,
    word_count: 1100,
    estimated_reading_time: '4 minutes'
  },
  'chapter-3-urdf-humanoids': {
    id: 'chapter-3-urdf-humanoids',
    title: 'Chapter 3 - URDF for Humanoids',
    module_id: 'physical-ai-humanoid-robotics',
    content: '# Chapter 3: URDF for Humanoids\n\n## Purpose of URDF\n\nUnified Robot Description Format (URDF) is an XML-based format used in ROS to describe robot models...',
    position: 3,
    word_count: 1300,
    estimated_reading_time: '5 minutes'
  }
};

// API Routes
app.get('/api/content/modules', (req, res) => {
  res.json({ modules });
});

app.get('/api/content/modules/:moduleId', (req, res) => {
  const moduleId = req.params.moduleId;
  if (moduleId === 'physical-ai-humanoid-robotics') {
    res.json({
      id: 'physical-ai-humanoid-robotics',
      title: 'Physical AI & Humanoid Robotics',
      description: 'Module covering ROS 2 as the robotic nervous system',
      chapters: [
        {
          id: 'chapter-1-ros2-fundamentals',
          title: 'Chapter 1 - ROS 2 Fundamentals',
          position: 1,
          content_preview: 'Introduction to ROS 2 architecture and purpose...'
        },
        {
          id: 'chapter-2-ai-agents-ros2',
          title: 'Chapter 2 - AI Agents to ROS 2',
          position: 2,
          content_preview: 'Bridging Python AI agents via rclpy...'
        },
        {
          id: 'chapter-3-urdf-humanoids',
          title: 'Chapter 3 - URDF for Humanoids',
          position: 3,
          content_preview: 'Purpose of URDF and software representation of robot body...'
        }
      ]
    });
  } else {
    res.status(404).json({
      error: 'Resource not found',
      message: 'The requested content does not exist'
    });
  }
});

app.get('/api/content/chapters/:chapterId', (req, res) => {
  const chapterId = req.params.chapterId;
  const chapter = chapters[chapterId];

  if (chapter) {
    res.json(chapter);
  } else {
    res.status(404).json({
      error: 'Resource not found',
      message: 'The requested content does not exist'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: 'An unexpected error occurred while processing your request'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Content API server running on port ${PORT}`);
});

module.exports = app;