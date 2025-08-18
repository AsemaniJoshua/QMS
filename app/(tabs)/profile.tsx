// File: app/(tabs)/profile.js

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
}

export interface QueueItem {
  id: string;
  service: string;
  organization: string;
  wait: string;
  ahead: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  statusColor: string;
  ticketNumber?: string;
  date?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  iconColor: string;
}

export interface Service {
    id: string;
    name: string;
    category: string;
    icon: React.ComponentProps<typeof Ionicons>['name'];
    distance: string;
    waitTime: string;
}

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Escape the Queues',
    description: 'Join queues from anywhere and get your time back. No more waiting in long lines.',
    icon: 'walk-outline',
  },
  {
    id: '2',
    title: 'Real-Time Updates',
    description: 'Track your position in the queue and get notified when it’s almost your turn.',
    icon: 'phone-portrait-outline',
  },
  {
    id: '3',
    title: 'Book Appointments',
    description: 'Schedule appointments for essential services with just a few taps.',
    icon: 'calendar-outline',
  },
];

export const ACTIVE_QUEUES: QueueItem[] = [
    { id: '1', service: 'License Renewal', organization: 'DVLA Office, Accra', wait: '15 min wait', ahead: '3 people ahead', icon: 'car-sport-outline', statusColor: 'bg-green-500', ticketNumber: 'A-105' },
    { id: '2', service: 'Prescription Pickup', organization: '37 Military Hospital', wait: '10 min wait', ahead: '2 people ahead', icon: 'medkit-outline', statusColor: 'bg-orange-500', ticketNumber: 'C-42' },
];

export const PAST_QUEUES: QueueItem[] = [
    { id: '3', service: 'Bank Teller', organization: 'GCB Bank, Circle', wait: 'Completed', ahead: 'N/A', icon: 'business-outline', statusColor: 'bg-gray-400', date: '2024-07-20' },
    { id: '4', service: 'Passport Application', organization: 'Passport Office', wait: 'Completed', ahead: 'N/A', icon: 'document-text-outline', statusColor: 'bg-gray-400', date: '2024-07-18' },
];

export const NOTIFICATIONS: Notification[] = [
    { id: '1', title: 'Your turn is next!', message: 'You are next in line at DVLA Office, Accra.', time: '1 min ago', read: false, icon: 'flag-outline', iconColor: 'text-green-500' },
    { id: '2', title: 'Queue Progress', message: 'You are now 3rd in line for Prescription Pickup.', time: '5 mins ago', read: false, icon: 'trending-up-outline', iconColor: 'text-blue-500' },
    { id: '3', title: 'Appointment Reminder', message: 'Your appointment at GCB Bank is tomorrow at 10:30 AM.', time: 'Yesterday', read: true, icon: 'calendar-outline', iconColor: 'text-gray-500' },
    { id: '4', title: 'Service Completed', message: 'Your queue for Passport Application has been completed.', time: '2 days ago', read: true, icon: 'checkmark-circle-outline', iconColor: 'text-gray-500' },
];

export const EXPLORE_SERVICES: Service[] = [
    { id: '1', name: 'DVLA Office, Accra', category: 'Government', icon: 'car-sport-outline', distance: '2.5 km', waitTime: '15 min' },
    { id: '2', name: '37 Military Hospital', category: 'Healthcare', icon: 'medkit-outline', distance: '1.2 km', waitTime: '10 min' },
    { id: '3', name: 'GCB Bank, Circle', category: 'Banking', icon: 'business-outline', distance: '3.1 km', waitTime: '20 min' },
    { id: '4', name: 'Ghana Water Co.', category: 'Utilities', icon: 'water-outline', distance: '4.0 km', waitTime: '30 min' },
];
