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

const nestedHints = [ 
    ["Keep it short and sweet", "Ask a yes/no question"],
    ["Shake again if unsure"]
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

const questionInput = document.getElementById("question"); //missing pieces, forgot to reference input, shake button and answer display
const shakeButton = document.getElementById("shake-button"); //references "shake" button
const answerDisplay = document.getElementByID("answer"); //references answer display

function getRandomIndex(arrayLength) { //function to iterate through answers array randomly
    return Math.floor(Math.random() * arrayLength); //multiplied by array length because random only generates decimals between 0 + .999, so to make sure it goes through the whole array.Math.random drops any decimal and returns a whole answer
}
//missing function for Date.set.time requirements

function getDateTimestamp(offsetMS = 0) {
//timestamps will change from initial "shake" after subsequent "shakes"
//initating a "base" date inside scope of function because it will only exist here
//if initiating a "base" date, logic says to initiate another variable to hold other date data
//function should return new timestamp after each question asked
const baseDate = new Date();
const adjustedDate = new Date(baseDate.getTime());
adjustedDate.setTime(adjustedDate.getTime() + offsetMS);
return adjustedDate.toLocaleTimeString();
}

//next a function for stats such as number of shakes and answer history
//the function takes three inputs: users question (or question asked), the randomly chosen answer and timestamp.
function updateStats(questionText, chosenAnswer, timestamp) {
//shake count should increase each "shake" or button click 
shakeCount ++; 

//javascript needs to be able to check that there is a question that was asked
const questionLength = questionText.length; //counts how many characters there are in the question in user input field

const firstChar = questionText[0]; //checking that there is a character at index 0 in user input field
//need to fulfil nesting requirement with nested arrays

const hint = nestedHints[0][1]; //this will display the first inner array and the second properties in that nested array
//in order to concatenate an answer history and continually add the newest history to the top of the history list
answerHistory.push(`${questionText} -> ${chosenAnswer} (${timestamp})`); //adds new entry to the end of answerHistory array
answerHistory.unshift(`Shake #${shakeCount}: ${chosenAnswer}`); //adds new entry to the beginning of answerHistory array 

if (answerHistory.length > 0) { //checks if the array is empty, places string at index 0 
    answerHistory[0] = `Latest (#$shakeCount}): ${chosenAnswer}`;
}
if (answerHistory.length > 8) { //if the answerHistory array has more than 8 items, remove the last item from the end
    answerHistory.pop();
}
if (answerHistory.length > 5) { //next, if the array still has more than 5 items, remove an item from the front
    answerHistory.shift();
}
return `${chosenAnswer} | Length: ${questionLength} | Starts with: "${firstChar}" | Hint: ${hint}`;
} // return joins all stats together

function handleShake() {
    const userQuestion = questionInput.value.trim();

    if (userQuestion.length === 0) {
        answerDisplay.textContent = "Please enter a yes/no question before shaking.";
        return; 
    }
    const randomIndex = 
    const answer =
    const timestamp = 

    answerDisplay.textContent = updateStats
}


