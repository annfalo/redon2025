///ローディング
window.onload = function () {
  const loader = document.getElementById("loading");
  setTimeout(() => {
    loader.classList.add("loaded");
  }, 1000);
};

///ハンバーガーメニュー
function toggleMenu() {
  console.log("toggleMenu is called");
  const gnavMenu = document.getElementById("gnavMenu");
  const hamburgerButton = document.querySelector(".hamburger");

  if (gnavMenu.classList.contains("open")) {
    gnavMenu.classList.remove("open");
    hamburgerButton.classList.remove("open");
    hamburgerButton.querySelector("p").innerText = "メニュー";
  } else {
    gnavMenu.classList.add("open");
    hamburgerButton.classList.add("open");
    hamburgerButton.querySelector("p").innerText = "とじる";
  }
}

window.addEventListener("resize", () => {
  const gnavMenu = document.getElementById("gnavMenu");
  const hamburgerButton = document.querySelector(".hamburger");

  if (window.innerWidth >= 900) {
    gnavMenu.classList.remove("open");
    hamburgerButton.style.display = "none";
  } else {
    hamburgerButton.style.display = "flex";
    hamburgerButton.querySelector("p").innerText = "メニュー";
    hamburgerButton.classList.remove("open");
    gnavMenu.classList.remove("open");
  }
});


///ニュース　もっと見るボタン
document.addEventListener('DOMContentLoaded', function () {
  const button = document.querySelector('.news-btn');
  const items = document.querySelectorAll('.news-item:nth-child(n+4)');

  button.addEventListener('click', function () {

    if (items.length > 0) {
      items.forEach(item => {
        item.classList.toggle('is-hidden');
      });

      if (items[0].classList.contains('is-hidden')) {
        button.textContent = 'とじる';
      } else {
        button.textContent = 'もっと見る';
      }
    }
  });
});

///モーダルウィンドウ
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modal-image");
const captionText = document.getElementById("caption");
const closeBtn = document.querySelector(".close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const images = document.querySelectorAll(".flex-container img");
let currentImage = -1;

images.forEach((img, index) => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImage.src = img.src;
    captionText.textContent = img.alt;
    currentIndex = index;

    modalImage.style.aspectRatio = "auto";
    modalImage.style.width = "auto";
    modalImage.style.height = "auto";
    modalImage.style.maxWidth = "80%";
    modalImage.style.maxHeight = "80%";
  });
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = images.length - 1;
  }
  modalImage.src = images[currentIndex].src;
  captionText.textContent = images[currentIndex].alt;
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < images.length - 1) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  modalImage.src = images[currentIndex].src;
  captionText.textContent = images[currentIndex].alt;
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});


///うらない
function startFortune() {
  const button = document.getElementById("fortuneButton");
  button.disabled = true;

  document.getElementById("loading").style.display = "block";
  document.getElementById("loadingGif").style.display = "block";
  document.getElementById("result").style.display = "none";
  document.getElementById("fortuneImage").style.display = "none";

  setTimeout(() => {
    showFortune();
    button.innerText = "もう一度占う";
    button.disabled = false;
  }, 3000);
}

function showFortune() {
  const fortunes = [
    { message: "卵 - 何かが割れるかも", image: "Fortune/ha-to.png" },
    { message: "花瓶 - お花を生けよう", image: "Fortune/hana.png" },
    { message: "池 - 水場に行くと癒される", image: "Fortune/ike.png" },
    { message: "気球 - 今日はプカプカしよう", image: "Fortune/kikyuu.png" },
    { message: "蜘蛛 - 蜘蛛は嫌いです", image: "Fortune/kumo.png" },
    { message: "皿 - 好き嫌いせず食べましょう", image: "Fortune/sara.png" },
    {
      message: "サボテン男 - トゲトゲしたものが吉",
      image: "Fortune/sabotenotoko.png",
    },
    {
      message: "卵 - 割れて新しい自分になるでしょう",
      image: "Fortune/tamago.png",
    },
    { message: "キュクロプス - 曲がり角に注意", image: "Fortune/tori.png" },
    {
      message: "ルドンおじさん - こんにちは。",
      image: "Fortune/redonojisan.png",
    },
    {
      message: "キャリバン - 早く寝るといい夢が見れます",
      image: "Fortune/kyariban.png",
    },
  ];

  const randomIndex = Math.floor(Math.random() * fortunes.length);

  const selectedFortune = fortunes[randomIndex];

  const result = document.getElementById("result");
  const fortuneImage = document.getElementById("fortuneImage");

  result.textContent = selectedFortune.message;
  result.style.display = "block";

  fortuneImage.src = selectedFortune.image;
  fortuneImage.style.display = "block";

  document.getElementById("loading").style.display = "none";

  document.getElementById("loadingGif").style.display = "none";
}


///topへ戻るボタン
const backToTopButton = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopButton.style.display = "block";
  } else {
    backToTopButton.style.display = "none";
  }
});

backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
