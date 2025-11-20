import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Marius",
    text: "PostSycer is an banger product! I've tried building my own, but I ended up deciding to use PostSycer because it has everything I need.",
    rating: 5,
    avatar: "/avatar/marius.png",
  },
  {
    name: "Sarah Johnson",
    text: "Amazing tool for managing social media! The AI video creation feature saves me hours every week.",
    rating: 5,
    avatar: "/avatar/marius.png",
  },
  {
    name: "Alex Chen",
    text: "The scheduling feature is incredibly intuitive. I can plan my entire month's content in just a few hours.",
    rating: 5,
    avatar: "/avatar/marius.png",
  },
  {
    name: "Emily Rodriguez",
    text: "Best investment for my content creation business. The analytics are super detailed and helpful.",
    rating: 5,
    avatar: "/avatar/marius.png",
  },
  {
    name: "David Kim",
    text: "I've tried many tools, but PostSyncer stands out with its simplicity and powerful features.",
    rating: 5,
    avatar: "/avatar/marius.png",
  },
];

const TestimonialCarousel = () => {
  // Duplicate testimonials for seamless infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="relative overflow-hidden py-8 bg-white/50 rounded-2xl backdrop-blur-sm">
      <div className="flex animate-scroll-left hover:pause">
        {duplicatedTestimonials.map((testimonial, index) => (
          <div
            key={index}
            className="shrink-0 w-80 mx-4 p-6 bg-white/70 rounded-xl shadow-lg"
          >
            <div className="flex items-center mb-2">
              {[...Array(testimonial.rating)].map((_, i) => (
                <FaStar key={i} className="w-4 h-4 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-foreground mb-4 leading-relaxed">
              {testimonial.text}
            </p>
            <div className="flex items-center">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-10 h-10 rounded-full mr-3"
              />
              <span className="font-semibold text-foreground">
                {testimonial.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialCarousel;