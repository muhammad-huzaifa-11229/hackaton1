---
title: Chapter 3 - URDF for Humanoids
sidebar_position: 3
description: Understanding URDF and robot body representation
---

# Chapter 3: URDF for Humanoids

## Purpose of URDF

Unified Robot Description Format (URDF) is an XML-based format used in ROS to describe robot models. URDF allows you to define the physical structure of a robot, including its links, joints, and other properties such as visual appearance, collision properties, and inertial parameters.

For humanoid robots, URDF is particularly important because it defines the complex kinematic structure of the robot's body, including multiple limbs with multiple degrees of freedom. This description is used by various ROS tools for simulation, visualization, and motion planning.

## Links, Joints, and Frames

### Links

Links represent rigid bodies in the robot. Each link has properties such as:
- Mass and inertia matrix
- Visual representation (for display)
- Collision representation (for physics simulation)
- Material properties

For a humanoid robot, links might represent body parts like the torso, head, upper arms, lower arms, hands, thighs, shins, and feet.

### Joints

Joints define the connection between two links and specify the allowed motion. The main joint types are:
- **Fixed**: No motion allowed between the connected links
- **Revolute**: Single axis of rotation with limits
- **Continuous**: Single axis of rotation without limits
- **Prismatic**: Single axis of translation with limits
- **Floating**: Six degrees of freedom (3 translation, 3 rotation)
- **Planar**: Motion on a plane

In a humanoid robot, revolute joints are commonly used for joints like shoulders, elbows, hips, and knees.

### Frames

URDF defines a coordinate frame for each link. These frames establish a kinematic chain that allows ROS tools to understand the spatial relationships between different parts of the robot. The frames are essential for tasks like forward and inverse kinematics.

## Kinematics for Humanoid Robots

Kinematics is the study of motion without considering the forces that cause it. In robotics, kinematics is crucial for understanding how joint angles relate to the position and orientation of the robot's end effectors (hands, feet, etc.).

### Forward Kinematics

Forward kinematics calculates the position and orientation of the end effector based on the joint angles. This is useful for understanding where the robot's limbs will be positioned for given joint values.

### Inverse Kinematics

Inverse kinematics calculates the required joint angles to achieve a desired position and orientation of the end effector. This is crucial for tasks like reaching for objects or walking with proper foot placement.

## Software Representation of the Robot Body

A complete humanoid URDF file includes:

1. **Physical Properties**: Mass, inertia, and collision geometry for each link
2. **Visual Properties**: Appearance for visualization tools
3. **Kinematic Properties**: Joint limits and types
4. **Transmission Information**: How joints are controlled by actuators
5. **Gazebo Plugins**: Additional properties for simulation

Here's an example of a simple URDF snippet for a humanoid arm:

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Torso link -->
  <link name="torso">
    <visual>
      <geometry>
        <box size="0.3 0.2 0.5"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 0.8"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.3 0.2 0.5"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5.0"/>
      <inertia ixx="0.1" ixy="0.0" ixz="0.0" iyy="0.1" iyz="0.0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Shoulder joint -->
  <joint name="shoulder_joint" type="revolute">
    <parent link="torso"/>
    <child link="upper_arm"/>
    <origin xyz="0.15 0.0 0.2" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  </joint>

  <!-- Upper arm link -->
  <link name="upper_arm">
    <visual>
      <geometry>
        <cylinder radius="0.05" length="0.3"/>
      </geometry>
      <material name="gray">
        <color rgba="0.5 0.5 0.5 0.8"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder radius="0.05" length="0.3"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.0"/>
      <inertia ixx="0.01" ixy="0.0" ixz="0.0" iyy="0.01" iyz="0.0" izz="0.005"/>
    </inertial>
  </link>
</robot>
```

## Learning Objectives

After completing this chapter, you should be able to:
- Explain the purpose and structure of URDF files
- Identify and describe the components of URDF: links, joints, and frames
- Understand the different joint types and their applications in humanoid robots
- Describe forward and inverse kinematics concepts
- Interpret URDF files to understand robot structure
- Recognize the importance of URDF in robot simulation and control

## Summary

URDF provides the essential software representation of a robot's physical structure. For humanoid robots with their complex kinematic chains, URDF is crucial for simulation, visualization, and motion planning. Understanding URDF enables effective work with humanoid robots in the ROS ecosystem.