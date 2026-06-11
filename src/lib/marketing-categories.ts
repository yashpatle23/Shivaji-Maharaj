import {
  BarChart3,
  FileText,
  Mail,
  MousePointerClick,
  PenTool,
  Search,
  Share2,
  Target,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";

export type MarketingCategory = {
  slug: string;
  name: string;
  tagline: string;
  icon: LucideIcon;
  accent: "blue" | "violet" | "pink" | "orange" | "teal";
  description: string;
  whatWeDo: string[];
  tools: string[];
  process: { step: string; detail: string }[];
  benefits: string[];
};

export const marketingCategories: MarketingCategory[] = [
  {
    slug: "seo",
    name: "SEO",
    tagline: "Rank higher. Convert more.",
    icon: Search,
    accent: "blue",
    description:
      "Technical, on-page, and off-page SEO programmes that build durable organic traffic through keyword strategy, content velocity, structured data, authority building, and Core Web Vitals improvements.",
    whatWeDo: [
      "Technical SEO audits",
      "Keyword research and topical clusters",
      "On-page optimisation",
      "Schema markup and internal linking",
      "Authority link building",
      "Monthly search performance reporting",
    ],
    tools: ["Ahrefs", "SEMrush", "Google Search Console", "Screaming Frog", "Surfer SEO", "GA4"],
    process: [
      { step: "Audit", detail: "Crawl the site, benchmark rankings, and identify technical blockers." },
      { step: "Plan", detail: "Build a keyword map, content roadmap, and priority fix list." },
      { step: "Optimise", detail: "Improve pages, metadata, schema, links, speed, and content depth." },
      { step: "Grow", detail: "Track rankings, refresh content, and scale authority month by month." },
    ],
    benefits: ["Compounding traffic", "Lower CAC", "Higher visibility", "Long-term ROI"],
  },
  {
    slug: "social-media",
    name: "Social Media",
    tagline: "Always-on storytelling that builds audience.",
    icon: Share2,
    accent: "violet",
    description:
      "We create and manage social media systems for Instagram, LinkedIn, YouTube, Facebook, and X — combining strategy, creative production, scheduling, engagement, and reporting.",
    whatWeDo: [
      "Social strategy and content pillars",
      "Monthly content calendars",
      "Reels, shorts, and carousel production",
      "Caption and creative direction",
      "Community management",
      "Performance reporting",
    ],
    tools: ["Meta Business Suite", "Buffer", "Canva", "CapCut", "Sprout Social", "Later"],
    process: [
      { step: "Position", detail: "Define audience, brand voice, content pillars, and channel mix." },
      { step: "Produce", detail: "Batch content with strong hooks, visuals, captions, and CTAs." },
      { step: "Publish", detail: "Schedule consistently and manage community interactions." },
      { step: "Improve", detail: "Review performance weekly and double down on winning formats." },
    ],
    benefits: ["Audience growth", "Better brand recall", "Consistent publishing", "Stronger engagement"],
  },
  {
    slug: "content-creation",
    name: "Content Creation",
    tagline: "Editorial systems that compound authority.",
    icon: PenTool,
    accent: "violet",
    description:
      "We build content engines for blogs, landing pages, lead magnets, newsletters, and campaigns — planned around audience intent, search demand, brand voice, and measurable conversion goals.",
    whatWeDo: [
      "Pillar and cluster content strategy",
      "SEO blogs and long-form articles",
      "Landing page and sales copy",
      "Lead magnets and whitepapers",
      "Newsletter content",
      "Content repurposing",
    ],
    tools: ["Notion", "Frase", "Surfer SEO", "Grammarly", "Beehiiv", "Webflow CMS"],
    process: [
      { step: "Research", detail: "Map audience questions, keyword gaps, and competitive opportunities." },
      { step: "Plan", detail: "Create briefs, editorial calendars, and distribution priorities." },
      { step: "Create", detail: "Write, edit, design, and package content for every channel." },
      { step: "Measure", detail: "Track rankings, engagement, leads, and conversion contribution." },
    ],
    benefits: ["Authority building", "More qualified leads", "Reusable assets", "Organic growth"],
  },
  {
    slug: "video-creation",
    name: "Video Creation",
    tagline: "Reels, shorts, and films that move metrics.",
    icon: Video,
    accent: "pink",
    description:
      "We create platform-ready videos including reels, shorts, YouTube content, product explainers, testimonials, and brand films with scripting, editing, captions, motion graphics, and distribution versions.",
    whatWeDo: [
      "Short-form video concepts",
      "YouTube and long-form editing",
      "Product demos and explainers",
      "Brand films and testimonials",
      "Motion graphics and captions",
      "Platform-specific exports",
    ],
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut Pro", "Descript", "Riverside"],
    process: [
      { step: "Concept", detail: "Define audience, hook, script, shot list, and CTA." },
      { step: "Capture", detail: "Shoot, source, or direct footage remotely with clear creative guidance." },
      { step: "Edit", detail: "Cut, caption, colour, sound design, and optimise pacing." },
      { step: "Distribute", detail: "Deliver versions for reels, shorts, ads, web, and sales teams." },
    ],
    benefits: ["Higher reach", "Better retention", "Stronger trust", "Reusable video library"],
  },
  {
    slug: "ppc",
    name: "PPC",
    tagline: "Performance campaigns with measurable ROAS.",
    icon: MousePointerClick,
    accent: "orange",
    description:
      "We manage pay-per-click campaigns across search, social, display, video, and retargeting channels with conversion tracking, landing page alignment, budget pacing, and continuous creative testing.",
    whatWeDo: [
      "Account audits and restructuring",
      "Search, social, and retargeting campaigns",
      "Landing page and funnel alignment",
      "Conversion tracking setup",
      "Creative testing frameworks",
      "Weekly performance optimisation",
    ],
    tools: ["Google Ads", "Meta Ads", "LinkedIn Ads", "YouTube Ads", "GA4", "Hotjar"],
    process: [
      { step: "Audit", detail: "Review funnel, tracking, audiences, keywords, and unit economics." },
      { step: "Build", detail: "Set campaigns, creatives, landing pages, and conversion events." },
      { step: "Test", detail: "Run controlled tests across offers, audiences, copy, and creative." },
      { step: "Scale", detail: "Move budget to winners and reduce wasted spend quickly." },
    ],
    benefits: ["Fast lead flow", "Clear ROI", "Controlled spend", "Scalable campaigns"],
  },
  {
    slug: "email-marketing",
    name: "Email Marketing",
    tagline: "Lifecycle journeys that nurture and convert.",
    icon: Mail,
    accent: "teal",
    description:
      "We design email marketing systems for newsletters, automations, promotions, onboarding, win-back flows, and customer retention with segmentation, deliverability hygiene, testing, and reporting.",
    whatWeDo: [
      "List health and deliverability audits",
      "Segmentation and lifecycle mapping",
      "Welcome and nurture flows",
      "Promotional campaign calendars",
      "Template and copy creation",
      "A/B testing and revenue reporting",
    ],
    tools: ["Klaviyo", "Mailchimp", "Customer.io", "ConvertKit", "Postmark", "Mailmodo"],
    process: [
      { step: "Diagnose", detail: "Review list quality, current flows, engagement, and deliverability." },
      { step: "Architect", detail: "Map segments, triggers, offers, and message sequences." },
      { step: "Produce", detail: "Create emails, templates, automations, and tracking." },
      { step: "Optimise", detail: "Improve subject lines, timing, offers, and segmentation." },
    ],
    benefits: ["Owned audience", "Higher repeat sales", "Better retention", "High ROI channel"],
  },
  {
    slug: "analytics",
    name: "Analytics",
    tagline: "Decisions powered by clean data.",
    icon: BarChart3,
    accent: "blue",
    description:
      "We set up marketing analytics, attribution, dashboards, and reporting so teams can understand channel performance, campaign ROI, lead quality, and customer behaviour with confidence.",
    whatWeDo: [
      "GA4 and GTM implementation",
      "Conversion event tracking",
      "Dashboard creation",
      "Attribution and funnel reporting",
      "Campaign performance analysis",
      "Weekly executive insights",
    ],
    tools: ["GA4", "Google Tag Manager", "Looker Studio", "Mixpanel", "Amplitude", "PostHog"],
    process: [
      { step: "Audit", detail: "Check data quality, tag coverage, naming, and conversion gaps." },
      { step: "Instrument", detail: "Set up events, goals, UTMs, pixels, and dashboards." },
      { step: "Model", detail: "Connect performance data to funnel, cohorts, and customer value." },
      { step: "Report", detail: "Deliver clear insights and recommended next actions." },
    ],
    benefits: ["Cleaner reporting", "Smarter decisions", "Less wasted spend", "Better accountability"],
  },
  {
    slug: "influencer-marketing",
    name: "Influencer Marketing",
    tagline: "Creator partnerships that drive measurable lift.",
    icon: Users,
    accent: "violet",
    description:
      "We manage influencer campaigns from creator discovery and outreach to briefs, approvals, posting, tracking, and reporting — focused on trusted recommendations and measurable outcomes.",
    whatWeDo: [
      "Creator research and shortlisting",
      "Outreach and negotiation",
      "Campaign briefs and creative direction",
      "Contracting and posting calendars",
      "UTM and promo code tracking",
      "Performance reporting",
    ],
    tools: ["Modash", "GRIN", "Aspire", "Heepsy", "Notion", "GA4"],
    process: [
      { step: "Map", detail: "Identify creator profiles your audience already trusts." },
      { step: "Vet", detail: "Review fit, engagement quality, audience, and authenticity." },
      { step: "Activate", detail: "Brief creators, approve content, and coordinate launch dates." },
      { step: "Measure", detail: "Track reach, clicks, sales, lift, and repeat partnership potential." },
    ],
    benefits: ["Trusted reach", "Creator-led content", "Audience expansion", "Stronger social proof"],
  },
  {
    slug: "affiliate-marketing",
    name: "Affiliate Marketing",
    tagline: "Partner programmes that turn reach into revenue.",
    icon: Target,
    accent: "orange",
    description:
      "We design and manage affiliate marketing programmes with partner recruitment, commission structures, tracking, enablement assets, fraud controls, and performance optimisation.",
    whatWeDo: [
      "Affiliate programme strategy",
      "Partner recruitment and onboarding",
      "Commission and offer planning",
      "Tracking link and payout setup",
      "Partner enablement assets",
      "Performance and fraud monitoring",
    ],
    tools: ["Impact", "PartnerStack", "Rewardful", "ShareASale", "Tapfiliate", "GA4"],
    process: [
      { step: "Design", detail: "Define partner types, offers, commission model, and rules." },
      { step: "Recruit", detail: "Find, qualify, and onboard relevant partners and publishers." },
      { step: "Enable", detail: "Provide links, creative, copy, and reporting access." },
      { step: "Optimise", detail: "Track quality, reward top partners, and prevent low-value activity." },
    ],
    benefits: ["Performance-based growth", "Partner reach", "Lower upfront risk", "Scalable revenue"],
  },
];

export function getCategoryBySlug(slug: string): MarketingCategory | undefined {
  return marketingCategories.find((c) => c.slug === slug);
}
