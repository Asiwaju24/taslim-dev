const menuToggle=document.querySelector(".menu-toggle");
const navLinks=document.querySelector(".nav-links");
if(menuToggle&&navLinks){
  menuToggle.addEventListener("click",()=>{
    const open=navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded",String(open));
    menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
    document.body.classList.toggle("menu-open",open);
  });
  navLinks.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded","false");
    menuToggle.setAttribute("aria-label","Open navigation");
    document.body.classList.remove("menu-open");
  }));
}
const year=document.getElementById("year");
if(year)year.textContent=new Date().getFullYear();
const revealItems=document.querySelectorAll(".section-heading,.about-copy,.fact,.toolkit-group,.project,.timeline-item,.contact-inner");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target);}
    });
  },{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  revealItems.forEach(item=>{item.classList.add("reveal");observer.observe(item);});
}else{revealItems.forEach(item=>item.classList.add("is-visible"));}
const sections=[...document.querySelectorAll("main section[id]")];
const links=[...document.querySelectorAll(".nav-links a[href^='#']")];
if("IntersectionObserver" in window){
  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        links.forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));
      }
    });
  },{rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section=>sectionObserver.observe(section));
}
