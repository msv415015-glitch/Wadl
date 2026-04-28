function showPage(pageId) {
    const pages = document.querySelectorAll(".page");
    pages.forEach(function (page) {
        page.classList.add("hide");
    });
    document.getElementById(pageId).classList.remove("hide");
}
