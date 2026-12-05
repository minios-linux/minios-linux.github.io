import { useEffect, useState } from 'react';
import type { BlogIndex } from '@/lib/types';

export const DEFAULT_BLOG_INDICATOR_DAYS = 7;
const DAY = 86_400_000;

export function useRecentBlogPost(days: number) {
  const [recentForDays, setRecentForDays] = useState<number | null>(null);
  useEffect(() => {
    if (!Number.isSafeInteger(days) || days <= 0) return;
    const controller = new AbortController();
    let timer: number | undefined;

    // The publication date belongs to the original post, not to a translation.
    const url = import.meta.env.DEV ? '/api/blog/posts' : `${import.meta.env.BASE_URL}data/blog/posts.json`;
    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const { posts }: BlogIndex = await response.json();
        const dates = posts.filter(p => p.published === true).map(p => Date.parse(p.publishedAt)).filter(Number.isFinite);
        function refresh() {
          if (controller.signal.aborted) return;
          const now = Date.now();
          let latest = -Infinity, next = Infinity;
          for (const date of dates) {
            if (date <= now) latest = Math.max(latest, date);
            else next = Math.min(next, date);
          }
          const expires = latest + days * DAY;
          setRecentForDays(now < expires ? days : null);
          if (now < expires) next = Math.min(next, expires);
          if (Number.isFinite(next)) timer = window.setTimeout(refresh, Math.min(next - now, 2_147_483_647));
        }
        refresh();
      } catch {
        if (!controller.signal.aborted) setRecentForDays(null);
      }
    }
    void load();
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [days]);
  return days > 0 && recentForDays === days;
}
