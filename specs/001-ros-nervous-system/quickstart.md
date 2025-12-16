# Quickstart: Docusaurus Setup for ROS 2 Module

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Git for version control

## Installation Steps

### 1. Initialize Docusaurus Project
```bash
npm init docusaurus@latest docs-website classic
```

### 2. Navigate to Project Directory
```bash
cd docs-website
```

### 3. Install Additional Dependencies (if needed)
```bash
npm install
```

### 4. Create Module Directory Structure
```bash
mkdir -p docs/modules/physical-ai-humanoid-robotics
```

### 5. Create the Three Required Chapters

#### Chapter 1: ROS 2 Fundamentals
```bash
# Create the file
touch docs/modules/physical-ai-humanoid-robotics/chapter-1-ros2-fundamentals.md
```

#### Chapter 2: AI Agents to ROS 2
```bash
# Create the file
touch docs/modules/physical-ai-humanoid-robotics/chapter-2-ai-agents-ros2.md
```

#### Chapter 3: URDF for Humanoids
```bash
# Create the file
touch docs/modules/physical-ai-humanoid-robotics/chapter-3-urdf-humanoids.md
```

### 6. Configure Sidebar Navigation

Update `sidebars.js` to include the new module and chapters:

```javascript
module.exports = {
  docs: [
    {
      type: 'category',
      label: 'Physical AI & Humanoid Robotics',
      items: [
        'modules/physical-ai-humanoid-robotics/chapter-1-ros2-fundamentals',
        'modules/physical-ai-humanoid-robotics/chapter-2-ai-agents-ros2',
        'modules/physical-ai-humanoid-robotics/chapter-3-urdf-humanoids',
      ],
      link: {
        type: 'generated-index',
        title: 'Physical AI & Humanoid Robotics',
        description: 'Learn about ROS 2 as the robotic nervous system connecting AI agents to humanoid robot bodies.',
        slug: '/modules/physical-ai-humanoid-robotics',
      },
    },
  ],
};
```

### 7. Update Configuration

In `docusaurus.config.js`, ensure the docs plugin is configured:

```javascript
module.exports = {
  // ... other config
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/your-org/your-repo/edit/main/',
        },
        // ... other preset options
      }),
    ],
  ],
  // ... rest of config
};
```

### 8. Start Development Server
```bash
npm run start
```

Your Docusaurus site will be available at http://localhost:3000

## Building for Production
```bash
npm run build
```

## Deploying to GitHub Pages
```bash
GIT_USER=<your-github-username> npm run deploy
```

## Customization Options

### Adding Frontmatter to Chapters
Each chapter file should include frontmatter like:

```markdown
---
title: Chapter 1 - ROS 2 Fundamentals
sidebar_position: 1
description: Introduction to ROS 2 architecture and concepts
---
```

### Using Docusaurus Features
- Admonitions: `:::note`, `:::tip`, `:::caution`
- Code tabs for multiple language examples
- Math equations using KaTeX
- Mermaid diagrams for system architecture