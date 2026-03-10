class MobileNavbar {
  constructor(mobileMenu, navList, navLinks) {
    this.mobileMenu = document.querySelector(mobileMenu);
    this.navList = document.querySelector(navList);
    this.navLinks = document.querySelectorAll(navLinks);
    this.activeClass = "active";
    this.handleClick = this.handleClick.bind(this); // Bind the method to the instance context
  }
  animateLinks() {
    this.navLinks.forEach((link) => {
      link.style.animation
        ? (link.style.animation = "")
        : (link.style.animation = `navLinkFade 0.5s ease forwards 0.3s`);
    });
  
}
  animateLinks() {
    this.navLinks.forEach((link) => {
      link.style.animation 
      ? (link.style.animation = "")
      : (link.style.animation = `navLinkFade 0.5s ease forwards 0.3s`);
      // Adding a delay to each link animation
    })
  }

  handleClick = () => {
    console.log(this);
    this.navList.classList.toggle(this.activeClass);
    this.mobileMenu.classList.toggle(this.activeClass);
    // Animate links
    this.animateLinks();
    };

    addClickEvent() {
      this.mobileMenu.addEventListener("click", this.handleClick);
    }
    init() {
      if (this.mobileMenu) {
        this.addClickEvent();
      }
      return this;
    }
}

const mobileNavbar = new MobileNavbar(
  ".mobile-menu",
  ".nav-list",
  ".nav-list li",
);
mobileNavbar.init();