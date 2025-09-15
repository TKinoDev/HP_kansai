const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = i === index ? "block" : "none";
  });
}

setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 3000);

showSlide(current);

const allArticles = [
  {
    title: "月が渡る橋",
    image: "../assets/togetukyo-sub1.jpg",
    description:
      "渡月橋は、京都市右京区嵐山にある桂川（大堰川）に架かる橋で、嵐山観光の中心的なシンボルです。承和年間...",
    link: "../articles/togetukyo.html",
    rating: "★★★★★",
    ratingValue: "5.0",
  },
  {
    title: "舞台から飛び込め",
    image: "../assets/kiyomizu-sub1.jpg",
    description:
      "清水寺は、京都市東山区にある歴史ある仏教寺院で、ユネスコの世界遺産「古都京都の文化財」の一部として...",
    link: "../articles/kiyomizu-temple.html",
    rating: "★★★★★",
    ratingValue: "5.0",
  },
  {
    title: "極楽浄土を現実に",
    image: "../assets/hououdo-sub1.jpg",
    description:
      "平等院鳳凰堂は、京都府宇治市にある藤原氏ゆかりの仏教寺院で、ユネスコの世界遺産「古都京都の文化財」の...",
    link: "../articles/hououdo.html",
    rating: "★★★★★",
    ratingValue: "5.0",
  },
  {
    title: "天下人の夢の城",
    image: "../assets/osaka-castle-sub1.jpg",
    description:
      "大阪城は、豊臣秀吉によって築城された壮大な城で、日本の歴史において重要な役割を果たしました。現在の天...",
    link: "../articles/osaka-castle.html",
    rating: "★★★★★",
    ratingValue: "5.0",
  },
  {
    title: "空に架かる橋",
    image: "../assets/amanohasidate-sub1.jpg",
    description:
      "天橋立は、京都府宮津市にある砂嘴（さし）で、松並木が約3.6kmにわたって続く、日本三景の一つに数えら...",
    link: "../articles/amanohasidate.html",
    rating: "★★★★★",
    ratingValue: "5.0",
  },
  {
    title: "古代の都の跡",
    image: "../assets/heijo-palace-sub1.jpg",
    description:
      "平城宮跡は、奈良時代に日本の都が置かれていた平城京の中心地です。広大な敷地には、当時の天皇の住まいや...",
    link: "../articles/heijo-palace.html",
    rating: "★★★★★",
    ratingValue: "5.0",
  },
];

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const articlesContainer = document.getElementById("article-list");
const theme = document.getElementById("latest-articles");

/**
 * @param {Array} articlesToDisplay
 */

function renderArticles(articlesToDisplay) {
  articlesContainer.innerHTML = "";
  articlesToDisplay.forEach((item) => {
    const articleElement = document.createElement("li");
    articleElement.classList.add("article-item");
    articleElement.innerHTML = `
      <a href="${item.link}">
        <img src="${item.image}" alt="${item.title}" class="article-image" />
        <h6>${item.title}</h6>
        <p>${item.description}</p>
        <p><span class="rating">${item.rating}</span> ${item.ratingValue}</p>
      </a>
    `;
    articlesContainer.appendChild(articleElement);
  });
}

function displayLatestArticles() {
  const latest = allArticles.slice(0, 6);
  renderArticles(latest);
}

searchButton.addEventListener("click", (event) => {
  event.preventDefault();
  const keyword = searchInput.value.trim().toLowerCase();

  if (keyword === "") {
    displayLatestArticles();
    return;
  }
  const filtered = allArticles.filter((item) => {
    const text = (item.title + item.description).toLowerCase();
    return text.includes(keyword);
  });
  // console.log("Filtered Articles:", filtered);

  renderArticles(filtered);

  theme.innerText = "検索結果";
});

displayLatestArticles();
