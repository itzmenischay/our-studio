// DATA FILE FOR THE ENTIRE APPLICATION



/* ---------------------------- Home Page Data ---------------------------------- */

// Image Imports
import ourWorks1 from "../assets/landingpage/ourworks1.webp"; // Our Works Images
import ourWorks2 from "../assets/landingpage/ourworks2.webp";
import ourWorks3 from "../assets/landingpage/ourworks3.webp";
import ourWorks4 from "../assets/landingpage/ourworks4.webp";
import ourservices1 from "../assets/landingpage/ourservices1.webp"; // Our Services Images
import ourservices2 from "../assets/landingpage/ourservices2.webp";
import ourservices3 from "../assets/landingpage/ourservices3.webp";
import ourservices4 from "../assets/landingpage/ourservices4.webp";

// Our Works Section Data
export const ourWorksData = [
  {
    id: 1,
    img: ourWorks1,
    title: 'Serene Wedding Moments',
    category: 'Weddings',
  },
  {
    id: 2,
    img: ourWorks2,
    title: 'Corporate Event Highlights',
    category: 'Events',
  },
  {
    id: 3,
    img: ourWorks3,
    title: 'Candid Portraiture',
    category: 'Portraits',
  },
  {
    id: 4,
    img: ourWorks4,
    title: 'Fashion Forward',
    category: 'Fashion',
  },
];

// Our Services Section Data
export const ourServicesData = [
    { 
        id: 1, title: "Bridal Shoot", description: "Crafting timeless love stories through cinematic films.", img: ourservices1 
    },
    { 
        id: 2, title: "Commercial Videography", description: "Elevating brands with compelling visual narratives and high-impact commercials.", img: ourservices2 
    },
    { 
        id: 3, title: "Event Photography", description: "Capturing the energy and emotion of every occasion with candid, vibrant photos.", img: ourservices3 
    },
    { 
        id: 4, title: "Portrait Photography", description: "Creating stunning, personality-driven portraits that tell your unique story.", img: ourservices4 
    },
];

/* ------------------------------------------------------------------------------- */

/* -------------------------- Portfolio Page Data -------------------------------- */

//Image Imports
import portfolioImgE1 from "../assets/portfoliopage/portfolioimge1.webp"
import portfolioVidE2 from "../assets/portfoliopage/portfoliovide2.mp4"
import portfolioImgE3 from "../assets/portfoliopage/portfolioimge3.webp"
import portfolioImgE4 from "../assets/portfoliopage/portfolioimge4.webp"
import portfolioImgE5 from "../assets/portfoliopage/portfoliovide5.mp4"
import portfolioImgE6 from "../assets/portfoliopage/portfolioimge6.webp"
import portfolioImgE7 from "../assets/portfoliopage/portfolioimge7.webp"
import portfolioImgE8 from "../assets/portfoliopage/portfolioimge8.webp"

// Portfolio Images Data Array
export const portfolioData = [
    { 
        id: 1, type: "Photo", title: "Engaged & Overjoyed", img: portfolioImgE1, span: "col-span-12 md:col-span-7" 
    },
    { 
        id: 2, type: "Video", title: "Bird's-Eye Vows", img: portfolioVidE2, span: "col-span-12 md:col-span-5" 
    },
    { 
        id: 3, type: "Photo", title: "Our Story, Pre-Wedding", img: portfolioImgE3, span: "col-span-12 md:col-span-4" 
    },
    { 
        id: 4, type: "Photo", title: "Blessed Beginnings", img: portfolioImgE4, span: "col-span-12 md:col-span-8" 
    },
    { 
        id: 5, type: "Video", title: "Promise by the Sacred Flame", img: portfolioImgE5, span: "col-span-12 md:col-span-6" 
    },
    { 
        id: 6, type: "Photo", title: "Partners in Crime, Soon in Life", img: portfolioImgE6, span: "col-span-12 md:col-span-6" 
    },
    {
        id: 7, type: "Photo", title: "Garlands & Giggles", img: portfolioImgE7, span: "col-span-12 md:col-span-4"
    },
    {
        id: 8, type: "Photo", title: "Elegance Personified", img: portfolioImgE8, span: "col-span-12 md:col-span-8"
    }
];

/* ------------------------------------------------------------------------------- */

/* ---------------------------- About Page Data ---------------------------------- */

// Image Imports
import aboutImg1 from "../assets/aboutpage/aboutimg1.webp"
import aboutImg2 from "../assets/aboutpage/aboutimg2.webp"
import aboutImg3 from "../assets/aboutpage/aboutimg3.webp"
import aboutImg4 from "../assets/aboutpage/aboutimg4.webp"
import aboutImg5 from "../assets/aboutpage/aboutimg5.webp"

// About Data Array
export const aboutImages = [
    { 
        id: 1, img: aboutImg1, span: "col-span-12 md:col-span-6" 
    },
    { 
        id: 2, img: aboutImg2, span: "col-span-12 md:col-span-6" 
    },
    { 
        id: 3, img: aboutImg3, span: "col-span-12" 
    },
    {
        id: 4, img: aboutImg4, span: "col-span-12 md:col-span-4"
    },
    {
        id: 5, img: aboutImg5, span: "col-span-12 md:col-span-8"
    },
];

/* ------------------------------------------------------------------------------- */

/* ---------------------------- Our Services Page Data ---------------------------------- */

// Image Imports
import serviceWeddingImg from "../assets/servicepage/service-wedding-img.webp"
import servicePreWeddingImg from "../assets/servicepage/service-prewedding-img.webp"
import serviceRiceCeremonyImg from "../assets/servicepage/service-riceceremony-img.webp"
import serviceBirthdayImg from "../assets/servicepage/service-birthday-img.webp"
import serviceAnniversaryImg from "../assets/servicepage/service-anniversary-img.webp"
import serviceCorporteEventImg from "../assets/servicepage/service-corporateevent-img.webp"
import serviceActingModellingtImg from "../assets/servicepage/service-actingmodelling-img.webp"
import serviceProductAdvertisementImg from "../assets/servicepage/service-productadvertisement-img.webp"
import serviceBusinessAdvertisementImg from "../assets/servicepage/service-businessadvertisement-img.webp"
import servicePortraitImg from "../assets/servicepage/service-portrait-img.webp"

// Services Data Array
export const servicesData = [
    { 
        id: 1, 
        title: "Wedding", 
        description: 
        "Telling your love story through cinematic artistry that feels authentic and unforgettable. From the quiet emotions to grand celebrations, we capture every moment with precision and heart. The result — a timeless film that lets you relive the magic of your day, again and again.", 
        img: serviceWeddingImg 
    },
    { 
        id: 2, 
        title: "Pre-Wedding", 
        description: "Capturing the essence of your journey before the big day. From concept to execution, we design cinematic experiences that reflect your story, emotions, and chemistry. Every frame is crafted to feel timeless and personal.", 
        img: servicePreWeddingImg 
    },
    { 
        id: 3, 
        title: "Rice-Ceremony", 
        description: "Preserving the innocence and joy of your child’s milestone with cinematic storytelling. We handle every detail—from creative framing to post-production—to deliver memories that last a lifetime.", 
        img: serviceRiceCeremonyImg 
    },
    { 
        id: 4, 
        title: "Birthday", 
        description: "Turning celebrations into cinematic memories filled with laughter, color, and emotion. We focus on every precious moment, blending creativity with storytelling for films that make every birthday unforgettable.", 
        img: serviceBirthdayImg 
    },
    { 
        id: 5, 
        title: "Anniversary", 
        description: "Celebrating love, commitment, and shared memories through visually stunning films. We blend cinematic style with heartfelt storytelling to relive your journey in the most beautiful way possible.", 
        img: serviceAnniversaryImg 
    },
    { 
        id: 6, 
        title: "Corporate Events", 
        description: "Showcasing your brand’s professionalism and energy through cinematic event coverage. From planning to delivery, we ensure every frame reflects your company’s values and achievements with clarity and impact.", 
        img: serviceCorporteEventImg 
    },
    { 
        id: 7, 
        title: "Acting/Modelling Portfolio", 
        description: "Building portfolios that highlight your talent, personality, and presence. Our cinematic approach brings out your best angles, expressions, and energy—designed to leave a lasting impression in the industry.", 
        img: serviceActingModellingtImg 
    },
    { 
        id: 8, 
        title: "Products Advertisements", 
        description: "Transforming your product into a visual experience that connects with your audience. We combine creativity, precision, and cinematic detail to showcase features that inspire trust and desire.", 
        img: serviceProductAdvertisementImg 
    },
    { 
        id: 9, 
        title: "Business Advertisements", 
        description: "Creating cinematic ad films that communicate your brand story with clarity and style. From scripting to final edit, we ensure your message resonates and drives real engagement.", 
        img: serviceBusinessAdvertisementImg 
    },
    { 
        id: 10, 
        title: "Portrait Photography", 
        description: "Capturing the individuality and emotion behind every face. Our cinematic lighting and composition techniques turn portraits into timeless works of art that speak beyond words.", img: servicePortraitImg 
    },
];

/* ------------------------------------------------------------------------------- */

/* ---------------------------- About Page Data ---------------------------------- */

// Testimonials Data Array
export const testimonialsData = [
    { id: 1, name: "Jessica & Tom", feedback: "Our Studio captured our wedding day perfectly. The photos and video are breathtaking, and they were an absolute joy to work with. We couldn't be happier!", image: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 2, name: "Creative Minds Inc.", feedback: "The commercial they produced for us exceeded all expectations. Professional, creative, and delivered on time. Highly recommend for any corporate video needs.", image: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: 3, name: "Sarah L.", feedback: "I've never felt so comfortable during a photoshoot. The portraits are stunning and truly capture my personality. The team has a real talent for making you shine.", image: "https://randomuser.me/api/portraits/women/68.jpg" },
    { id: 4, name: "David Chen", feedback: "Incredible event coverage! They caught all the key moments of our conference without being intrusive. The quality is top-notch. Will definitely hire again.", image: "https://randomuser.me/api/portraits/men/8.jpg" },
    { id: 5, name: "David Chen", feedback: "Incredible event coverage! They caught all the key moments of our conference without being intrusive. The quality is top-notch. Will definitely hire again.", image: "https://randomuser.me/api/portraits/men/8.jpg" },
];

/* ------------------------------------------------------------------------------- */