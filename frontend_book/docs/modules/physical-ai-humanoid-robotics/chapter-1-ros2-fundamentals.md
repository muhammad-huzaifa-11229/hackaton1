---
title: Chapter 1 - ROS 2 Fundamentals
sidebar_position: 1
description: Introduction to ROS 2 architecture and concepts
---

# Chapter 1: ROS 2 Fundamentals

## Introduction to ROS 2

Robot Operating System 2 (ROS 2) is not an actual operating system, but rather a flexible framework for writing robot software. It is a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.

ROS 2 serves as the "nervous system" of a robot, connecting different components and enabling them to communicate effectively. Just as the nervous system allows different parts of the human body to coordinate and work together, ROS 2 allows different software and hardware components of a robot to share information and coordinate their actions.

## Core Architecture Components

### Nodes

Nodes are the fundamental building blocks of any ROS 2 system. A node is a process that performs computation. In a typical robot application, there might be nodes for controlling the robot's base, processing sensor data, planning navigation paths, or providing a user interface.

Nodes are designed to be modular and focused on a single task. This modularity allows for better system design, easier debugging, and the ability to reuse components across different robot applications.

### Topics and Messages

Topics are named buses over which nodes exchange messages. Think of topics as channels or streams of data that nodes can publish to or subscribe from. Messages are the actual data being passed between nodes.

The publish-subscribe model allows for loose coupling between nodes. A node that publishes data on a topic doesn't need to know which other nodes are subscribed to that topic, and vice versa.

### Services

While topics enable asynchronous, one-way communication, services provide synchronous, request-response communication between nodes. A service has a client that sends a request and a server that receives the request, processes it, and sends back a response.

Services are useful for operations that require immediate responses or when you need to ensure that a specific action has been completed before proceeding.

### Actions

Actions are a more advanced communication pattern that extends services to handle long-running tasks. They provide feedback during execution and can be preempted before completion.

Actions are ideal for tasks like navigation, where you might want to monitor progress and have the ability to cancel the operation if needed.

## Distributed and Real-Time Control Concepts

ROS 2 is designed to work in distributed systems, meaning that nodes can run on different machines connected via a network. This allows for complex robot systems where some processing happens on the robot itself while other processing happens on remote computers.

The underlying middleware (DDS - Data Distribution Service) handles the complexities of distributed communication, including discovery of nodes, data serialization, and network transport.

For real-time control, ROS 2 provides quality of service (QoS) settings that allow you to specify requirements for reliability, durability, and other communication characteristics. This is crucial for safety-critical applications where timing and reliability are paramount.

## Learning Objectives

After completing this chapter, you should be able to:
- Explain the purpose of ROS 2 as a middleware framework
- Identify the core architectural components: nodes, topics, services, and actions
- Describe the publish-subscribe communication model
- Understand the differences between topics, services, and actions
- Explain how ROS 2 enables distributed and real-time control

## Summary

ROS 2 provides the foundational communication infrastructure that allows different components of a robot system to work together. By understanding these fundamental concepts, you'll be better prepared to design and implement complex robotic systems that leverage the power of distributed computing and coordinated control.