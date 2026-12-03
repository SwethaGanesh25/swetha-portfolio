---
title: Emotion Detection with CNN
summary: A real-time system that detects a person's emotion from their face through a webcam, using a convolutional neural network and OpenCV.
kind: Academic project · Machine learning
status: Academic
year: 2025
role: Developer
stack: [Python, OpenCV, CNN]
architecture:
  - { layer: Input, tech: Webcam · OpenCV }
  - { layer: Detect, tech: Face detection }
  - { layer: Model, tech: CNN classifier }
  - { layer: Output, tech: 7 emotions }
featured: false
order: 4
accent: '#3fa7a0'
highlights: [OpenCV face detection, CNN classifier, 7 emotions]
---

## Overview

The camera feed is processed frame by frame. OpenCV finds the face, which is cropped, resized and normalised, then passed to a CNN that classifies it as one of seven emotions: happy, sad, angry, fear, disgust, surprise or neutral.

## How the model works

Convolution layers learn facial features such as eyebrow position and mouth shape, pooling layers shrink the image while keeping those features, and fully connected layers map them to an emotion.