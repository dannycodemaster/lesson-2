
// Store the initial like count
let likes = 9300;

// Store whether the post has been liked
let isLiked = false;

// Get the like button and count
const likeBtn = document.getElementById("likeBtn");
const likeCount = document.getElementById("likeCount");

// Add click event to like button
likeBtn.addEventListener("click", function() {

    if (isLiked) {
        likes--;
        isLiked = false;
        likeBtn.classList.remove("liked");

    } else {
        likes++;
        isLiked = true;
        likeBtn.classList.add("liked");
    }

    // Update displayed like count
    likeCount.textContent = (likes / 2000).toFixed(1) + "K";

});


// Store bookmark status
let isSaved = false;

// Get bookmark button
const bookmarkBtn = document.getElementById("bookmarkBtn");

// Add click event to bookmark button
bookmarkBtn.addEventListener("click", function() {

    isSaved = !isSaved;

    if (isSaved) {
        bookmarkBtn.classList.add("saved");
        console.log("Post bookmarked!");

    } else {
        bookmarkBtn.classList.remove("saved");
        console.log("Bookmark removed!");
    }

});
