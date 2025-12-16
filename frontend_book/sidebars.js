// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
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

module.exports = sidebars;
