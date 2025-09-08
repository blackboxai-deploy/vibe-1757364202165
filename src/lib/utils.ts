import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'EUR'): string {
  return new Intl.NumberFormat('en-EU', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount / 100); // Amount is in cents
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('en-EU', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function getStatusColor(status: string): string {
  switch (status.toUpperCase()) {
    case 'AVAILABLE': return 'bg-green-100 text-green-800 border-green-200';
    case 'ASSIGNED': return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'IN_REPAIR': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'RETIRED': return 'bg-gray-100 text-gray-800 border-gray-200';
    case 'OPEN': return 'bg-red-100 text-red-800 border-red-200';
    case 'IN_PROGRESS': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'RESOLVED': return 'bg-green-100 text-green-800 border-green-200';
    case 'CLOSED': return 'bg-gray-100 text-gray-800 border-gray-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

export function getPriorityColor(priority: string): string {
  switch (priority) {
    case 'P1': return 'bg-red-100 text-red-800 border-red-200';
    case 'P2': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'P3': return 'bg-blue-100 text-blue-800 border-blue-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

export function formatTimeRemaining(milliseconds: number): string {
  if (milliseconds <= 0) return 'Overdue';
  
  const days = Math.floor(milliseconds / (1000 * 60 * 60 * 24));
  const hours = Math.floor((milliseconds % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
  
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}