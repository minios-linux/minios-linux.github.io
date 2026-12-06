import { useState, useEffect, useCallback } from 'react';

// Get base URL for assets
const getBaseUrl = () => import.meta.env.BASE_URL || '/';

// Check if we're in development mode (localhost)
export const isDev = () => 
  typeof window !== 'undefined' && 
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

// Get full URL for assets (handles base path for GitHub Pages subdirectory deployment)
export const getAssetUrl = (path: string): string => {
  if (!path) return '';
  // If already absolute URL (http/https), return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  // If path starts with /, remove it and prepend base URL
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const base = getBaseUrl();
  return `${base}${cleanPath}`;
};

// Share only in-flight reads: a later mount (including the admin editor)
// still reads the latest file.
const pendingReads = new Map<string, Promise<unknown>>();
function readData(filename: string) {
  let request = pendingReads.get(filename);
  if (!request) {
    request = fetch(`${getBaseUrl()}data/${filename}`)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .finally(() => pendingReads.delete(filename));
    pendingReads.set(filename, request);
  }
  return request;
}

// Generic hook for reading and writing JSON data
export function useLocalData<T>(filename: string, defaultValue: T): [T, (value: T) => Promise<void>, boolean] {
  const [data, setData] = useState<T>(defaultValue);
  const [loading, setLoading] = useState(true);

  // Load data on mount
  useEffect(() => {
    let active = true;
    const loadData = async () => {
      try {
        const json = await readData(filename);
        if (active) setData(json as T);
      } catch (error) {
        console.error(`Failed to load ${filename}:`, error);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadData();
    return () => { active = false; };
  }, [filename]);

  // Save data (only works in dev mode)
  const saveData = useCallback(async (newData: T) => {
    if (!isDev()) {
      console.warn('Saving is only available in development mode');
      return;
    }

    try {
      const response = await fetch(`/__save-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filename,
          data: newData,
        }),
      });

      if (response.ok) {
        setData(newData);
      } else {
        throw new Error('Failed to save data');
      }
    } catch (error) {
      console.error(`Failed to save ${filename}:`, error);
      throw error;
    }
  }, [filename]);

  return [data, saveData, loading];
}

// Typed hooks for specific data
import type { SiteContent } from '@/lib/types';

// Default content structure
const defaultContent: SiteContent = {
  site: {
    title: 'MiniOS',
    description: 'Lightweight, portable, and modular Linux distribution based on Debian.',
    favicon: '/assets/svg/minios_icon.svg',
    logo: '/assets/svg/minios_icon.svg',
    logoText: 'MiniOS',
    copyright: '2020-2026 MiniOS Team',
    heroBadge: '',
    heroBadgeFire: false
  },
  homePage: {
    announcement: '',
    hero: {
      prefix: 'MiniOS is',
      tagline: 'Engineered for speed, designed for you.',
      primaryButton: 'Get MiniOS',
      secondaryButton: 'Why MiniOS?'
    },
    features: {
      sectionTitle: 'Why MiniOS?',
      sectionSubtitle: 'Engineered for speed, designed for you.'
    }
  },
  blog: {
    columns: {
      desktop: 3,
      tablet: 2,
      mobile: 1
    },
    postsPerPage: 6
  },
  downloadPage: {
    version: '',
    releaseVersion: '',
    downloadUrlTemplate: '',
    mirrorUrlTemplate: '',
    companion: {
      title: 'Companion Project',
      description: '',
      button: 'Visit Project',
      url: ''
    }
  },
  torrents: [],
  thankYouPage: {
    support: {
      githubUrl: 'https://github.com/minios-linux/minios-live',
      telegramUrl: 'https://t.me/minios_chat',
      reviewUrl: 'https://distrowatch.com/table.php?distribution=minios'
    }
  },
  footer: {
    description: 'Lightweight, portable, and modular Linux distribution.'
  },
  navigation: {
    headerLinks: [],
    footerGroups: []
  },
  editions: [],
  features: []
};

export function useContent() {
  return useLocalData<SiteContent>('content.json', defaultContent);
}
