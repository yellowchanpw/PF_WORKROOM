const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const faqItems = document.querySelectorAll(".faq-item");
const toTopButton = document.querySelector(".to-top");
const form = document.querySelector("#classForm");
const formResult = document.querySelector("#formResult");
const phoneButtons = document.querySelectorAll(".js-phone");
const kakaoButtons = document.querySelectorAll(".js-kakao");

function closeMobileMenu() {
  siteNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateActiveNav() {
  const currentY = window.scrollY + 120;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.site-nav a[href="#${id}"]`);

    if (!link) return;

    if (currentY >= sectionTop && currentY < sectionTop + sectionHeight) {
      navLinks.forEach((navLink) => navLink.classList.remove("active"));
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", () => {
  updateActiveNav();

  if (window.scrollY > 500) {
    toTopButton.classList.add("show");
  } else {
    toTopButton.classList.remove("show");
  }
});

window.addEventListener("load", updateActiveNav);

toTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");

  button.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    faqItems.forEach((faqItem) => {
      faqItem.classList.remove("open");
      faqItem.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

function showSampleNotice(message) {
  alert(message);
}

phoneButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSampleNotice("전화 상담 버튼 자리입니다. 실제 제작 시 tel 링크 또는 대표번호를 연결합니다.");
  });
});

kakaoButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showSampleNotice("카카오 상담 버튼 자리입니다. 실제 제작 시 카카오 채널 URL을 연결합니다.");
  });
});

function isValidPhone(value) {
  const normalized = value.replace(/\s/g, "");
  return /^01[0-9]-?\d{3,4}-?\d{4}$/.test(normalized) || normalized === "010-0000-0000";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const classType = String(formData.get("classType") || "").trim();
  const date = String(formData.get("date") || "").trim();
  const people = Number(formData.get("people"));
  const agree = formData.get("agree");

  if (!name || !phone || !classType || !date || !people) {
    formResult.textContent = "필수 항목을 모두 입력해주세요.";
    return;
  }

  if (!isValidPhone(phone)) {
    formResult.textContent = "연락처 형식을 확인해주세요. 예: 010-0000-0000";
    return;
  }

  if (people < 1 || people > 12) {
    formResult.textContent = "신청 인원은 1명 이상 12명 이하로 입력해주세요.";
    return;
  }

  if (!agree) {
    formResult.textContent = "개인정보 수집 및 상담 목적 이용 동의가 필요합니다.";
    return;
  }

  formResult.textContent = "샘플 신청이 접수된 것처럼 표시되었습니다. 실제 제작 시 관리자 메일 또는 DB로 연결할 수 있습니다.";
  form.reset();
});
