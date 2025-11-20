const toggleBtn = document.getElementById("toggle-btn");
const bookContent = document.getElementById("book-content");

toggleBtn.addEventListener("click", () => {
    if (bookContent.style.display === "none") {
        bookContent.style.display = "block";
    } else {
        bookContent.style.display = "none";
    }
});