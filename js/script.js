document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll pour tous les liens d'ancre internes,
  // contourne le conflit entre scroll-snap et scroll-behavior.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const elementsToObserveRight = document.querySelectorAll(".right1, .right2");

  const observerRight = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("hiddenRight");
          entry.target.classList.add("slideInFromRight");
          observerRight.unobserve(entry.target); 
        }
      });
    },
    {
      threshold: 0.1, 
    }
  );

  elementsToObserveRight.forEach((element) => observerRight.observe(element));

  const elementsToObserveLeft = document.querySelectorAll(".left1");

  const observerLeft = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("hiddenLeft");
          entry.target.classList.add("slideInFromLeft");
          observerLeft.unobserve(entry.target); 
        }
      });
    },
    {
      threshold: 0.1, 
    }
  );

  elementsToObserveLeft.forEach((element) => observerLeft.observe(element));

});