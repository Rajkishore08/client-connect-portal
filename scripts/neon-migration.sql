-- ==============================================================================
-- ONE WORLD SOLUTIONS — COMPLETE NEON POSTGRESQL DATABASE MIGRATION
-- Database Engine: Lakebase Postgres (Neon Serverless PostgreSQL)
-- Complete 1:1 migration matching all 625 lines of supabase_schema.sql:
--   1. Verticals Configuration Registry (Passport, Software, Marketing)
--   2. Official Service Catalog (All 6 Passport Services + Software & Marketing)
--   3. Client & Staff Profiles
--   4. Unified Leads & Service Intakes (Full tracking, sprint & consular telemetry)
--   5. Direct Vault Intakes
--   6. Consultations & Strategy Booking Sessions
--   7. Blogs & SEO Knowledge Base (All 4 complete editorial articles)
--   8. Performance Indexes & Automatic updated_at triggers
--   9. Initial seed data & full catalog
-- ==============================================================================

-- Enable standard UUID & Cryptographic extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ==============================================================================
-- 1. VERTICALS CONFIGURATION TABLE
-- Reference registry for all active subdomains and service verticals
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.verticals_config (
  slug TEXT PRIMARY KEY, -- 'passport' | 'software' | 'marketing'
  name TEXT NOT NULL,
  subdomain TEXT NOT NULL,
  primary_domain TEXT NOT NULL,
  description TEXT,
  hotline TEXT,
  email TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed Verticals Registry
INSERT INTO public.verticals_config (slug, name, subdomain, primary_domain, description, hotline, email, is_active)
VALUES
  (
    'passport',
    'Expedited U.S. Passport & Consular Services',
    'oneworldsolutionsusa.com',
    'https://www.oneworldsolutionsusa.com',
    'Expedited passport renewals, OCI card applications, foreign passport surrender/renunciation, emergency certificates, international e-visas, and lost/damaged passport replacements.',
    '(773) 974-5045',
    'support@oneworldsolutionsusa.com',
    TRUE
  ),
  (
    'software',
    'Custom Software, Web & Agentic AI Systems',
    'software.oneworldsolutionsusa.com',
    'https://software.oneworldsolutionsusa.com',
    'Full-stack Next.js/React web applications, enterprise SaaS platforms, autonomous agentic AI platforms, and WhatsApp automation engines.',
    '(773) 974-5045',
    'tech@oneworldsolutionsusa.com',
    TRUE
  ),
  (
    'marketing',
    'Digital Marketing, SEO & High-Intent PPC',
    'marketing.oneworldsolutionsusa.com',
    'https://marketing.oneworldsolutionsusa.com',
    'Google Ads performance marketing, high-intent search campaigns, technical SEO, and conversion rate optimization (CRO).',
    '(773) 974-5045',
    'growth@oneworldsolutionsusa.com',
    TRUE
  )
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  subdomain = EXCLUDED.subdomain,
  primary_domain = EXCLUDED.primary_domain,
  description = EXCLUDED.description,
  hotline = EXCLUDED.hotline,
  email = EXCLUDED.email,
  is_active = EXCLUDED.is_active;

-- ==============================================================================
-- 2. OFFICIAL SERVICE CATALOG TABLE
-- Complete registry of all 6 Passport Services, plus Software and Marketing offerings
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.service_catalog (
  id TEXT PRIMARY KEY, -- Unique slug identifier
  vertical TEXT NOT NULL REFERENCES public.verticals_config(slug),
  title TEXT NOT NULL,
  subtitle TEXT,
  description TEXT NOT NULL,
  speed_estimate TEXT,
  badge TEXT,
  checklist JSONB DEFAULT '[]'::jsonb,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_service_catalog_vertical ON public.service_catalog (vertical);

-- Seed Complete 6 Passport Services + Software & Marketing into Neon Database
INSERT INTO public.service_catalog (id, vertical, title, subtitle, description, speed_estimate, badge, checklist, sort_order)
VALUES
  (
    'passport-renewal',
    'passport',
    'Passport Renewal',
    'Adult 10-Year & Minor Passports',
    'Renew an expiring or expired passport booklet with certified form pre-audit and biometric photo verification.',
    '24 Hours to 7 Days',
    'Most Common',
    '["Original expiring or expired passport booklet", "Proof of legal US status (Green Card / Visa / I-797)", "Proof of current US address (Driver License / Utility bill)", "2 Recent 2x2 inch color passport photos (white background)", "Annexure E / Name Change declaration (if applicable)"]'::jsonb,
    1
  ),
  (
    'oci',
    'passport',
    'OCI Card Application',
    'Overseas Citizenship of India',
    'End-to-end filing for new OCI registration, adult renewals, and minor cards with VFS document compliance check.',
    'Standard Consular Queue',
    'NRI Specialist',
    '["Current valid US passport bio copy", "Original Naturalization Certificate", "Copy of surrendered Indian passport with Surrender Certificate", "Proof of Indian Origin (Self / Parent / Grandparent nativity proof)", "2 Recent 2x2 OCI specification photographs"]'::jsonb,
    2
  ),
  (
    'renunciation',
    'passport',
    'Passport Surrender & Renunciation',
    'Mandatory Post-Naturalization',
    'Legally surrender your former foreign passport upon obtaining US citizenship to prevent travel penalties.',
    '7 to 10 Business Days',
    'Mandatory Compliance',
    '["Original foreign passport to be surrendered", "Naturalization Certificate copy", "Current US Passport bio page copy", "Official signed Renunciation Declaration Form", "2 Recent passport photos"]'::jsonb,
    3
  ),
  (
    'emergency-certificate',
    'passport',
    '24-Hour Emergency Travel Pass',
    'Urgent Same-Day Departures',
    'One-way emergency travel document issued for citizens with urgent international flights departing within 24–72 hours.',
    'Same-Day / 24 Hours',
    'Emergency Rush',
    '["Confirmed urgent international flight itinerary", "Government-issued photo ID or expired passport copy", "Signed Annexure L Emergency Pass declaration", "3 Recent passport-size photographs", "Proof of current US residential address"]'::jsonb,
    4
  ),
  (
    'e-visa',
    'passport',
    'Global E-Visas & Entry Permits',
    '100% Digital Travel Clearance',
    'Fast-track electronic travel authorizations and e-visas for international tourism, business, and transit (UK ETA, Brazil, Kenya, Vietnam).',
    '24 to 48 Hours',
    'Fast Delivery',
    '["Color scan of Passport Bio Page (valid at least 6 months)", "Recent digital passport photo (plain white background)", "Round-trip flight booking confirmation", "Accommodation / hotel confirmation voucher"]'::jsonb,
    5
  ),
  (
    'lost-damaged-passport',
    'passport',
    'Lost or Damaged Passport Replacement',
    'Urgent Police Report & Re-issuance Guidance',
    'Specialized assistance with mandatory police reports, Annexure F notarized affidavits, and expedited passport replacement.',
    '2 to 5 Business Days',
    'Urgent Replacement',
    '["Official Police Report detailing lost or stolen passport", "Notarized Annexure F Lost/Damaged Affidavit", "Government photo identification (Driver License / State ID / Birth Certificate)", "Proof of legal US status and address", "4 Passport photos (2x2 inches)"]'::jsonb,
    6
  ),
  -- Software Services
  (
    'custom-web-app',
    'software',
    'Custom Web & SaaS Application',
    'Full-Stack Architecture',
    'React 19, Next.js 15, PostgreSQL database, authentication, and real-time subscription management.',
    '3 to 6 Weeks',
    'Core Architecture',
    '["PRD & Technical Architecture Scope", "UI/UX Figma Design Tokens", "Neon PostgreSQL Database & Edge APIs", "Automated CI/CD Pipeline"]'::jsonb,
    7
  ),
  (
    'agentic-ai-platform',
    'software',
    'Agentic AI Platform',
    'Autonomous Multi-Agent Systems',
    'Multi-agent orchestration, RAG vector embeddings, function calling tools, and enterprise LLM integrations.',
    '2 to 4 Weeks',
    'AI & Automation',
    '["Multi-Agent Workflow Blueprint", "pgvector RAG Knowledge Base", "Tool-Calling APIs & Integrations", "SOC 2 Compliance Safeguards"]'::jsonb,
    8
  ),
  -- Marketing Services
  (
    'google-ads-ppc',
    'marketing',
    'Google Ads & High-Intent PPC',
    'Predictable Lead Generation',
    'Exact-match search campaigns, aggressive negative keyword sculpting, and first-party conversion tracking.',
    '48-Hour Setup',
    'High Intent',
    '["Keyword Intent & Negative List Mapping", "High-Converting Ad Copy & Extensions", "CallRail / CRM Conversion Tracking", "Weekly ROAS & Budget Telemetry"]'::jsonb,
    9
  )
ON CONFLICT (id) DO UPDATE SET
  vertical = EXCLUDED.vertical,
  title = EXCLUDED.title,
  subtitle = EXCLUDED.subtitle,
  description = EXCLUDED.description,
  speed_estimate = EXCLUDED.speed_estimate,
  badge = EXCLUDED.badge,
  checklist = EXCLUDED.checklist,
  sort_order = EXCLUDED.sort_order;

-- ==============================================================================
-- 3. USER PROFILES TABLE
-- Supports vertical assignment for specialized staff, client & admin roles
-- Compatible with Neon Auth / Better Auth or standalone auth
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT UNIQUE, -- References Neon Auth / Better Auth user ID or external ID
  full_name TEXT,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  role TEXT DEFAULT 'client', -- 'client' | 'admin' | 'staff' | 'consular_specialist' | 'developer' | 'marketer'
  assigned_vertical TEXT DEFAULT 'all', -- 'all' | 'passport' | 'software' | 'marketing'
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles (role);
CREATE INDEX IF NOT EXISTS idx_profiles_assigned_vertical ON public.profiles (assigned_vertical);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles (email);

-- ==============================================================================
-- 4. UNIFIED LEADS & SERVICE INTAKES TABLE
-- Unified storage for client applications across Passport, Software, and Marketing
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  reference TEXT UNIQUE NOT NULL,
  user_id UUID,
  date TEXT DEFAULT CURRENT_DATE::TEXT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  vertical TEXT NOT NULL DEFAULT 'passport', -- 'passport' | 'software' | 'marketing'
  subdomain TEXT DEFAULT 'oneworldsolutionsusa.com',
  category TEXT NOT NULL,
  service TEXT NOT NULL,
  source TEXT DEFAULT 'Form', -- 'Form' | 'Chat' | 'Calendar' | 'Phone'
  status TEXT DEFAULT 'New', -- 'New' | 'In Contact' | 'Proposal Sent' | 'Payment Pending' | 'In Progress' | 'Completed' | 'Archived'
  priority TEXT DEFAULT 'Normal', -- 'Normal' | 'High' | 'Emergency 24H'
  is_special_request BOOLEAN DEFAULT FALSE,
  engagement_model TEXT DEFAULT '', -- e.g. 'Rush Passport Intake', 'Dedicated Dev Pod', 'Fixed Scope', 'Monthly Growth Retainer'
  progress_percent INT DEFAULT 25,
  milestones JSONB DEFAULT '[]'::jsonb,
  notes TEXT DEFAULT '',
  documents JSONB DEFAULT '[]'::jsonb,
  metadata JSONB DEFAULT '{}'::jsonb, -- Flexible metadata for vertical-specific fields
  gov_form_status TEXT DEFAULT 'Not Started',
  gov_form_ref TEXT DEFAULT '',
  vfs_status TEXT DEFAULT 'Not Started',
  vfs_ref TEXT DEFAULT '',
  courier_status TEXT DEFAULT 'Not Started',
  courier_ref TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Performance Indexes for fast vertical partitioning & quick tracking lookup
CREATE INDEX IF NOT EXISTS idx_leads_vertical ON public.leads (vertical);
CREATE INDEX IF NOT EXISTS idx_leads_reference ON public.leads (reference);
CREATE INDEX IF NOT EXISTS idx_leads_status ON public.leads (status);
CREATE INDEX IF NOT EXISTS idx_leads_user_id ON public.leads (user_id);
CREATE INDEX IF NOT EXISTS idx_leads_email ON public.leads (email);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);

-- ==============================================================================
-- 5. DIRECT INTAKES TABLE (Specialized client intake form submissions)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.intakes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  tracking_id TEXT UNIQUE NOT NULL,
  user_id UUID,
  user_email TEXT,
  applicant_name TEXT NOT NULL,
  phone TEXT,
  vertical TEXT NOT NULL DEFAULT 'passport', -- 'passport' | 'software' | 'marketing'
  service_category TEXT NOT NULL,
  service_title TEXT NOT NULL,
  departure_date DATE,
  state TEXT,
  travel_country TEXT,
  urgency TEXT DEFAULT 'Standard',
  details TEXT,
  documents JSONB DEFAULT '[]'::jsonb,
  status TEXT DEFAULT 'New',
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_intakes_vertical ON public.intakes (vertical);
CREATE INDEX IF NOT EXISTS idx_intakes_tracking_id ON public.intakes (tracking_id);
CREATE INDEX IF NOT EXISTS idx_intakes_user_email ON public.intakes (user_email);

-- ==============================================================================
-- 6. CONSULTATIONS & STRATEGY SESSIONS TABLE
-- Supports vertical-specific booking slots (Consular Advisory / Tech Scope / Growth Audit)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.consultations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  client_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  vertical TEXT NOT NULL DEFAULT 'passport', -- 'passport' | 'software' | 'marketing'
  target_domain TEXT DEFAULT 'oneworldsolutionsusa.com',
  date TEXT NOT NULL,
  time_slot TEXT NOT NULL,
  topic TEXT DEFAULT 'Strategy Consultation',
  status TEXT DEFAULT 'Confirmed', -- 'Confirmed' | 'Completed' | 'Cancelled' | 'Rescheduled'
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_consultations_vertical ON public.consultations (vertical);
CREATE INDEX IF NOT EXISTS idx_consultations_date ON public.consultations (date DESC);
CREATE INDEX IF NOT EXISTS idx_consultations_email ON public.consultations (email);

-- ==============================================================================
-- 7. BLOGS & KNOWLEDGE BASE ARTICLES TABLE
-- Partitioned by vertical to serve dedicated SEO content for each subdomain
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.blogs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  vertical TEXT NOT NULL DEFAULT 'passport', -- 'passport' | 'software' | 'marketing' | 'all'
  target_domain TEXT DEFAULT 'oneworldsolutionsusa.com',
  category TEXT NOT NULL,
  summary TEXT,
  content TEXT,
  cover_image TEXT,
  author TEXT DEFAULT 'One World Solutions Editorial Team',
  date TEXT DEFAULT CURRENT_DATE::TEXT,
  read_time_minutes INT DEFAULT 5,
  status TEXT DEFAULT 'Published', -- 'Draft' | 'Published' | 'Archived'
  meta_description TEXT,
  keywords JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_blogs_vertical ON public.blogs (vertical);
CREATE INDEX IF NOT EXISTS idx_blogs_target_domain ON public.blogs (target_domain);
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON public.blogs (slug);
CREATE INDEX IF NOT EXISTS idx_blogs_status ON public.blogs (status);

-- ==============================================================================
-- 8. AUTOMATIC UPDATED_AT TRIGGER FUNCTION
-- Automatically updates updated_at column on modified records
-- ==============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_leads_updated_at ON public.leads;
CREATE TRIGGER trigger_leads_updated_at
BEFORE UPDATE ON public.leads
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS trigger_intakes_updated_at ON public.intakes;
CREATE TRIGGER trigger_intakes_updated_at
BEFORE UPDATE ON public.intakes
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS trigger_consultations_updated_at ON public.consultations;
CREATE TRIGGER trigger_consultations_updated_at
BEFORE UPDATE ON public.consultations
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS trigger_blogs_updated_at ON public.blogs;
CREATE TRIGGER trigger_blogs_updated_at
BEFORE UPDATE ON public.blogs
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS trigger_profiles_updated_at ON public.profiles;
CREATE TRIGGER trigger_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- 9. SEED ARTICLES FOR ALL 3 VERTICALS (Including Lost / Damaged Passport Guide)
-- ==============================================================================
INSERT INTO public.blogs (title, slug, vertical, target_domain, category, summary, content, cover_image, author, date, read_time_minutes, status, meta_description, keywords)
VALUES
  -- 1. Passport Renewal Guide
  (
    'Complete 2026 Guide to International Passport Renewal & Expedited Visas in the USA',
    'international-passport-renewal-usa-2026-guide',
    'passport',
    'oneworldsolutionsusa.com',
    'Passport & Visa Guides',
    'Step-by-step checklist for renewing your international passport in the United States. Covers Government Consular forms, document audit rules, photo dimensions, and expedited priority filing.',
    '# Complete 2026 Guide to International Passport Renewal in the USA\n\nRenewing your passport from the United States requires navigating official Government Consular portals, pre-audit photo standards, and courier dispatch guidelines.\n\n### 1. Document Pre-Check\nBefore dispatching original certificates, ensure your biometric photos comply with standard 2x2 inch government dimensions without shadows.\n\n### 2. Consular Jurisdiction\nAlways match your application to the correct Chicago or regional consular dispatch desk based on your U.S. proof of residence.',
    'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    'Elena Rostova (Senior Consular Specialist)',
    '2026-08-10',
    6,
    'Published',
    'Comprehensive 2026 guide for international passport renewal in USA.',
    '["Passport Renewal USA", "Consular Services", "Expedited Passport Renewal"]'::jsonb
  ),

  -- 2. Lost / Damaged Passport Replacement Guide (6th Service)
  (
    'How to Replace a Lost, Stolen, or Damaged International Passport in the USA',
    'lost-damaged-passport-replacement-usa-guide',
    'passport',
    'oneworldsolutionsusa.com',
    'Passport & Visa Guides',
    'Immediate steps to file a mandatory police report, complete Annexure F notarized affidavits, and fast-track an urgent replacement passport through expedited consular processing.',
    '# How to Replace a Lost, Stolen, or Damaged International Passport in the USA\n\nLosing your passport or discovering severe physical damage before international travel can be overwhelming. Follow this urgent step-by-step recovery procedure to secure a replacement without delay.\n\n### Step 1: File an Immediate Police Report\nContact your local US police precinct immediately. Request a physical copy of the incident report that lists your full legal name, date of loss, and former passport booklet number.\n\n### Step 2: Notarize Annexure F Affidavit\nComplete the official Lost/Damaged Passport Affidavit stating the exact circumstances of loss. This document must be sworn and notarized before an active US notary public.\n\n### Step 3: Priority Expedited Intake\nSubmit your case through One World Solutions Chicago Desk for 24-48 hour expedited re-issuance coordination.',
    '/images/service-emergency-rush.jpg',
    'David Miller (Emergency Consular Dispatcher)',
    '2026-08-15',
    5,
    'Published',
    'Step-by-step guide on police reports, Annexure F affidavits, and expedited replacement for lost passports in the USA.',
    '["Lost Passport USA", "Damaged Passport Replacement", "Police Report Passport", "Annexure F Notarized"]'::jsonb
  ),

  -- 3. Custom Software & AI Engineering Article
  (
    'Architecting Enterprise SaaS & Autonomous Agentic AI Workflows',
    'architecting-enterprise-saas-agentic-ai-workflows',
    'software',
    'software.oneworldsolutionsusa.com',
    'Web Development & AI',
    'An architectural blueprint for building scalable, high-performance web applications. Learn how React 19, Neon PostgreSQL, and autonomous Agentic AI engines power modern enterprise software.',
    '# Architecting Enterprise SaaS & Autonomous Agentic AI Workflows\n\nModern web application engineering demands sub-second load times, strict TypeScript safety, real-time database synchronization, and resilient AI worker orchestration.\n\n### Key Architectural Pillars\n1. **High-Performance PostgreSQL**: Scalable serverless database branching with Neon.\n2. **Multi-Agent Orchestration**: Deploy specialized agents with clear scopes and execution guarantees.\n3. **Event-Driven Webhooks**: Decouple intensive background processing using reliable queues.',
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    'Alex Rivera (Lead Full Stack Architect)',
    '2026-08-12',
    8,
    'Published',
    'Learn how to architect enterprise SaaS platforms with Neon PostgreSQL and autonomous agentic AI.',
    '["Enterprise SaaS", "Agentic AI Platform", "Neon PostgreSQL", "React 19"]'::jsonb
  ),

  -- 4. Digital Marketing & PPC Growth Article
  (
    'High-Intent Google Ads & Search Architecture for Local Service Agencies',
    'high-intent-google-ads-local-services-playbook',
    'marketing',
    'marketing.oneworldsolutionsusa.com',
    'Digital Marketing & PPC',
    'How to eliminate wasted ad spend and capture high-intent leads using exact-match structures, localized landing page variants, and strict conversion rate tracking.',
    '# High-Intent Google Ads & Search Architecture for Local Service Agencies\n\nScaling paid acquisition profitably requires filtering out low-intent search traffic and maintaining high Quality Scores through synchronized ad copy and landing page relevance.\n\n### Core Optimization Principles\n1. **Aggressive Negative Keyword Sculpting**: Prevent broad-match budget leaks.\n2. **Dynamic Landing Page Routing**: Match the search query directly with the service category.\n3. **First-Party Conversion Signals**: Track confirmed phone calls and completed intake submissions directly in your CRM.',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    'Marcus Vance (Senior Performance Marketer)',
    '2026-08-14',
    7,
    'Published',
    'Playbook for high-intent Google Ads campaigns, conversion tracking, and localized search marketing.',
    '["Google Ads Strategy", "PPC Performance", "Conversion Rate Optimization", "Local Search SEO"]'::jsonb
  )
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  vertical = EXCLUDED.vertical,
  target_domain = EXCLUDED.target_domain,
  category = EXCLUDED.category,
  summary = EXCLUDED.summary,
  content = EXCLUDED.content,
  cover_image = EXCLUDED.cover_image,
  author = EXCLUDED.author,
  date = EXCLUDED.date,
  read_time_minutes = EXCLUDED.read_time_minutes,
  status = EXCLUDED.status,
  meta_description = EXCLUDED.meta_description,
  keywords = EXCLUDED.keywords,
  updated_at = NOW();

-- ==============================================================================
-- 10. INITIAL SEED LEADS FOR IMMEDIATE TESTING & PIPELINE VERIFICATION
-- ==============================================================================
INSERT INTO public.leads (
    reference, date, name, email, phone, category, vertical, service, source, status, priority, progress_percent, notes, documents,
    gov_form_status, gov_form_ref, vfs_status, vfs_ref, courier_status, courier_ref
) VALUES 
(
    'REF-100241', '2026-08-04', 'Ananya Sharma', 'ananya.sharma@example.com', '+1 (415) 555-0132',
    'Passport & Visa Services', 'passport', 'Passport Renewal', 'Form', 'In Progress', 'Normal', 45,
    'Documents received, awaiting VFS appointment.', '["passport-bio.pdf", "address-proof.png"]'::jsonb,
    'Completed', 'GOV-88231', 'In Progress', 'VFS-45120', 'Not Started', ''
),
(
    'REF-100244', '2026-08-03', 'Daniel Okafor', 'daniel@brightlabs.co', '+1 (646) 555-0179',
    'Website Development', 'software', 'Startup MVP Build', 'Form', 'In Progress', 'High', 65,
    'Sprint 2 active. Next.js full-stack platform build.', '["brief.pdf", "ui-wireframes.fig"]'::jsonb,
    'Completed', 'TECH-STACK-AUDIT', 'In Progress', 'SPRINT-2-ACTIVE', 'Not Started', ''
),
(
    'REF-526229', '2026-08-05', 'Marcus Vance', 'marcus.v@enterprisecorp.io', '+1 (312) 555-9081',
    'Custom Software & AI', 'software', 'Custom Web Application (Full-Stack)', 'Form', 'In Progress', 'High', 75,
    'Architecture verified. Zero-vulnerability CI/CD pipeline active.', '["Project_Specification_Doc.pdf"]'::jsonb,
    'Completed', 'SOC2-AUDIT-PASSED', 'In Progress', 'DEV-SPRINT-03', 'Not Started', ''
)
ON CONFLICT (reference) DO NOTHING;
