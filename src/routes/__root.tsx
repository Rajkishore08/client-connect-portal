import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";

import { ChatWidget } from "@/components/site/ChatWidget";
import { CookieConsentBanner } from "@/components/site/CookieConsentBanner";
import { MobileQuickActionDock } from "@/components/site/MobileQuickActionDock";
import { PageLoader } from "@/components/site/PageLoader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/auth-context";
import { SubdomainProvider, useVertical } from "@/lib/subdomain-context";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow" },
      { name: "author", content: "One World Solutions / ABHIPRIYA GROUPS LLC" },
      { name: "publisher", content: "One World Solutions" },
      {
        name: "keywords",
        content: "passport renewal usa, web development company usa, digital marketing agency, expedited passport services, custom saas development",
      },
      {
        name: "description",
        content:
          "USA's premier agency for Expedited US Passport Renewal, Custom Web Application & SaaS Development, and High-ROI Digital Marketing Services. Headquartered in Chicago with nationwide processing.",
      },
      { name: "geo.region", content: "US-IL" },
      { name: "geo.placename", content: "Chicago" },
      { name: "geo.position", content: "41.8781;-87.6298" },
      { name: "ICBM", content: "41.8781, -87.6298" },
      { property: "og:site_name", content: "One World Solutions" },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: "One World Solutions — Passport Services, Web Development & Digital Marketing USA" },
      {
        property: "og:description",
        content:
          "USA's premier agency for Expedited Passport Renewal, Custom Web & SaaS Development, and High-ROI Digital Marketing. Chicago HQ with nationwide service.",
      },
      { property: "og:image", content: "https://www.oneworldsolutionsusa.com/logo-square.png" },
      { property: "og:image:alt", content: "One World Solutions Logo" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@oneworldsolutions" },
      { name: "twitter:title", content: "One World Solutions — Passport Services, Web Development & Digital Marketing USA" },
      { name: "twitter:description", content: "Expedited Passport Renewal, Custom SaaS Software & High-ROI Digital Marketing in the USA." },
      { name: "twitter:image", content: "https://www.oneworldsolutionsusa.com/logo-square.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap",
      },
      { rel: "icon", href: "https://www.oneworldsolutionsusa.com/favicon-symbol.png", type: "image/png", sizes: "192x192" },
      { rel: "icon", href: "https://www.oneworldsolutionsusa.com/logo-square.png", type: "image/png", sizes: "512x512" },
      { rel: "icon", href: "https://www.oneworldsolutionsusa.com/favicon.png", type: "image/png" },
      { rel: "icon", href: "https://www.oneworldsolutionsusa.com/favicon.ico", sizes: "48x48" },
      { rel: "apple-touch-icon", href: "https://www.oneworldsolutionsusa.com/logo-square.png", sizes: "180x180" },
      { rel: "shortcut icon", href: "https://www.oneworldsolutionsusa.com/favicon.ico" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["Organization", "LocalBusiness"],
              "@id": "https://www.oneworldsolutionsusa.com/#organization",
              "name": "One World Solutions",
              "legalName": "ABHIPRIYA GROUPS LLC d/b/a One World Solutions",
              "url": "https://www.oneworldsolutionsusa.com",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.oneworldsolutionsusa.com/logo-square.png",
                "contentUrl": "https://www.oneworldsolutionsusa.com/logo-square.png",
                "width": "512",
                "height": "512"
              },
              "image": "https://www.oneworldsolutionsusa.com/logo-square.png",
              "telephone": "+1-773-974-5045",
              "email": "support@oneworldsolutionsusa.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Chicago",
                "addressRegion": "IL",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 41.8781,
                "longitude": -87.6298
              },
              "sameAs": [
                "https://x.com/oneworldsolutions",
                "https://www.linkedin.com/company/one-world-solutions-usa",
                "https://www.facebook.com/oneworldsolutionsusa"
              ]
            },
            {
              "@type": "WebSite",
              "@id": "https://www.oneworldsolutionsusa.com/#website",
              "url": "https://www.oneworldsolutionsusa.com",
              "name": "One World Solutions",
              "publisher": {
                "@id": "https://www.oneworldsolutionsusa.com/#organization"
              }
            },
            {
              "@type": "ProfessionalService",
              "@id": "https://www.oneworldsolutionsusa.com/#service",
              "name": "One World Solutions",
              "url": "https://www.oneworldsolutionsusa.com",
              "logo": "https://www.oneworldsolutionsusa.com/logo-square.png",
              "image": "https://www.oneworldsolutionsusa.com/logo-square.png",
              "telephone": "+1-773-974-5045",
              "email": "support@oneworldsolutionsusa.com",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Chicago",
                "addressRegion": "IL",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 41.8781,
                "longitude": -87.6298
              },
              "priceRange": "$$",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "One World Solutions Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Passport Services Company USA",
                      "description": "Expedited US Passport Renewal, OCI Card Application & Consular Surrender."
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Web Development Company USA",
                      "description": "Custom SaaS Platforms, AI Agents, RAG Vector Search & React Applications."
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Digital Marketing Services USA",
                      "description": "Technical SEO, Google/Meta PPC Ads & Conversion Rate Optimization."
                    }
                  }
                ]
              }
            }
          ]
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5WJJ6NRV');`,
          }}
        />
        <HeadContent />
        {/* Meta Pixel */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1633526995029619');
fbq('track', 'PageView');`,
          }}
        />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5WJJ6NRV"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Meta Pixel (noscript) */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1633526995029619&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hideSiteChrome =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/employee-portal") ||
    pathname.startsWith("/auth");

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);

      // Opportunistic Keep-Alive: Ping DB at most once per 24 hours per browser session
      try {
        const lastPing = localStorage.getItem("ows_db_last_ping");
        const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
        if (!lastPing || parseInt(lastPing, 10) < oneDayAgo) {
          localStorage.setItem("ows_db_last_ping", String(Date.now()));
          fetch("/api/keep-alive").catch(() => {});
        }
      } catch {
        // ignore storage access errors in private/iframe environments
      }
    }
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <SubdomainProvider>
        <AuthProvider>
          <RootAppContent hideSiteChrome={hideSiteChrome} />
        </AuthProvider>
      </SubdomainProvider>
    </QueryClientProvider>
  );
}

function RootAppContent({ hideSiteChrome }: { hideSiteChrome: boolean }) {
  const { isSoftware } = useVertical();

  return (
    <>
      <PageLoader />
      <div
        className={`flex min-h-screen flex-col font-sans antialiased transition-colors duration-200 ${
          isSoftware ? "bg-[#000000] text-white" : "bg-background text-foreground"
        } ${hideSiteChrome ? "" : "pb-16 sm:pb-0"}`}
      >
        {!hideSiteChrome && <SiteHeader />}
        <main className="flex-1 transition-opacity duration-200 animate-in fade-in ease-out">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        {!hideSiteChrome && <SiteFooter />}
      </div>
      {!hideSiteChrome && <ChatWidget />}
      {!hideSiteChrome && <MobileQuickActionDock />}
      {!hideSiteChrome && <CookieConsentBanner />}
      <Toaster position="top-center" />
      <Analytics />
    </>
  );
}
