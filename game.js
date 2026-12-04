//added first array with list of possible 8-ball answers to yes/no questions
//answers are global variables that will exist after breaks and first function
//not sure yet if I need to nest const answers yet
const answers = [
    "Without a doubt.", 
    "All the signs point to yes",
    "Indubitably.",
    "It is written in the stars, therefore it is certain.", 
    "Not quite yet, try again.", 
    "I'd say most likely!",
    "Yes.", 
    "No.", 
    "Of course!",
    "I don't see why not :)",
    "Hazy, try again.", 
    "Don't count on it.",
    "My sources say no.", 
    "My sources say yes.",
    "Ask again later.",
    "Maybe."
];
//connecting the button on index html 
const shakeButton = document.getElementById("shake-button");
// declaring variable for questions asked to 8 ball
const questionsAsked = document.getElementById("questions");
//declaring variable for answers from 8 ball and history
const answeredQuestions = document.getElementById("answered");
//the stored answers should be shown on-click 
//add .addEventListener() for click function and connect to getAnswers()

let shakeCount = 0; //number of "shakes" or button clicks
let answerHistory= []; //stores history of answers

function getRandomIndex(arrayLength) { //function to iterate through answers array randomly
    return Math.floor(Math.random() * arrayLength); //multiplied because random only generates decimals between 0 + .999, so to make sure it goes through the whole array.
}
//next a function for stats such as number of shakes and answer history
function updateStats() {
//shake count should increase each "shake" or button click 
}




//creating a function to get answer. the function needs to be able to iterate through answers and choose one at random each time the button is pressed, or magic 8-ball shook.
function getAnswers() {
//declare variables such as random, need to research specific random() function
//function should return an answer[]
    return answers[];
}