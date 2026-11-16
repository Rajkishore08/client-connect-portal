import React, { createContext, useContext, useEffect, useState, useMemo } from "react";

export type VerticalType = "passport" | "software" | "marketing";

interface SubdomainContextValue {
  vertical: VerticalType;
  isPassport: boolean;
  isSoftware: boolean;
  isMarketing: boolean;
  getDomainUrl: (target: VerticalType, path?: string) => string;
  setVerticalOverride: (target: VerticalType | null) => void;
}

const SubdomainContext = createContext<SubdomainContextValue>({
  vertical: "passport",
  isPassport: true,
  isSoftware: false,
  isMarketing: false,
  getDomainUrl: (_target, path = "/") => path,
  setVerticalOverride: () => {},
});

export const PRODUCTION_DOMAINS: Record<VerticalType, string> = {
  passport: "https://www.oneworldsolutionsusa.com",
  software: "https://software.oneworldsolutionsusa.com",
  marketing: "https://marketing.oneworldsolutionsusa.com",
};

export function detectVerticalFromHost(
  hostname: string,
  searchParams?: URLSearchParams,
  pathname?: string
): VerticalType {
  // Query param takes priority (handy for testing and preview deployments)
  if (searchParams) {
    const vParam = searchParams.get("vertical") || searchParams.get("v");
    if (vParam === "software" || vParam === "tech" || vParam === "web") return "software";
    if (vParam === "marketing" || vParam === "growth" || vParam === "seo") return "marketing";
    if (vParam === "passport" || vParam === "consular") return "passport";
  }

  // Path matching for direct routing or dev previews
  if (pathname) {
    const p = pathname.toLowerCase();
    if (
      p.startsWith("/web-development") ||
      p.startsWith("/agentic-ai-platform") ||
      p.startsWith("/whatsapp-automation-tool")
    ) {
      return "software";
    }
    if (p.startsWith("/digital-marketing")) {
      return "marketing";
    }
  }

  const host = hostname.toLowerCase();

  // Subdomain matching
  if (
    host.startsWith("software.") ||
    host.includes("software.oneworldsolutions") ||
    host.startsWith("tech.") ||
    host.startsWith("web.")
  ) {
    return "software";
  }

  if (
    host.startsWith("marketing.") ||
    host.includes("marketing.oneworldsolutions") ||
    host.startsWith("growth.") ||
    host.startsWith("seo.")
  ) {
    return "marketing";
  }

  // Default is Passport & Consular Services
  return "passport";
}

export function SubdomainProvider({ children }: { children: React.ReactNode }) {
  const [override, setOverride] = useState<VerticalType | null>(null);
  const [detected, setDetected] = useState<VerticalType>("passport");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const syncVertical = () => {
      const params = new URLSearchParams(window.location.search);
      const initial = detectVerticalFromHost(
        window.location.hostname,
        params,
        window.location.pathname
      );
      setDetected(initial);
    };

    syncVertical();

    // Also check sessionStorage for dev persistent toggle if set
    const devStored = sessionStorage.getItem("ows_dev_vertical") as VerticalType | null;
    if (devStored && (devStored === "software" || devStored === "marketing" || devStored === "passport")) {
      setOverride(devStored);
    }

    window.addEventListener("popstate", syncVertical);
    return () => window.removeEventListener("popstate", syncVertical);
  }, []);

  const activeVertical = override || detected;

  const value = useMemo<SubdomainContextValue>(() => {
    const isPassport = activeVertical === "passport";
    const isSoftware = activeVertical === "software";
    const isMarketing = activeVertical === "marketing";

    const getDomainUrl = (target: VerticalType, path = "/"): string => {
      if (typeof window === "undefined") {
        return PRODUCTION_DOMAINS[target] + path;
      }

      const isLocalhost =
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1" ||
        window.location.hostname.endsWith(".localhost");

      // In local dev, use routes or search params
      if (isLocalhost) {
        if (target === "passport") return `/?vertical=passport`;
        if (target === "software") return `/web-development`;
        if (target === "marketing") return `/digital-marketing`;
        return `${path}${path.includes("?") ? "&" : "?"}vertical=${target}`;
      }

      // In production
      const base = PRODUCTION_DOMAINS[target] || PRODUCTION_DOMAINS.passport;
      return `${base}${path.startsWith("/") ? path : `/${path}`}`;
    };

    const setVerticalOverride = (target: VerticalType | null) => {
      setOverride(target);
      if (typeof window !== "undefined") {
        if (target) {
          sessionStorage.setItem("ows_dev_vertical", target);
        } else {
          sessionStorage.removeItem("ows_dev_vertical");
        }
      }
    };

    return {
      vertical: activeVertical,
      isPassport,
      isSoftware,
      isMarketing,
      getDomainUrl,
      setVerticalOverride,
    };
  }, [activeVertical]);

  return <SubdomainContext.Provider value={value}>{children}</SubdomainContext.Provider>;
}

export function useVertical() {
  return useContext(SubdomainContext);
}

