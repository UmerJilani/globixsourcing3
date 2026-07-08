// import { MessageCircle } from "lucide-react";

// const WhatsAppButton = () => (
//   <a
//     href="https://wa.me/+8617658092784"
//     target="_blank"
//     rel="noopener noreferrer"
//     className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-accent text-accent-foreground shadow-xl hover:scale-110 transition-transform"
//     aria-label="Chat on WhatsApp"
//   >
//     <MessageCircle size={28} />
//   </a>
// );

// export default WhatsAppButton;



import { useEffect } from "react";

const TawkToWidget = () => {
  useEffect(() => {
    // Agar script pehle se load ho chuki hai to dobara load na karein
    if (document.getElementById("tawk-to-script")) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const s1 = document.createElement("script");
    const s0 = document.getElementsByTagName("script")[0];

    s1.id = "tawk-to-script";
    s1.async = true;
    s1.src = "https://embed.tawk.to/6a46996bb385181d51f08160/1jshsej54";
    s1.charset = "UTF-8";
    s1.setAttribute("crossorigin", "*");

    s0.parentNode.insertBefore(s1, s0);

    // Cleanup (optional) - agar component unmount ho to widget hata dein
    return () => {
      const existingScript = document.getElementById("tawk-to-script");
      if (existingScript) {
        existingScript.remove();
      }
      // Tawk ka widget iframe bhi remove karna ho to:
      const tawkWidget = document.querySelector('iframe[title="chat widget"]');
      if (tawkWidget) tawkWidget.remove();
    };
  }, []);

  // Tawk.to apna khud ka floating button render karta hai,
  // isliye is component ko kuch render karne ki zaroorat nahi
  return null;
};

export default TawkToWidget;
