
document.addEventListener("DOMContentLoaded", function () {

  const path = window.location.pathname;
  const isKorean = path.includes("/ko/");

  const pages = {
    "index.html": "홈",
    "research.html": "연구",
    "publications.html": "보고서 및 기고",
    "projects.html": "프로젝트",
    "cv.html": "이력서",
    "contact.html": "연락처"
  };

  const currentPage =
    path.split("/").pop() || "index.html";

  const basePath = isKorean
    ? path.substring(0, path.lastIndexOf("/ko/") + 1)
    : path.substring(0, path.lastIndexOf("/") + 1);

  document.querySelectorAll(".navbar a").forEach(link => {

    const text = link.textContent.trim();

    if (text === "EN") {
      link.href = basePath + currentPage;
      link.classList.toggle("active", !isKorean);
      return;
    }

    if (text === "KO") {
      link.href = basePath + "ko/" + currentPage;
      link.classList.toggle("active", isKorean);
      return;
    }

    if (isKorean) {

      const url = new URL(link.href, window.location.href);
      const filename = url.pathname.split("/").pop()
        || "index.html";

      if (pages[filename]) {

        link.href = basePath + "ko/" + filename;

        const menuText = link.querySelector(".menu-text");

        if (menuText) {
          menuText.textContent = pages[filename];
        }

      }
    }

  });

});
