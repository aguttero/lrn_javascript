const addMovieModal = document.getElementById("add-modal");
// const addMovieModal = document.querySelector('#add-modal'); // this is less performant than getElementById for ID type of searches in the DOM
// const addMovieModal = document.body.children[1];
const startAddMovieButton = document.querySelector("header button");
// const startAddMovieButton = document.querySelector('header').lastElementChild;
const backdrop = document.getElementById("backdrop");
// const backdrop = document.body.firstElementChild;
const cancelAddMovieButton = addMovieModal.querySelector(".btn--passive"); // adds selectors: id:add-modal class:btn--pasive +
const confirmAddMovieButton = cancelAddMovieButton.nextElementSibling;

const userInputs = addMovieModal.querySelectorAll("input");
// const userInputs = addMovieModal.getElementsByTagName('input');

const entryTextSection = document.getElementById("entry-text");

const deleteMovieModal = document.getElementById("delete-modal");

const movies = [];

const toggleBackdrop = () => {
  backdrop.classList.toggle("visible");
};

const updateUI = () => {
  if (movies.length === 0) {
    entryTextSection.style.display = "block";
  } else {
    entryTextSection.style.display = "none";
  }
};

// cancel button - movie deletion modal
const closeMovieDeletionModal = () => {
  toggleBackdrop();
  deleteMovieModal.classList.remove("visible");
};

const deleteMovieHandler = (movieId) => {
  // the order of the displayed movie in the list matchos with the index number
  // of the movies [] array. They are created in the same order
  // once we find the match, we exit the for loop and movieIndex has the id we need to delete
  let movieIndex = 0;
  for (const movie of movies) {
    if (movie.id === movieId) {
      break;
    }
    movieIndex++;
  }
  movies.splice(movieIndex, 1); // removes the element at the index number, elements get renumbered from 0
  const listRoot = document.getElementById("movie-list"); // this is 'ul' in HTML
  listRoot.children[movieIndex].remove();
  // listRoot.removeChild(listRoot.children[movieIndex]); // this in case of remove() browser incompatibility
  closeMovieDeletionModal();
  updateUI(); // to load again the home screeen if all movies get deleted. Other wise it shows a blank screen
};

// there is an issue here with using the same modal for different movies and the 'accumulation of eventhandlers'
// need to further understand this and its solution
// adding removeEventListener to clean
const startDeleteMovieHandler = (movieId) => {
  // ask for confirmation to delete the movie with modal
  // call the delete
  // const deleteMovieModal = document.getElementById("delete-modal"); > Moved to global as needed in fn closeMovieDeletionModal
  deleteMovieModal.classList.add("visible"); // add performs better than toggle as this modal will never be in unvisible whe the button is clicked
  toggleBackdrop(); // now need to improve backdropClickHandler fn > add closeMovieModal fn. Because it calls the addmoviemodal when click event outside the comfirmation modal
  // deleteMovieHandler(movieId); > commented because will delete when 'yes' button is clicked
  const cancelDeletionButton = deleteMovieModal.querySelector(".btn--passive");
  // const confirmDeletionButton = deleteMovieModal.querySelector(".btn--danger"); // changed to let to support replaceWith
  let confirmDeletionButton = deleteMovieModal.querySelector(".btn--danger"); // changed to let to support replaceWith

  // to swap elements and call JS garbage collectio to clear existing event listeners for confirm button
  confirmDeletionButton.replaceWith(confirmDeletionButton.cloneNode(true));
  // need to re assign the reference otherwise targets the old one that was replaced and not the new one
  confirmDeletionButton = deleteMovieModal.querySelector(".btn--danger");

  // bind in confirmDeletionButton Event Listener creates a unique fn object that complicates the removal
  // confirmDeletionButton.removeEventListener('click', deleteMovieHandler.bind(null, movieId)) // will not work
  // a wrkaround is to delete the DOM element that will kikk the associated listeners and re-create the element for this instance

  // closeMovieDeletionModal is a global fn so this works fine:
  // we clear an event listner before we create a new one
  cancelDeletionButton.removeEventListener("click", closeMovieDeletionModal);
  cancelDeletionButton.addEventListener("click", closeMovieDeletionModal);
  confirmDeletionButton.addEventListener(
    "click",
    deleteMovieHandler.bind(null, movieId),
  );
};

const renderNewMovieElement = (id, title, imageUrl, rating) => {
  const newMovieElement = document.createElement("li"); // 'li' to add to an exisitng 'ul' node
  newMovieElement.className = "movie-element"; // style class already defined in CSS file
  newMovieElement.innerHTML = `
    <div class="movie-element__image">
      <img src="${imageUrl}" alt="${title}">
    </div>
    <div class="movie-element__info">
      <h2>${title}</h2>
      <p>${rating}/5 stars</p>
    </div>
  `;
  // to delete the movie from the list > add listener
  // see bind method used here to preload 'id' to the event
  // once the element is deleted in the DOM, JS also kills the event listener, auto clean up to avoid mem/perf issues
  newMovieElement.addEventListener("click", startDeleteMovieHandler.bind(null, id));
  const listRoot = document.getElementById("movie-list"); // this is 'ul' in HTML
  listRoot.append(newMovieElement);
};

const closeMovieModal = () => {
  addMovieModal.classList.remove("visible");
};

// const toggleMovieModal = () => {
const showMovieModal = () => {
  // function() {}
  // addMovieModal.classList.toggle("visible");
  addMovieModal.classList.add("visible");
  toggleBackdrop();
};

const clearMovieInput = () => {
  for (const usrInput of userInputs) {
    usrInput.value = "";
  }
};

const cancelAddMovieHandler = () => {
  // toggleMovieModal();
  closeMovieModal();
  toggleBackdrop();
  clearMovieInput();
};

const addMovieHandler = () => {
  const titleValue = userInputs[0].value;
  const imageUrlValue = userInputs[1].value;
  const ratingValue = userInputs[2].value;

  if (
    titleValue.trim() === "" ||
    imageUrlValue.trim() === "" ||
    ratingValue.trim() === "" ||
    +ratingValue < 1 ||
    +ratingValue > 5
  ) {
    alert("Please enter valid values (rating between 1 and 5).");
    return;
  }
  // creates an id from random fn for demo (not unique )
  const newMovie = {
    id: Math.random().toString(),
    title: titleValue,
    image: imageUrlValue,
    rating: ratingValue,
  };

  movies.push(newMovie);
  console.log(movies);
  // toggleMovieModal();
  closeMovieModal();
  toggleBackdrop();
  clearMovieInput();
  renderNewMovieElement(newMovie.id, newMovie.title, newMovie.image, newMovie.rating);
  updateUI();
};

const backdropClickHandler = () => {
  // toggleMovieModal();
  closeMovieModal();
  closeMovieDeletionModal();
  clearMovieInput();
};

// startAddMovieButton.addEventListener("click", toggleMovieModal);
startAddMovieButton.addEventListener("click", showMovieModal);
backdrop.addEventListener("click", backdropClickHandler);
cancelAddMovieButton.addEventListener("click", cancelAddMovieHandler);
confirmAddMovieButton.addEventListener("click", addMovieHandler);
