// Eerste link
  // Stap 1: roep de link aan
let frontendLink = document.querySelector('a[href="#frontend"]')

  // Stap 2: luisteren naar een click en dan een functie geven als er wordt geklikt
frontendLink.addEventListener('click', scaleHandler)

  // Stap 3: laat een class togglen
function scaleHandler() {
  frontendLink.classList.toggle('is-groter')
}


// Tweede link
  // Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

  // Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
designLink.addEventListener('click', jumpHandler)

  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
function jumpHandler() {
  designLink.classList.toggle('jump')
}

  // Stap 4: De class wordt weer weggehaald zodra de animatie afgelopen is
designLink.addEventListener('animationend', jumpHandler)


// Derde link
  // Stap 1: roep de link aan
let andLink = document.querySelector('a[href="#and"]')

  // Stap 2: luisteren naar een click en dan een functie geven als er wordt geklikt
andLink.addEventListener('click', translateHandler)

  // Stap 3: laat een class togglen
function translateHandler() {
  andLink.classList.toggle('is-verplaatst')
}


// Vierde link
  // Stap 1: roep de link aan
let developmentLink = document.querySelector('a[href="#development"]')

  // Stap 2: luisteren naar een double click en dan een functie geven als er wordt double geklikt
developmentLink.addEventListener('dblclick', shakeHandler)

  // Stap 3: laat een class toggelen
function shakeHandler() {
  developmentLink.classList.toggle('is-shaking')
}

  // Stap 4: Animation end toevoegen
developmentLink.addEventListener('animationend', shakeHandler)




// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Stap 1: querySelector
// let scaleLink = document.querySelector...

// Stap 2: addEventListener
// scaleLink.addEventListener...

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...