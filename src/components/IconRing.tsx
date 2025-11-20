const socialIcons = [
  {
    name: "Instagram",
    src: "/icons/instagram.png",
    delay: "0s",
  },
  {
    name: "Pinterest",
    src: "/icons/pinterest.png",
    delay: "4s",
  },
  {
    name: "Facebook",
    src: "/icons/facebook.png",
    delay: "8s",
  },
  {
    name: "TikTok",
    src: "/icons/tiktok.png",
    delay: "12s",
  },
  {
    name: "X",
    src: "/icons/twitter.png",
    delay: "16s",
  },
];

const IconRing = () => {
  return (
    // 1. Reduced height and added max-w-full to prevent overflow
    <div className="relative w-full h-[400px] max-w-full flex items-center justify-center overflow-hidden">
      {/* ORBITING ICONS */}
      <div className="absolute inset-0 flex items-center justify-center">
        {socialIcons.map(({ src, name, delay }, index) => (
          <div
            key={index}
            // The 'animate-orbit' class needs to be adjusted in your CSS
            // to have a smaller orbit radius to match the reduced ring sizes.
            className="absolute animate-orbit"
            style={{
              animationDelay: delay,
            }}
          >
            {/* 2. Reduced icon wrapper and image size */}
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#00000010] shadow-lg flex items-center justify-center">
              <img src={src} alt={name} className="w-6 h-6" />
            </div>
          </div>
        ))}
      </div>

      {/* 3. Reduced Inner Ring Sizes */}
      <div className="absolute flex items-center justify-center">
        <div className="w-[180px] h-[180px] rounded-full border border-[#A060FF20]"></div>
      </div>
      <div className="absolute flex items-center justify-center">
        <div className="w-[180px] h-[180px] rounded-full bg-[#6E43FC0F] "></div>
      </div>

      {/* Centered Image - ensure its size is also reasonable */}
      <div className="absolute z-10">
        <div className="flex items-center justify-center">
          <img src="/icons/hashtag.png" alt="" className="w-20" />{" "}
          {/* Adjusted to w-20 */}
        </div>
      </div>

      {/* 3. Reduced Outer Ring Size */}
      <div className="absolute">
        <div className="w-[280px] h-[280px] rounded-full border border-[#6E43FC0F]"></div>
      </div>
    </div>
  );
};

export default IconRing;
