const baseUrl = process.env.NEXT_PUBLIC_APP_URL;
const orgId = `${baseUrl}/#organization`;
const webId = `${baseUrl}/#website`;

export const schemadata = {
  mainSchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Dos and Don'ts",
        "@id": orgId,
        url: baseUrl,
        image: `${baseUrl}/assets/DND.png`,
        sameAs: [
          "https://www.instagram.com/dosanddonts.official",
          "https://www.linkedin.com/company/dos-and-donts",
        ],
        description:
          "Discover dos and don'ts for places worldwide. Search any city or attraction and get concise, actionable guidance.",
      },
      {
        "@type": "WebSite",
        "@id": webId,

        url: baseUrl,
        name: "Dos and Don'ts",
        publisher: {
          "@id": orgId,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${baseUrl}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  },
  homeSchema: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${baseUrl}/#homepage`,
    name: "Dos and Don'ts",
    image: `${baseUrl}/assets/DND.png`,
    url: baseUrl,
    isPartOf: { "@id": webId },
    publisher: { "@id": orgId },
  },
  cocktailPartySchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/blog/cocktail-party-etiquette/#webpage`,
        url: `${baseUrl}/blog/cocktail-party-etiquette`,
        name: "Cocktail Party - Dos and Don'ts",
        isPartOf: { "@id": webId },
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
        breadcrumb: {
          "@id": `${baseUrl}/blog/cocktail-party-etiquette/#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/blog/cocktail-party-etiquette/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${baseUrl}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Cocktail Party Etiquette",
            item: `${baseUrl}/blog/cocktail-party-etiquette`,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${baseUrl}/blog/cocktail-party-etiquette/#blogposting`,
        headline: "Cocktail Party Etiquette: Dos & Don'ts for a Fun Night",
        description:
          "Cocktail parties are all about good food, great conversations, and a relaxed vibe with some fun. But a little etiquette goes a long way in making the evening memorable (for the right reasons!). Here's how to make sure you enjoy the night — without any awkward moments.",
        image: `${baseUrl}/blogs/Cocktail.png`,
        datePublished: "2026-01-01",
        dateModified: "2026-01-29",
        author: { "@id": orgId },
        keywords:
          "cocktail party etiquette, dos and donts, party manners, social etiquette",
        name: "Cocktail Party - Dos and Don'ts",
        mainEntityOfPage: {
          "@id": `${baseUrl}/blog/cocktail-party-etiquette/#webpage`,
        },
      },
    ],
  },
  rulesInIndiaSchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/blog/rules-in-india/#webpage`,
        url: `${baseUrl}/blog/rules-in-india`,
        name: "Rules in India - Dos and Don'ts",
        isPartOf: { "@id": webId },
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
        breadcrumb: {
          "@id": `${baseUrl}/blog/rules-in-india/#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/blog/rules-in-india/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${baseUrl}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Rules in India",
            item: `${baseUrl}/blog/rules-in-india`,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${baseUrl}/blog/rules-in-india/#blogposting`,
        author: { "@id": orgId },
        keywords: "rules in india, dos and donts, kindness, culture",
        name: "Rules in India - Dos and Don'ts",
        headline: "10 Unspoken Rules Everyone Should Know in India",
        description:
          "Visiting in India is a beautiful mix of chaos, colours, culture, and kindness. But like every place, India has its own unspoken rules that locals naturally follow — and visitors often miss. Here's a simple guide to help you blend in effortlessly and avoid those 'oops' moments.",
        image: `${baseUrl}/blogs/indiaRules.png`,
        datePublished: "2026-01-01",
        dateModified: "2026-01-29",
        mainEntityOfPage: {
          "@id": `${baseUrl}/blog/rules-in-india/#webpage`,
        },
      },
    ],
  },
  airbnbFaodailSchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/airbnb/faodail/#webpage`,
        name: "Faodail BnB Goa - Dos and Don'ts",
        url: `${baseUrl}/airbnb/faodail`,
        isPartOf: { "@id": webId },
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
        breadcrumb: {
          "@id": `${baseUrl}/airbnb/faodail/#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/airbnb/faodail/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Faodail BnB Goa",
            item: `${baseUrl}/airbnb/faodail`,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${baseUrl}/airbnb/faodail/#blogposting`,
        author: { "@id": orgId },
        keywords: "hotel, goa, airbnb, dos and donts, blog",
        name: "Faodail BnB Goa - Dos and Don'ts",
        headline: "Faodail BNB - Goa - Premium Apartments & Villas",
        description:
          "Experience the ultimate luxury with Faodail BNB,showcasing stunning properties that blend modern comfort with Goan charm.  Explore our collection of curated 30+ luxurious properties nestled in Goa, each uniquely designed to provide a perfect blend of comfort and Goan charm.Whether you're visiting solo, with friends, family, a loved one, or your furry companion, Faodail BnB aims to deliver a boutique, best-in-class experience every single time.",
        image: `${baseUrl}/assets/AirbnbGoa.png`,
        datePublished: "2026-01-01",
        dateModified: "2026-01-29",
        mainEntityOfPage: {
          "@id": `${baseUrl}/airbnb/faodail/#webpage`,
        },
      },
    ],
  },
  marathonPangongLakeSchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/marathon/pangongfrozenlake/#webpage`,
        name: "Pangong frozen lake run - Dos and Don'ts",
        url: `${baseUrl}/marathon/pangongfrozenlake`,
        isPartOf: { "@id": webId },
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
        breadcrumb: {
          "@id": `${baseUrl}/marathon/pangongfrozen/#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/marathon/pangongfrozen/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Pangong frozen lake run",
            item: `${baseUrl}/marathon/pangongfrozen`,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${baseUrl}/marathon/pangongfrozenlake/#blogposting`,
        author: { "@id": orgId },
        name: "Pangong frozen lake run - Dos and Don'ts",
        keywords: "ladhak, pangong, dos and donts, frozen lake",
        headline:
          "Pangong Frozen Lake Run - Extreme Cold - High altitude - Ice surface",
        description:
          "The Pangong Frozen Lake Marathon is a unique, high-altitude endurance event on the frozen surface of Pangong Tso in Ladakh, India, recognized as the world's highest frozen lake marathon, promoting adventure and climate awareness. Organized by the Adventure Sports Foundation of Ladakh (ASFL), it's a physically demanding challenge for seasoned runners, offering full, half, and shorter fun runs on the ice with breathtaking Himalayan views and cultural immersion, held in the extreme cold of February.",
        image: `${baseUrl}/assets/pangong_frozen_marathon.png`,
        datePublished: "2026-01-01",
        dateModified: "2026-01-29",
        mainEntityOfPage: {
          "@id": `${baseUrl}/marathon/pangongfrozenlake/#webpage`,
        },
      },
    ],
  },
  aboutUsSchema: {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${baseUrl}/about-us/#aboutpage`,
    isPartOf: { "@id": webId },
    publisher: { "@id": orgId },
    url: `${baseUrl}/about-us`,
    name: "About Us - Dos and Don'ts",
    description:
      "Hey! Welcome to Dos and Don'ts, your go-to spot where doing the right stuff and ditching the wrong stuff makes all the difference.",
    image: `${baseUrl}/assets/DND.png`,
    author: {
      "@type": "Organization",
      name: "Dos and Don'ts",
    },
    datePublished: "2026-01-01",
    dateModified: "2026-01-29",
  },
  whatInspiredUsSchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/what-inspired-us/#webpage`,
        name: "What Inspried Us - Dos and Don'ts",
        url: `${baseUrl}/what-inspired-us`,
        isPartOf: { "@id": webId },
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
      },
      {
        "@type": "Article",
        "@id": `${baseUrl}/what-inspired-us/#article`,
        publisher: { "@id": orgId },
        name: "What Inspried Us - Dos and Don'ts",
        keywords: "inspired, dos and donts",
        description:
          "Learn what inspired the creation of Dos and Don'ts and the experiences that shaped our mission to guide people the right way.",
        image: `${baseUrl}/blogs/what inspired.png`,
        author: { "@id": orgId },
        datePublished: "2026-01-01",
        dateModified: "2026-01-29",
        mainEntityOfPage: {
          "@id": `${baseUrl}/what-inspired-us/#webpage`,
        },
      },
    ],
  },
  whatMakesUsDifferentSchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/what-makes-us-different/#webpage`,
        url: `${baseUrl}/what-makes-us-different`,
        name: "What Make Us Different - Dos and Don'ts",
        isPartOf: { "@id": webId },
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
      },
      {
        "@type": "Article",
        "@id": `${baseUrl}/what-makes-us-different/#article`,
        name: "What Make Us Different - Dos and Don'ts",
        keywords: "difference, dos and donts",
        description:
          "See what sets Dos and Don'ts apart—simple, honest dos and don'ts based on real experiences, not opinions.",
        image: `${baseUrl}/blogs/What Makes Us Different.png`,
        author: { "@id": orgId },
        datePublished: "2026-01-01",
        dateModified: "2026-01-29",
        mainEntityOfPage: {
          "@id": `${baseUrl}/what-makes-us-different/#webpage`,
        },
      },
    ],
  },
  howItWorksSchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/how-it-works/#webpage`,
        url: `${baseUrl}/how-it-works`,
        name: "How It Works - Dos and Don'ts",
        isPartOf: { "@id": webId },
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
      },
      {
        "@type": "Article",
        "@id": `${baseUrl}/how-it-works/#article`,
        publisher: { "@id": orgId },
        name: "How It Works - Dos and Don'ts",
        keywords: "how it works, dos and donts, decisions, understanding",
        description:
          "Learn how Dos and Don'ts works—from discovering places to understanding dos and don'ts that help you make better decisions.",
        image: `${baseUrl}/assets/DND.png`,
        author: { "@id": orgId },
        datePublished: "2026-01-01",
        dateModified: "2026-01-29",
        mainEntityOfPage: {
          "@id": `${baseUrl}/how-it-works/#webpage`,
        },
      },
    ],
  },
  websiteDosAndDontsSchema: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/website-dos-and-donts/#webpage`,
        name: "Website Dos & Don'ts - Dos and Don'ts",
        url: `${baseUrl}/website-dos-and-donts`,
        isPartOf: { "@id": webId },
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
      },
      {
        "@type": "Article",
        "@id": `${baseUrl}/website-dos-and-donts/#article`,
        publisher: { "@id": orgId },
        name: "Website Dos & Don'ts - Dos and Don'ts",
        keywords: "dos and donts, safe, reliable, experience",
        description:
          "Understand the dos and don'ts of using the Dos and Don'ts website to ensure a safe, respectful, and reliable experience.",
        image: `${baseUrl}/assets/DND.png`,
        author: { "@id": orgId },
        datePublished: "2026-01-01",
        dateModified: "2026-01-29",
        mainEntityOfPage: {
          "@id": `${baseUrl}/website-dos-and-donts/#webpage`,
        },
      },
    ],
  },
  privacyPolicySchema: {
    "@context": "https://schema.org",
    "@type": "PrivacyPolicy",
    "@id": `${baseUrl}/privacy-policy`,
    isPartOf: { "@id": webId },
    publisher: { "@id": orgId },
    url: `${baseUrl}/privacy-policy`,
    name: "Privacy Policy - Dos and Don'ts",
    description:
      "Read the Dos and Don'ts Privacy Policy to understand how we collect, use, and protect your personal information.",
    image: `${baseUrl}/assets/DND.png`,
    datePublished: "2026-01-01",
    dateModified: "2026-01-29",
  },
  termsAndConditionsSchema: {
    "@context": "https://schema.org",
    "@type": "TermsOfService",
    "@id": `${baseUrl}/terms-and-conditions`,
    isPartOf: { "@id": webId },
    publisher: { "@id": orgId },
    url: `${baseUrl}/terms-and-conditions`,
    name: "Terms & Conditions - Dos and Don'ts",
    description:
      "Review the Terms and Conditions of Dos and Don’ts to understand the rules, responsibilities, and guidelines for using our platform.",
    image: `${baseUrl}/assets/DND.png`,
    datePublished: "2026-01-01",
    dateModified: "2026-01-29",
  },
  disclaimerSchema: {
    "@context": "https://schema.org",
    "@type": "Disclaimer",
    "@id": `${baseUrl}/disclaimer/#disclaimer`,
    isPartOf: { "@id": webId },
    publisher: { "@id": orgId },
    url: `${baseUrl}/disclaimer`,
    name: "Disclaimer - Dos and Don'ts",
    description:
      "Read the Dos and Don’ts Disclaimer to understand the limitations of information provided and how content should be used responsibly.",
    image: `${baseUrl}/assets/DND.png`,
    author: {
      "@type": "Organization",
      name: "Dos and Don'ts",
    },
    datePublished: "2026-01-01",
    dateModified: "2026-01-29",
  },
  feedbackSchema: {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${baseUrl}/user/feedback/#contactpage`,
    isPartOf: { "@id": webId },
    publisher: { "@id": orgId },
    url: `${baseUrl}/user/feedback`,
    name: "Feedback - Dos and Don'ts",
    description:
      "Share your feedback, suggestions, or issues to help us improve Dos and Don'ts and make experiences better for everyone.",
    image: `${baseUrl}/assets/DND.png`,
    datePublished: "2026-01-01",
    dateModified: "2026-01-29",
  },
};
