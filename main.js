const services = [
    { id: 1, name: "Hair Styling", price: 50, icon: "fa-cut", description: "Professional haircut, styling, and blow-dry", image: "hair.jpg" },
    { id: 2, name: "Makeup Artistry", price: 80, icon: "fa-brush", description: "Flawless makeup for any occasion", image: "makeup.jpg" },
    { id: 3, name: "Bridal Package", price: 120, icon: "fa-rings-wedding", description: "Complete bridal makeup + hair", image: "bridal.jpg" },
    { id: 4, name: "Manicure/Pedicure", price: 40, icon: "fa-hand-peace", description: "Perfect nails with premium products", image: "nails.jpg" },
    { id: 5, name: "Facial Treatment", price: 70, icon: "fa-face-smile", description: "Deep cleansing and rejuvenation", image: "facial.jpg" },
    { id: 6, name: "Spa Massage", price: 90, icon: "fa-spa", description: "Full body relaxation massage", image: "massage.jpg" }
];

const blogPosts = [
    { title: "10 Skincare Tips for Glowing Skin", desc: "Discover secrets to radiant, healthy skin.", icon: "fa-skincare", image: "blog1.jpg" },
    { title: "2026 Makeup Trends You Need to Try", desc: "From glass skin to bold lips.", icon: "fa-palette", image: "blog2.jpg" },
    { title: "How to Prepare for Your Bridal Makeup", desc: "A complete guide for your special day.", icon: "fa-hand-sparkles", image: "blog3.jpg" }
];

const testimonials = [
    { name: "Sarah M.", text: "Absolutely amazing experience! The staff is so professional and the results were beyond my expectations.", rating: 5, image: "testimonial1.jpg" },
    { name: "Helen T.", text: "Best salon in Addis! Their bridal package made my wedding day perfect.", rating: 5, image: "testimonial2.jpg" },
    { name: "Meron D.", text: "The spa massage was so relaxing. I come here every month and always leave feeling renewed.", rating: 5, image: "testimonial3.jpg" }
];

let wishlist = JSON.parse(localStorage.getItem("ivory_wishlist")) || [];
let members = JSON.parse(localStorage.getItem("ivory_members")) || [];
let bookings = JSON.parse(localStorage.getItem("ivory_bookings")) || [];
let messages = JSON.parse(localStorage.getItem("ivory_messages")) || [];

const sections = {
    home: document.getElementById("homeSection"),
    services: document.getElementById("servicesSection"),
    register: document.getElementById("registerSection"),
    calculator: document.getElementById("calculatorSection"),
    booking: document.getElementById("bookingSection"),
    wishlist: document.getElementById("wishlistSection"),
    contact: document.getElementById("contactSection")
};

const servicesGrid = document.getElementById("servicesGrid");
const wishlistGrid = document.getElementById("wishlistGrid");
const wishlistCountSpan = document.getElementById("wishlistCount");
const popularGrid = document.getElementById("popularGrid");
const testimonialsSlider = document.getElementById("testimonialsSlider");
const blogGrid = document.getElementById("blogGrid");

if (typeof AOS !== 'undefined') { AOS.init({ duration: 800, once: true, offset: 100 }); }

function showSection(sectionName) {
    Object.values(sections).forEach(section => { if (section) section.style.display = "none"; });
    if (sections[sectionName]) sections[sectionName].style.display = "block";
    document.querySelectorAll("nav a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("data-nav") === sectionName) link.classList.add("active");
    });
    if (sectionName === "services") renderServices();
    if (sectionName === "wishlist") renderWishlist();
    if (sectionName === "register") displayMembers();
    if (sectionName === "booking") displayBookings();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-nav]").forEach(link => {
    link.addEventListener("click", (e) => {
        const section = link.getAttribute("data-nav");
        if (section && sections[section]) showSection(section);
    });
});

function startCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const updateCounter = () => {
            current += increment;
            if (current < target) { counter.innerText = Math.ceil(current); requestAnimationFrame(updateCounter); }
            else { counter.innerText = target; }
        };
        updateCounter();
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) { startCounters(); observer.unobserve(entry.target); } });
}, { threshold: 0.5 });
const statsContainer = document.querySelector('.stats-container');
if (statsContainer) observer.observe(statsContainer);

function renderPopularServices() {
    if (!popularGrid) return;
    popularGrid.innerHTML = "";
    services.slice(0, 3).forEach(service => {
        const card = document.createElement("div");
        card.className = "service-card";
        card.innerHTML = `<img src="assets/${service.image}" alt="${service.name}" onerror="this.src='https://placehold.co/400x300/f5e6d6/d4a574?text=${service.name}'"><i class="fas ${service.icon}"></i><h3>${service.name}</h3><p class="price">$${service.price}</p><button class="popular-book" data-nav="booking">Book Now →</button>`;
        card.querySelector(".popular-book").addEventListener("click", () => showSection("booking"));
        popularGrid.appendChild(card);
    });
}

function renderServices() {
    if (!servicesGrid) return;
    servicesGrid.innerHTML = "";
    services.forEach(service => {
        const isInWishlist = wishlist.some(s => s.id === service.id);
        const card = document.createElement("div");
        card.className = "service-card";
        card.innerHTML = `<img src="assets/${service.image}" alt="${service.name}" onerror="this.src='https://placehold.co/400x300/f5e6d6/d4a574?text=${service.name}'"><i class="fas ${service.icon}"></i><h3>${service.name}</h3><p class="price">$${service.price}</p><p style="font-size:0.8rem;">${service.description}</p><button class="wishlist-btn" data-id="${service.id}"><i class="fas ${isInWishlist ? 'fa-heart' : 'fa-heart-broken'}"></i> ${isInWishlist ? ' In Wishlist' : ' Add to Wishlist'}</button><button class="book-now-btn" style="background:var(--primary-dark);">Book Now</button>`;
        card.querySelector(".wishlist-btn").addEventListener("click", () => toggleWishlist(service));
        card.querySelector(".book-now-btn").addEventListener("click", () => showSection("booking"));
        servicesGrid.appendChild(card);
    });
}

function renderTestimonials() {
    if (!testimonialsSlider) return;
    testimonialsSlider.innerHTML = "";
    testimonials.forEach(t => {
        const card = document.createElement("div");
        card.className = "testimonial-card";
        card.innerHTML = `<img src="assets/${t.image}" alt="${t.name}" onerror="this.src='https://placehold.co/150x150/f5e6d6/d4a574?text=${t.name.charAt(0)}'"><i class="fas fa-quote-left"></i><p>"${t.text}"</p><div class="client"><strong>${t.name}</strong><div class="stars">${"★".repeat(t.rating)}</div></div>`;
        testimonialsSlider.appendChild(card);
    });
}

function renderBlog() {
    if (!blogGrid) return;
    blogGrid.innerHTML = "";
    blogPosts.forEach(post => {
        const card = document.createElement("div");
        card.className = "blog-card";
        card.innerHTML = `<img src="assets/${post.image}" alt="${post.title}" onerror="this.src='https://placehold.co/600x400/f5e6d6/d4a574?text=Blog'"><div class="blog-icon"><i class="fas ${post.icon}"></i></div><h3>${post.title}</h3><p>${post.desc}</p><a href="#" class="read-more">Read More →</a>`;
        blogGrid.appendChild(card);
    });
}

function toggleWishlist(service) {
    const exists = wishlist.some(s => s.id === service.id);
    if (exists) { wishlist = wishlist.filter(s => s.id !== service.id); showToast(`Removed ${service.name} from wishlist`, "error"); }
    else { wishlist.push(service); showToast(`Added ${service.name} to wishlist ❤️`, "success"); }
    localStorage.setItem("ivory_wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
    renderServices();
}

function renderWishlist() {
    if (!wishlistGrid) return;
    if (wishlist.length === 0) { wishlistGrid.innerHTML = `<div style="text-align:center; padding:3rem;"><i class="fas fa-heart-broken" style="font-size:3rem; color:var(--primary);"></i><p>No favorites yet. Browse services and add some!</p><button class="cta-btn primary" data-nav="services">Explore Services</button></div>`; wishlistGrid.querySelector("[data-nav='services']")?.addEventListener("click", () => showSection("services")); return; }
    wishlistGrid.innerHTML = "";
    wishlist.forEach(service => {
        const card = document.createElement("div");
        card.className = "service-card";
        card.innerHTML = `<img src="assets/${service.image}" alt="${service.name}" onerror="this.src='https://placehold.co/400x300/f5e6d6/d4a574?text=${service.name}'"><h3>${service.name}</h3><p class="price">$${service.price}</p><button class="remove-wishlist"><i class="fas fa-trash"></i> Remove</button><button class="book-from-wishlist" style="background:var(--primary-dark);">Book Now</button>`;
        card.querySelector(".remove-wishlist").addEventListener("click", () => { wishlist = wishlist.filter(s => s.id !== service.id); localStorage.setItem("ivory_wishlist", JSON.stringify(wishlist)); renderWishlist(); updateWishlistCount(); renderServices(); showToast(`Removed ${service.name} from wishlist`, "error"); });
        card.querySelector(".book-from-wishlist").addEventListener("click", () => showSection("booking"));
        wishlistGrid.appendChild(card);
    });
}

function updateWishlistCount() { if (wishlistCountSpan) wishlistCountSpan.textContent = wishlist.length; }

function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.style.cssText = `position:fixed; bottom:20px; right:20px; background:${type === "success" ? "#4caf50" : "#f44336"}; color:white; padding:12px 24px; border-radius:50px; display:flex; align-items:center; gap:10px; z-index:10000; animation:slideInRight 0.3s ease; box-shadow:0 4px 12px rgba(0,0,0,0.15);`;
    toast.innerHTML = `<i class="fas ${type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}"></i> <span>${message}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

document.getElementById("registerForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName")?.value.trim();
    const email = document.getElementById("regEmail")?.value.trim();
    const phone = document.getElementById("regPhone")?.value.trim();
    if (name && email && phone) {
        members.unshift({ id: Date.now(), name, email, phone, date: new Date().toLocaleDateString() });
        localStorage.setItem("ivory_members", JSON.stringify(members));
        document.getElementById("regFeedback").innerHTML = "✅ Registration successful! Welcome to Ivory Beauty.";
        document.getElementById("regFeedback").className = "feedback success";
        document.getElementById("registerForm").reset(); displayMembers(); showToast("Registration successful!", "success");
    } else { document.getElementById("regFeedback").innerHTML = "❌ Please fill all fields"; document.getElementById("regFeedback").className = "feedback error"; }
});

function displayMembers() {
    const membersList = document.getElementById("membersList");
    if (!membersList) return;
    if (members.length === 0) { membersList.innerHTML = "<p>No members yet. Be the first to register!</p>"; return; }
    membersList.innerHTML = "<h3>✨ Recent Members</h3>";
    members.slice(0, 5).forEach(m => { membersList.innerHTML += `<div><span><i class="fas fa-user"></i> ${m.name}</span><span>Joined ${m.date}</span></div>`; });
}

document.getElementById("calculateBtn")?.addEventListener("click", () => {
    const servicePrice = parseInt(document.getElementById("calcService")?.value || 0);
    const addonPrice = parseInt(document.getElementById("calcAddon")?.value || 0);
    const total = servicePrice + addonPrice;
    document.getElementById("calcResult").innerHTML = `<i class="fas fa-receipt"></i> Total: $${total}<span style="display:block; font-size:0.9rem;">Service: $${servicePrice} + Add-on: $${addonPrice}</span>`;
});

document.getElementById("bookBtn")?.addEventListener("click", () => {
    const name = document.getElementById("bookName")?.value.trim();
    const date = document.getElementById("bookDate")?.value;
    const time = document.getElementById("bookTime")?.value;
    const service = document.getElementById("bookService")?.value;
    if (name && date && time && service) {
        bookings.unshift({ id: Date.now(), name, date, time, service, bookedOn: new Date().toLocaleString() });
        localStorage.setItem("ivory_bookings", JSON.stringify(bookings));
        document.getElementById("bookFeedback").innerHTML = `✅ Booked ${service} on ${date} at ${time} for ${name}!`;
        document.getElementById("bookFeedback").className = "feedback success";
        document.getElementById("bookName").value = ""; document.getElementById("bookDate").value = ""; document.getElementById("bookNotes").value = "";
        showToast(`Appointment booked for ${service}!`, "success"); displayBookings();
    } else { document.getElementById("bookFeedback").innerHTML = "❌ Please fill all fields"; document.getElementById("bookFeedback").className = "feedback error"; }
});

function displayBookings() {
    const bookingsList = document.getElementById("bookingsList");
    if (!bookingsList) return;
    if (bookings.length === 0) { bookingsList.innerHTML = "<p>No bookings yet. Book your first appointment!</p>"; return; }
    bookingsList.innerHTML = "<h3>📋 Upcoming Appointments</h3>";
    bookings.slice(0, 5).forEach(b => { bookingsList.innerHTML += `<div><span><i class="fas fa-user"></i> ${b.name}</span><span>${b.date} at ${b.time}</span><span>${b.service}</span></div>`; });
}

document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName")?.value.trim();
    const email = document.getElementById("contactEmail")?.value.trim();
    const msg = document.getElementById("contactMsg")?.value.trim();
    if (name && email && msg) {
        messages.unshift({ id: Date.now(), name, email, message: msg, date: new Date().toLocaleString() });
        localStorage.setItem("ivory_messages", JSON.stringify(messages));
        document.getElementById("contactFeedback").innerHTML = "✅ Message sent! We'll reply within 24 hours.";
        document.getElementById("contactFeedback").className = "feedback success";
        document.getElementById("contactForm").reset(); showToast("Message sent successfully!", "success");
    } else { document.getElementById("contactFeedback").innerHTML = "❌ Please fill all fields"; document.getElementById("contactFeedback").className = "feedback error"; }
});

document.getElementById("newsletterBtn")?.addEventListener("click", () => {
    const email = document.getElementById("newsletterEmail")?.value.trim();
    if (email && email.includes("@")) { showToast("Subscribed! Check your email for 20% off code.", "success"); document.getElementById("newsletterEmail").value = ""; document.getElementById("newsletterFeedback").innerHTML = "✅ Subscribed successfully!"; document.getElementById("newsletterFeedback").className = "feedback success"; setTimeout(() => { if(document.getElementById("newsletterFeedback")) document.getElementById("newsletterFeedback").innerHTML = ""; }, 3000); }
    else { showToast("Please enter a valid email address", "error"); document.getElementById("newsletterFeedback").innerHTML = "❌ Please enter a valid email"; document.getElementById("newsletterFeedback").className = "feedback error"; setTimeout(() => { if(document.getElementById("newsletterFeedback")) document.getElementById("newsletterFeedback").innerHTML = ""; }, 3000); }
});

const darkModeToggle = document.getElementById("darkmode-toggle");
if (darkModeToggle) {
    darkModeToggle.addEventListener("change", () => { document.body.classList.toggle("dark"); localStorage.setItem("ivory_darkMode", document.body.classList.contains("dark")); });
    if (localStorage.getItem("ivory_darkMode") === "true") { document.body.classList.add("dark"); darkModeToggle.checked = true; }
}

const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");
if (hamburger && navbar) {
    hamburger.addEventListener("click", () => { navbar.classList.toggle("show"); });
    navbar.querySelectorAll("a").forEach(link => { link.addEventListener("click", () => navbar.classList.remove("show")); });
}

function init() {
    renderPopularServices();
    renderServices();
    renderTestimonials();
    renderBlog();
    updateWishlistCount();
    displayMembers();
    displayBookings();
    showSection("home");
    if (typeof AOS !== 'undefined') setTimeout(() => AOS.refresh(), 100);
}
init();