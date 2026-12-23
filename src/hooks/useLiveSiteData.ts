import { useEffect, useState, useCallback } from "react";
import type { SiteData } from "../data/siteData";
import {
  fetchLiveSite,
  mergeLiveOntoLocalSiteData,
  type LiveCategory,
  type LiveMergedSiteData,
  type LiveProduct,
  type LiveSettings,
  type LiveSitePayload,
} from "../lib/liveSiteSync";

export function useLiveSiteData(localFallback: SiteData) {
  const [live, setLive] = useState<LiveSitePayload | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const data = await fetchLiveSite();
    if (data) setLive(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const data: LiveMergedSiteData = mergeLiveOntoLocalSiteData(localFallback, live);
  const products: LiveProduct[] = live?.products ?? [];
  const categories: LiveCategory[] = live?.categories ?? [];
  const settings: LiveSettings | null = live?.settings ?? null;

  return {
    data,
    live,
    products,
    categories,
    settings,
    isLive: live !== null,
    loading,
    refresh,
  };
}
