const posts = [
  { title: "Latest Tech Trends", category: "tech", date: "2025-08-01", image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f", description: "Exploring the latest innovations in technology." },
  { title: "Travel to Paris", category: "travel", date: "2025-07-20", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34", description: "My adventures in the city of love." },
  { title: "Delicious Pasta Recipe", category: "food", date: "2025-07-15", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e", description: "How to make authentic Italian pasta at home." },
  { title: "AI and the Future", category: "tech", date: "2025-06-30", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaGFRL8-OU2n5Ioc4Qx-RVTvN_wu-V_G_fDHwg49RL75vnVimob1I504HG_t8_6CGlEv8&usqp=CAU", description: "Will AI take over the world? Let's discuss." },
  { title: "Beach Getaway", category: "travel", date: "2025-06-10", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", description: "A relaxing vacation by the sea." },
  { title: "Healthy Smoothie Ideas", category: "food", date: "2025-05-22", image: "https://assets.herbalifenutrition.com/content/dam/regional/nam/en_us/sites/myherbalife/web_graphic/billboards/2022/06-Jun/7-smoothie-boosters-ideas-to-make-your-shake-even-healthier.jpg/_jcr_content/renditions/original", description: "Refreshing smoothie recipes for summer." },
  { title: "Best Coding Practices", category: "tech", date: "2025-05-10", image: "https://miro.medium.com/v2/resize:fit:785/1*y44ZgXtrSJOCLNJGIbHGFA.jpeg", description: "Tips for writing clean and efficient code." },
  { title: "Exploring Japan", category: "travel", date: "2025-04-18", image: "https://images.unsplash.com/photo-1549693578-d683be217e58", description: "From Tokyo to Kyoto, my journey in Japan." }
];

const postsPerPage = 4;
let currentPage = 1;
let filteredPosts = [...posts];

const blogContainer = document.getElementById("blogPosts");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

function renderPosts() {
  blogContainer.innerHTML = "";
  const start = (currentPage - 1) * postsPerPage;
  const end = start + postsPerPage;
  const visiblePosts = filteredPosts.slice(start, end);

  visiblePosts.forEach((post, index) => {
    const card = document.createElement("div");
    card.classList.add("blog-card");
    card.style.animationDelay = `${index * 0.1}s`; // stagger animation
    card.innerHTML = `
      <img src="${post.image}" alt="${post.title}">
      <div class="blog-card-content">
        <h3>${post.title}</h3>
        <p>${post.description}</p>
        <div class="blog-date">${post.date}</div>
      </div>
    `;
    blogContainer.appendChild(card);
  });

  pageInfo.textContent = `Page ${currentPage} of ${Math.ceil(filteredPosts.length / postsPerPage)}`;

  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === Math.ceil(filteredPosts.length / postsPerPage);
}

function filterPosts() {
  const keyword = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  filteredPosts = posts.filter(post => {
    const matchesKeyword = post.title.toLowerCase().includes(keyword);
    const matchesCategory = category === "all" || post.category === category;
    return matchesKeyword && matchesCategory;
  });
  currentPage = 1;
  renderPosts();
}

searchInput.addEventListener("input", filterPosts);
categoryFilter.addEventListener("change", filterPosts);

prevBtn.addEventListener("click", () => {
  currentPage--;
  renderPosts();
});

nextBtn.addEventListener("click", () => {
  currentPage++;
  renderPosts();
});

renderPosts();

  