import { useEffect } from "react";
import automationImage from "@/assets/automation-workflow.jpg";
import analyticsImage from "@/assets/facebook-analytics.jpg";
import schedulingImage from "@/assets/content-calendar.jpg";
import engagementImage from "@/assets/instagram-engagement.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const Features = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { 
      loop: true,
      align: "start",
      dragFree: true
    },
    [Autoplay({ delay: 0, stopOnInteraction: false, stopOnMouseEnter: false, playOnInit: true })]
  );

  const features = [
    {
      title: "Smart Automation",
      description: "Automate posting, engagement, and responses across all platforms",
      image: automationImage,
    },
    {
      title: "Advanced Analytics",
      description: "Track performance, growth metrics, and audience insights",
      image: analyticsImage,
    },
    {
      title: "Content Scheduling", 
      description: "Plan and schedule content across multiple social platforms",
      image: schedulingImage,
    },
    {
      title: "Engagement Tools",
      description: "Manage comments, messages, and community interactions",
      image: engagementImage,
    }
  ];

  return (
    <section className="py-24 relative section-glow overflow-hidden">
      <div className="w-full">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything you need to{" "}
            <span className="glow-text">dominate social media</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Powerful features designed to automate your workflow and amplify your social presence
          </p>
        </div>

        {/* Horizontal Scrolling Features */}
        <div className="relative">
          {/* Left Fade */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          
          {/* Right Fade */}
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {features.map((feature) => (
                <div key={feature.title} className="flex-[0_0_100%] min-w-0 pl-4 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
                  <div className="p-6 space-y-6">
                    {/* Feature Info */}
                    <div className="text-center space-y-4">
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-base leading-relaxed max-w-md mx-auto">
                        {feature.description}
                      </p>
                    </div>

                    {/* Feature Image */}
                    <div className="relative rounded-2xl overflow-hidden shadow-elegant group">
                      <img 
                        src={feature.image} 
                        alt={feature.title}
                        className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20 px-4">
          <p className="text-muted-foreground mb-6">
            Join thousands of creators already growing with NEXAREACH
          </p>
          <button className="btn-hero inline-flex items-center gap-2">
            Start Your Free Trial
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;