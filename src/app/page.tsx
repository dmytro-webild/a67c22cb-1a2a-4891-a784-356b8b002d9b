"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Award, Coffee, Compass, Droplets, Star, Sun, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSmallSizeLargeTitles"
        background="grid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "home",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Amenities",
          id: "features",
        },
        {
          name: "Rooms",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Port Harbor Hotel"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitKpi
      background={{
        variant: "gradient-bars",
      }}
      title="Timeless Elegance by the Harbor"
      description="Experience the serene beauty of the Port Harbor Hotel in Uganda, where luxury meets the peaceful rhythm of the lakeshore."
      kpis={[
        {
          value: "15+",
          label: "Luxury Suites",
        },
        {
          value: "24/7",
          label: "Concierge Service",
        },
        {
          value: "100%",
          label: "Lake Views",
        },
      ]}
      enableKpiAnimation={true}
      imageSrc="http://img.b2bpic.net/free-photo/old-wooden-dock-sea-sunlight-sunset_181624-39634.jpg?_wi=1"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-beautiful-hipster-woman-summer-vacation-asia-relaxing-tropical-beach-digital-photo-camera-casual-boho-style-sea-landscape-slim-tanned-body-travel-alone_285396-6253.jpg",
          alt: "Traveler 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-woman-straw-hat-having-fun-stretches-hands-camera_273443-595.jpg",
          alt: "Traveler 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-woman-drinking-cocktail-lying-chaise-near-swimming-pool_176420-1588.jpg",
          alt: "Traveler 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-young-woman-red-raincoat-rides-private-yacht-stockholm-sweden_72229-288.jpg",
          alt: "Traveler 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-asian-woman-relax-smile-leisure-around-outdoor-swimming-pool-nearly-sea_74190-14050.jpg",
          alt: "Traveler 5",
        },
      ]}
      avatarText="Trusted by 10,000+ travelers"
      marqueeItems={[
        {
          type: "text",
          text: "Uganda's Premier Resort",
        },
        {
          type: "text-icon",
          text: "Award Winning",
          icon: Award,
        },
        {
          type: "text",
          text: "Sustainable Luxury",
        },
        {
          type: "text-icon",
          text: "Private Harbor Access",
          icon: Star,
        },
        {
          type: "text",
          text: "World Class Dining",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="A Legacy of Hospitality"
      description="Founded with the vision to provide an unmatched experience in Uganda, Port Harbor Hotel combines traditional hospitality with modern luxury to create memories that last a lifetime."
      metrics={[
        {
          value: "20+",
          title: "Years of Experience",
        },
        {
          value: "4.9",
          title: "Guest Rating",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/photorealistic-wooden-house-interior-with-timber-decor-furnishings_23-2151263572.jpg?_wi=1"
      mediaAnimation="slide-up"
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Panoramic Dining",
          description: "Savor local and international cuisine with breathtaking views of the harbor.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/close-up-white-beige-soft-pillows-bed-blanket-bedroom-interior-design-conceptbed-maid-luxury-ideas-concept_609648-89.jpg",
          },
          items: [
            {
              icon: Utensils,
              text: "Gourmet Menu",
            },
            {
              icon: Coffee,
              text: "Scenic Cafe",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/old-wooden-dock-sea-sunlight-sunset_181624-39634.jpg?_wi=2",
          imageAlt: "luxury hotel bedroom suite lake view",
        },
        {
          title: "Harbor Spa & Wellness",
          description: "Reconnect with yourself in our tranquil spa offering holistic treatments.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/luxury-bedroom-interior-with-rich-furniture-scenic-view-from-walkout-deck_1258-111480.jpg",
          },
          items: [
            {
              icon: Droplets,
              text: "Sauna Access",
            },
            {
              icon: Sun,
              text: "Yoga Deck",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-wooden-house-interior-with-timber-decor-furnishings_23-2151263572.jpg?_wi=2",
          imageAlt: "luxury hotel bedroom suite lake view",
        },
        {
          title: "Concierge & Excursions",
          description: "Personalized service to help you discover the hidden gems of Uganda.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/luxury-bathroom-with-tropical-view_23-2152008229.jpg",
          },
          items: [
            {
              icon: Compass,
              text: "Guided Tours",
            },
            {
              icon: Anchor,
              text: "Boat Rentals",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-luxury-bedroom-suite-resort-hotel-with-twin-bed-living_105762-2018.jpg?_wi=1",
          imageAlt: "luxury hotel bedroom suite lake view",
        },
      ]}
      title="Refined Amenities for Every Guest"
      description="Indulge in our curated selection of premium amenities designed to make your stay effortless and unforgettable."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          brand: "Standard",
          name: "Harbor View Suite",
          price: "$150",
          rating: 5,
          reviewCount: "24",
          imageSrc: "http://img.b2bpic.net/free-photo/bed-arrangements-still-life_23-2150533028.jpg",
        },
        {
          id: "2",
          brand: "Premium",
          name: "Lakeside Villa",
          price: "$250",
          rating: 5,
          reviewCount: "18",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-smiling-young-woman-sitting-bed-stretching_23-2148033319.jpg",
        },
        {
          id: "3",
          brand: "Deluxe",
          name: "Presidential Suite",
          price: "$400",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/interior-design-neoclassical-style-with-furnishings-decor_23-2151199304.jpg",
        },
        {
          id: "4",
          brand: "Standard",
          name: "Garden Room",
          price: "$120",
          rating: 4,
          reviewCount: "30",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-luxury-bedroom-suite-resort-hotel-with-twin-bed-living_105762-2018.jpg?_wi=2",
        },
        {
          id: "5",
          brand: "Premium",
          name: "Junior Suite",
          price: "$200",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/books-box-near-tray-with-bouquet_23-2147711643.jpg",
        },
        {
          id: "6",
          brand: "Deluxe",
          name: "Harbor Penthouse",
          price: "$500",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-reading-stairs_23-2149411899.jpg",
        },
      ]}
      title="Our Luxurious Accommodations"
      description="Choose from a range of exquisitely designed rooms and suites tailored for your ultimate comfort."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardThirteen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          handle: "@traveler",
          testimonial: "The most peaceful retreat in Uganda. The views are unmatched.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-woman-green-casual-sweater-hat-outdoor-bridge-with-river-view-enjoys-summer-sunny-day_343596-6241.jpg",
        },
        {
          id: "2",
          name: "John Doe",
          handle: "@bizman",
          testimonial: "Exceptional service and impeccable attention to detail.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/brunette-girl-tanning-relaxing-pool_1157-13773.jpg",
        },
        {
          id: "3",
          name: "Jane Smith",
          handle: "@wander",
          testimonial: "Everything was perfect, from the food to the bed comfort.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-brunette-woman-is-enjoying-morning-with-cup-hot-drink-book-her-hands-rest-relaxation-concept_169016-10477.jpg",
        },
        {
          id: "4",
          name: "Mike Ross",
          handle: "@nature",
          testimonial: "The harbor views are just breathtaking at sunset.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-couple-sitting-bench-by-pool_158595-2251.jpg",
        },
        {
          id: "5",
          name: "Anna Lee",
          handle: "@relax",
          testimonial: "A truly luxurious and relaxing experience, will return soon.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-mid-adult-businesswoman-with-coffee-phone_1262-19184.jpg",
        },
      ]}
      showRating={true}
      title="Guest Experiences"
      description="What our guests say about their stay at Port Harbor Hotel."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "TripAdvisor",
        "Lonely Planet",
        "Condé Nast Traveler",
        "Booking.com",
        "Travel Weekly",
        "Expedia",
        "Forbes Travel",
      ]}
      title="Recognized by Travelers Globally"
      description="Our dedication to quality has been recognized by industry experts and travelers alike."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "What check-in time?",
          content: "Check-in starts at 2 PM local time.",
        },
        {
          id: "2",
          title: "Is parking available?",
          content: "Yes, we offer complimentary secure parking for all guests.",
        },
        {
          id: "3",
          title: "Are meals included?",
          content: "Breakfast is included with all suite bookings.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/caucasian-receptionist-helps-retired-old-man-with-hotel-checkin-verifying-identity-retrieving-reservation-details-female-concierge-holds-checks-passport-male-tourist-focus-background_482257-75152.jpg"
      title="Frequently Asked Questions"
      description="We are here to help make your stay at the Port Harbor Hotel perfect."
      faqsAnimation="blur-reveal"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={true}
      title="Plan Your Visit"
      description="Reach out to our concierge for special requests, booking inquiries, or assistance with planning your stay."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your request or question",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/zen-garden_1368-6288.jpg"
      mediaPosition="right"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Rooms",
              href: "#products",
            },
            {
              label: "Amenities",
              href: "#features",
            },
            {
              label: "About Us",
              href: "#about",
            },
          ],
        },
        {
          title: "Help",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Port Harbor Hotel"
      copyrightText="© 2025 Port Harbor Hotel | Uganda"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
