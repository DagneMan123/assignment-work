import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Tailwind ክላሶችን በአግባቡ ለመቀላቀል
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// *** አዲስ የተጨመረ፡ ፎቶ የትም እንዲታይ የሚያደርግ ***
export function getImageUrl(path: string | null | undefined): string {
  if (!path) {
    return 'https://via.placeholder.com/800x400?text=No+Image';
  }
  
  // ሙሉ ሊንክ ከሆነ (http ካለው) እንዳለ ይመለስ
  if (path.startsWith('http')) {
    return path;
  }
  
  // Backend URL-ህን እዚህ ጋር አስተካክል (ለምሳሌ http://localhost:5000)
  const backendUrl = 'http://localhost:5000';
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  
  return `${backendUrl}${cleanPath}`;
}

export function formatDate(dateString: any): string {
  if (!dateString) return 'No Date';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) {
    return 'Invalid Date';
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatReadTime(minutes: number): string {
  if (!minutes) return '1 min read';
  return `${minutes} min read`;
}

export function truncateText(text: string | undefined | null, maxLength: number): string {
  if (!text) return ''; 
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}