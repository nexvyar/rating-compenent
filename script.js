// DOM Declarations
const submitbtn = document.querySelector('.submit-btn');
const ratebtns = document.querySelectorAll('.rate-btn');
const rateBox = document.querySelector('.rating-box');
const thanksBox = document.querySelector('.thank-you-box');
const star = document.querySelector('.star-rating');

// Data declarations
let selectedRating;

ratebtns.forEach(button => {
    button.addEventListener('click', (event) => {
        event.stopPropagation();
        selectedRating = Number(button.dataset.value);
    });
});

submitbtn.addEventListener('click', (event) => {
    event.stopPropagation();
    
    if (selectedRating === undefined) return;
    
    rateBox.style.display = 'none';
    thanksBox.style.display = 'flex';
    star.textContent = selectedRating
});

document.body.addEventListener('click', () => {
    if (thanksBox.style.display !== 'none') {
        selectedRating = undefined;
        rateBox.style.display = 'flex';
        thanksBox.style.display = 'none';
    }
});