import React from "react";
import { NavItem, Project, Service, TeamMember } from "./types";

export const NAV_LINKS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "The Azure Terraces",
    location: "Maitama District, Abuja",
    type: "Residential",
    status: "Completed",
    description:
      "Ultra-modern 5-bedroom luxury terraces featuring smart home automation and rooftop lounges.",
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    price: "₦450,000,000",
  },
  {
    id: "2",
    title: "Capital View Apartments",
    location: "Wuse II, Abuja",
    type: "Residential",
    status: "Ongoing",
    description:
      "Bespoke 3-bedroom apartments with a stunning view of the Abuja city skyline.",
    imageUrl:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200",
    price: "₦120,000,000",
  },
  {
    id: "3",
    title: "Eden Gated Community",
    location: "Asokoro, Abuja",
    type: "Residential",
    status: "Upcoming",
    description:
      "An exclusive sanctuary of 50 luxury villas nestled in the heart of Asokoro.",
    imageUrl:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
    price: "₦850,000,000",
  },
];

export const SERVICES: Service[] = [
  {
    id: "s1",
    title: "Property Development",
    description:
      "We conceptualize and build iconic structures that redefine the Abuja landscape.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    id: "s2",
    title: "Real Estate Consultancy",
    description:
      "Expert advice on investment opportunities and market trends in the Nigerian real estate sector.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    id: "s3",
    title: "Facility Management",
    description:
      "Ensuring your assets maintain their value through professional maintenance and management.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
  },
];

export const TEAM: TeamMember[] = [
  {
    id: "t1",
    name: "Engr. Zechariah Ahmed",
    role: "Managing Director / CEO",
    bio: "With over 15 years in civil engineering and urban development, Engr. Ahmed leads Zee Ace with vision and integrity.",
    imageUrl:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "t2",
    name: "Mrs. Amina Yusuf",
    role: "Chief Operations Officer",
    bio: "Amina specializes in operational efficiency and strategic partnerships within the West African real estate market.",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: "t3",
    name: "Mr. David Olatunji",
    role: "Head of Business Development",
    bio: "David brings a wealth of knowledge in land acquisition and investor relations.",
    imageUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
  },
];
