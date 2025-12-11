document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  
  const questions = document.querySelectorAll(".questionTxt");

  questions.forEach((q) => {
    
    const isLeft = q.classList.contains("qWhite");
    
    
    const xStart = isLeft ? -100 : 100;

    gsap.fromTo(
      q,
      {
        opacity: 0,
        x: xStart, 
      },
      {
        opacity: 1,
        x: 0, 
        duration: 1,
        ease: "power3.out", 
        scrollTrigger: {
          trigger: q,
          start: "top 80%", 
          toggleActions: "play none none none", 
        },
      }
    );
  });
 const footerAnim = gsap.to(".footer", { 
        y: 0, 
        paused: true, 
        duration: 0.75, 
        ease: "power3.out" 
    });

    ScrollTrigger.create({
        trigger: ".empty2",
        start: "top bottom", // Triggers as soon as .empty enters the viewport
        end: "bottom bottom", 
        
        // When we enter the empty zone, show footer
        onEnter: () => footerAnim.play(),
        
        // Standard hiding if we scroll back up past the trigger point
        onLeaveBack: () => footerAnim.reverse(),

        // THE MAGIC SAUCE: 
        // This checks direction constantly while inside the empty zone.
        // If direction is -1 (UP), we reverse the animation immediately.
        onUpdate: (self) => {
            if (self.direction === -1 && self.isActive) {
                footerAnim.reverse();
            } else if (self.direction === 1 && self.isActive) {
                 footerAnim.play();
            }
        }
    });
      const showHeader = gsap.fromTo(".header", 
        { yPercent: 0 }, 
        { 
            yPercent: -200, // Move up 200% of its own height (fully out of view)
            duration: 0.2, 
            ease: "power2.inOut", // Smooth push/pull
            paused: true 
        } 
    );
     ScrollTrigger.create({
        start: "top top",
        end: 99999,
        onUpdate: (self) => {
            // If scrolling DOWN and we are past the 100px buffer
            if (self.direction === 1 && self.scroll() > 100) {
                showHeader.play(); 
            } 
            // If scrolling UP
            else if (self.direction === -1) {
                showHeader.reverse(); 
            }
        }
    });
});