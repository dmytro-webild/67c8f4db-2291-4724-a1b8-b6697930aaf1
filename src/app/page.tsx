"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Award, Hammer, Building, ShieldCheck, Users, MessageSquare, HelpCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-shift"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="compact"
      sizing="largeSmallSizeMediumTitles"
      background="none"
      cardStyle="inset"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Noven Arc Construction"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Projects", id: "projects" },
            { name: "Team", id: "team" },
            { name: "Testimonials", id: "testimonials" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Get a Quote", href: "#contact" }}
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ErKPb38NvHP3FVfKDoFnBIH4lk/uploaded-1780931809093-ctvhnmf5.png"
          logoAlt="Noven Arc Construction Logo"
        />
      </div>
      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          title="Laying the Foundations for a Stronger Future"
          description="Noven Arc Construction specializes in comprehensive groundworks, delivering robust and reliable foundations for projects of all scales. From site preparation to utility installation, we build with precision and integrity."
          background={{ variant: "plain" }}
          tag="Groundworks Experts"
          tagAnimation="blur-reveal"
          buttons={[
            { text: "Our Services", href: "#services" },
            { text: "View Projects", href: "#projects" }
          ]}
          buttonAnimation="blur-reveal"
          mediaItems={[
            { imageSrc: "http://img.b2bpic.net/free-photo/man-using-excavator-digging-day-light_23-2149194784.jpg", imageAlt: "Large excavator digging ground on a construction site" },
            { imageSrc: "http://img.b2bpic.net/free-photo/construction-workers-are-installing-steel-rods-reinforced-concrete-beam_1150-6193.jpg", imageAlt: "Aerial view of a construction site with blueprints" }
          ]}
          mediaAnimation="blur-reveal"
          rating={5}
          ratingText="Trusted by industries nationwide"
        />
      </div>
      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[
            { type: "text", content: "About Noven Arc " },
            { type: "image", src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ErKPb38NvHP3FVfKDoFnBIH4lk/uploaded-1780931809093-ctvhnmf5.png", alt: "Noven Arc Construction Logo" },
            { type: "text", content: " Construction" }
          ]}
          buttons={[
            { text: "Learn More", href: "#" }
          ]}
          buttonAnimation="blur-reveal"
          useInvertedBackground={true}
        />
      </div>
      <div id="services" data-section="services">
        <FeatureCardSix
          title="Our Groundbreaking Services"
          description="From initial site clearance to complex foundation work, Noven Arc Construction provides a full spectrum of groundworks solutions."
          tag="Services"
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            { title: "Site Preparation & Earthworks", description: "Comprehensive excavation, land leveling, and soil stabilization to create a perfect canvas for construction.", imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-construction-site_23-2148751969.jpg", imageAlt: "Construction worker operating a bulldozer" },
            { title: "Drainage & Utilities", description: "Expert installation of drainage systems, sewer lines, water mains, and underground utilities, ensuring seamless operation.", imageSrc: "http://img.b2bpic.net/free-photo/3d-geometric-abstract-twist-background_1048-17187.jpg", imageAlt: "Pipe laying for drainage system installation" },
            { title: "Foundation Construction", description: "Designing and building robust foundations for commercial, residential, and industrial structures with precision and durability.", imageSrc: "http://img.b2bpic.net/free-photo/construction-workers-are-installing-steel-rods-reinforced-concrete-beam_1150-6196.jpg", imageAlt: "Concrete foundation pouring at a construction site" }
          ]}
        />
      </div>
      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Our Impact & Expertise"
          description="Decades of experience and a commitment to excellence are reflected in our proven track record."
          tag="Reliability"
          tagIcon={Award}
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="depth-3d"
          metrics={[
            { id: "m1", icon: Hammer, title: "Projects Completed", value: "250+" },
            { id: "m2", icon: Building, title: "Years in Business", value: "15+" },
            { id: "m3", icon: ShieldCheck, title: "Safety Record", value: "99.9%" },
            { id: "m4", icon: Users, title: "Satisfied Clients", value: "180+" }
          ]}
        />
      </div>
      <div id="projects" data-section="projects">
        <ProductCardOne
          title="Our Groundworks Projects"
          description="Explore a selection of our successful groundworks projects, demonstrating our versatility and expertise across various sectors."
          tag="Portfolio"
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="bento-grid"
          animationType="slide-up"
          products={[
            { id: "p1", name: "Commercial Site Prep", price: "Project 1", imageSrc: "http://img.b2bpic.net/free-photo/new-recently-built-highway-brcko-district-bosnia-herzegovina_181624-3990.jpg", imageAlt: "Large scale commercial groundworks project completed" },
            { id: "p2", name: "Residential Foundations", price: "Project 2", imageSrc: "http://img.b2bpic.net/free-photo/brutal-beard-worker-man-suit-construction-worker-safety-orange-helmet-with-pallet-truck_627829-11411.jpg", imageAlt: "Residential housing estate groundworks preparation" },
            { id: "p3", name: "Infrastructure Development", price: "Project 3", imageSrc: "http://img.b2bpic.net/free-photo/road-repair-construction-equipment-temporary-traffic-signs_169016-68754.jpg", imageAlt: "Road construction groundwork heavy machinery" },
            { id: "p4", name: "Utility Installations", price: "Project 4", imageSrc: "http://img.b2bpic.net/free-photo/electrician-working-near-board-with-wires-installation-connection-electrics_169016-5877.jpg", imageAlt: "Utility trench installation for fiber optic cables" },
            { id: "p5", name: "Industrial Groundwork", price: "Project 5", imageSrc: "http://img.b2bpic.net/free-photo/industrial-park-factory-building-warehouse_1417-1925.jpg", imageAlt: "Industrial facility ground preparation construction" },
            { id: "p6", name: "Public Space Foundations", price: "Project 6", imageSrc: "http://img.b2bpic.net/free-photo/carpenter-working-sawmill-wood-manufacture_1303-22899.jpg", imageAlt: "Landscaping groundworks for park development" }
          ]}
        />
      </div>
      <div id="team" data-section="team">
        <TeamCardEleven
          title="Meet Our Dedicated Team"
          description="Our experienced professionals are the backbone of Noven Arc Construction, bringing expertise and passion to every groundwork project."
          textboxLayout="default"
          tag="Our Experts"
          tagAnimation="blur-reveal"
          useInvertedBackground={true}
          animationType="slide-up"
          groups={[
            { id: "leadership", groupTitle: "Leadership", members: [{ id: "t1", title: "Johnathan Doe", subtitle: "Founder & CEO", detail: "Over 25 years of industry experience.", imageSrc: "http://img.b2bpic.net/free-photo/engineers-helmets-standing-by-factory_1157-35592.jpg", imageAlt: "Johnathan Doe, Founder & CEO" }, { id: "t2", title: "Alice Smith", subtitle: "Operations Director", detail: "Ensuring project efficiency and delivery.", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-talking-phone_23-2148751973.jpg", imageAlt: "Alice Smith, Operations Director" }] },
            { id: "project-management", groupTitle: "Project Management", members: [{ id: "t3", title: "Mark Wilson", subtitle: "Senior Project Manager", detail: "Leading large-scale groundworks initiatives.", imageSrc: "http://img.b2bpic.net/free-photo/interaction-contractors_1098-14893.jpg", imageAlt: "Mark Wilson, Senior Project Manager" }, { id: "t4", title: "Sarah Brown", subtitle: "Civil Engineer", detail: "Specializing in complex site solutions.", imageSrc: "http://img.b2bpic.net/free-photo/architect-finishing-home-schematics-after-collaborating-with-engineers-ensure-designs-meet-client_482257-133033.jpg", imageAlt: "Sarah Brown, Civil Engineer" }]
            }
          ]}
        />
      </div>
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          cardTitle="What Our Clients Say"
          cardTag="Client Feedback"
          cardTagIcon={MessageSquare}
          buttons={[
            { text: "Read All Reviews", href: "#" }
          ]}
          buttonAnimation="blur-reveal"
          cardAnimation="slide-up"
          useInvertedBackground={false}
          testimonials={[
            { id: "test1", name: "Robert Davis", imageSrc: "http://img.b2bpic.net/free-photo/happy-professional-architecture-holding-clipboard-construction-site_23-2148204025.jpg", imageAlt: "Robert Davis, CEO of BuildCorp" },
            { id: "test2", name: "Jessica Lee", imageSrc: "http://img.b2bpic.net/free-photo/cheerful-good-looking-young-caucasian-man-blue-t-shirt-gloves-smiling-with-teeth-being-tired-from-hard-work-garden-farmer-planting-leaves-countryside-house_176420-19908.jpg", imageAlt: "Jessica Lee, Property Developer" },
            { id: "test3", name: "Thomas White", imageSrc: "http://img.b2bpic.net/free-photo/engineers-helmets-standing-by-factory_1157-35492.jpg", imageAlt: "Thomas White, Industrial Park Manager" },
            { id: "test4", name: "Maria Garcia", imageSrc: "http://img.b2bpic.net/free-photo/team-architects-studying-blueprints-meeting-while-working-new-engineering-project_273609-6001.jpg", imageAlt: "Maria Garcia, City Planning Official" },
            { id: "test5", name: "James Taylor", imageSrc: "http://img.b2bpic.net/free-photo/smiley-business-man-outdoor_23-2148479594.jpg", imageAlt: "James Taylor, Commercial Real Estate" }
          ]}
        />
      </div>
      <div id="faq" data-section="faq">
        <FaqSplitMedia
          title="Frequently Asked Questions"
          description="Find answers to common inquiries about our groundworks services, process, and commitment to quality."
          tag="Support"
          tagIcon={HelpCircle}
          tagAnimation="blur-reveal"
          textboxLayout="default"
          useInvertedBackground={true}
          mediaAnimation="blur-reveal"
          faqsAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/high-angle-measuring-tools-desk-still-life_23-2150440922.jpg"
          imageAlt="Construction blueprint documents on a table"
          faqs={[
            { id: "faq1", title: "What types of groundworks do you specialize in?", content: "Noven Arc Construction specializes in all aspects of groundworks, including site clearance, bulk excavation, land remediation, drainage systems, utility trenching, and concrete foundations for various project types: residential, commercial, and industrial." },
            { id: "faq2", title: "How do you ensure project safety and compliance?", content: "Safety is our top priority. We adhere to the highest industry standards and regulations, conducting regular risk assessments, providing extensive team training, and utilizing modern, well-maintained equipment. All our projects comply with local and national safety codes." },
            { id: "faq3", title: "Can you handle large-scale commercial projects?", content: "Absolutely. Noven Arc Construction has extensive experience and resources to manage large-scale commercial and industrial groundworks projects, including multi-acre site developments and complex infrastructure installations. Our portfolio includes successful projects for major clients." }
          ]}
        />
      </div>
      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to build a strong foundation for your next project? Get in touch with Noven Arc Construction today for a consultation or quote. Our team is ready to assist you."
          animationType="reveal-blur"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Request a Quote", href: "mailto:info@novenarc.com" },
            { text: "Call Us: (123) 456-7890", href: "tel:+1234567890" }
          ]}
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterBase
          logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ErKPb38NvHP3FVfKDoFnBIH4lk/uploaded-1780931809093-ctvhnmf5.png"
          logoAlt="Noven Arc Construction Logo"
          logoText="Noven Arc Construction"
          copyrightText="© 2024 Noven Arc Construction. All rights reserved."
          columns={[
            { title: "Services", items: [{ label: "Site Prep", href: "#services" }, { label: "Drainage", href: "#services" }, { label: "Foundations", href: "#services" }, { label: "Utilities", href: "#services" }] },
            { title: "Company", items: [{ label: "About Us", href: "#about" }, { label: "Our Projects", href: "#projects" }, { label: "Our Team", href: "#team" }, { label: "Contact", href: "#contact" }] },
            { title: "Legal", items: [{ label: "Privacy Policy", href: "#" }, { label: "Terms of Service", href: "#" }] }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}