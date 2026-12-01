let reviewCount = localStorage.getItem("reviewCount");
if (reviewCount === null) {
    reviewCount = 0;
}
reviewCount = Number(reviewCount) + 1;
localStorage.setItem("reviewCount", reviewCount);
document.getElementById("review-count").textContent = "Reviews submitted: " + reviewCount;

// footer 
const currentyear = new Date().getFullYear();
const year = document.getElementById("currentyear");
year.textContent = currentyear

const lastdate = document.getElementById("lastModified")
const lastmodified = document.lastModified
lastdate.textContent = lastmodified