
// 1. Welcome Message
const welcomeSection = document.querySelector("#home p");

welcomeSection.textContent = "Watch your favourite movies anytime, anywhere!";


// 2. Movie Search Functionality
const searchInput = document.querySelector('input[type="search"]');
const searchButton = document.querySelector("#explore button");
const movieCards = document.querySelectorAll(".movie-cards");

function searchMovies() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let foundMovies = 0;

    movieCards.forEach(function(card) {

        const movieName = card.querySelector("h3").textContent.toLowerCase();
        const movieDetails = card.querySelector("p").textContent.toLowerCase();

        if (movieName.includes(searchValue) || movieDetails.includes(searchValue)) {

            card.style.display = "block";
            foundMovies++;

        } else {

            card.style.display = "none";

        }

    });

    if (foundMovies === 0) {
        alert("No movies found!");
    }

    if (searchValue === "") {
        movieCards.forEach(function(card) {
            card.style.display = "block";
        });
    }
}

searchButton.addEventListener("click", function(event) {
    event.preventDefault();
    searchMovies();
});

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        searchMovies();
    }
});


// 3. Movie Card Click Functionality
movieCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const movieName = card.querySelector("h3").textContent;
        const movieDetails = card.querySelector("p").textContent;
        const movieRating = card.querySelector("span").textContent;

        alert(
            "Movie: " + movieName +
            "\nDetails: " + movieDetails +
            "\n" + movieRating
        );

    });

});


// 4. Login Validation
const loginForm = document.querySelector("#Login form");

loginForm.addEventListener("submit", function(event) {

    const username = document.querySelector("#username").value.trim();
    const password = document.querySelector("#password").value;

    if (username.length < 3) {

        event.preventDefault();
        alert("Username must contain at least 3 characters!");

    } else if (password.length < 6) {

        event.preventDefault();
        alert("Password must contain at least 6 characters!");

    } else {

        alert("Login form submitted!");

    }

});


// 5. Reset Login Form
const resetButton = document.querySelector('button[type="reset"]');

resetButton.addEventListener("click", function() {

    alert("Login form has been reset!");

});
