// ======================
// عناصر الصفحة
// ======================

const cover = document.getElementById("cover");
const bookPage = document.getElementById("bookPage");
const openBook = document.getElementById("openBook");
const book = document.getElementById("book");
const darkMode = document.getElementById("darkMode");

// ======================
// فتح الكتاب
// ======================

openBook.onclick = function () {
    cover.style.display = "none";
    bookPage.classList.remove("hidden");
};

// ======================
// الصور
// ضع أسماء صورك هنا
// ======================

const drawings = [
    "images/drawing1.jpg",
    "images/drawing2.jpg",
    "images/drawing3.jpg",
    "images/drawing4.jpg"
];

// ======================
// إنشاء الصفحات
// ======================

drawings.forEach(function (image) {
    createPage(image);
});

function createPage(image) {

    const page = document.createElement("div");

    page.className = "page";

    page.innerHTML = `
        <img src="${image}" alt="Drawing">
    `;

    book.appendChild(page);
}

// ======================
// الوضع الليلي
// ======================

darkMode.onclick = function () {
    document.body.classList.toggle("dark");
};

// ======================
// الصفحات
// ======================

let current = 0;

const pages = document.getElementsByClassName("page");

function showPages() {

    if (pages.length === 0) {
        console.log("No pages found.");
        return;
    }

    for (let i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
    }

    pages[current].style.display = "flex";

    if (pages[current + 1]) {
        pages[current + 1].style.display = "flex";
    }

}

showPages();

// ======================
// الصفحة التالية
// ======================

document.getElementById("next").onclick = function () {

    if (current < pages.length - 2) {
        current++;
        showPages();
    }

};

// ======================
// الصفحة السابقة
// ======================

document.getElementById("prev").onclick = function () {

    if (current > 0) {
        current--;
        showPages();
    }

};