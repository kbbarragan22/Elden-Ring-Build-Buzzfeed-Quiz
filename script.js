// Use an object to map result strings to display text
const RESULTS_MAP = {
    'Straight Chad': "Big stick go bonk",
    'So Fly, So Quick': "Roll, Roll, Roll",
    'You\'re a Wizard Harry': "But Hagrid, I\'m Just Harry. Well \'Just Harry\' You\'re a WIZARDDDDDDDDDDDDD",
    'I Am A God': "Cuz You Gotta Have Faith, oooo You Gotta Have Faith"
};

// score tracking
const scores = {
    'Straight Chad': 0,
    'So Fly, So Quick': 0,
    'You\'re a Wizard Harry': 0,
    'I Am A God': 0
};

// choices to results
const CHOICE_TO_RESULT = {
    strength: 'Straight Chad',
    greatsword: 'Straight Chad',
    knight: 'Straight Chad',

    dexterity: 'So Fly, So Quick',
    uchigatana: 'So Fly, So Quick',
    samurai: 'So Fly, So Quick',

    intelligence: 'You\'re a Wizard Harry',
    "sword of night and flame": 'You\'re a Wizard Harry',
    wizard: 'You\'re a Wizard Harry',

    faith: 'I Am A God',
    "sacred relic sword": 'I Am A God',
    "pure faith": 'I Am A God'
};

let answeredQuestions = new Set();
let quizLocked = false;

// event with only one listener
document.body.addEventListener("click", function(event) {

    if (quizLocked) return;

    const choice = event.target.closest(".choice");
    if (!choice) return;

    const section = choice.closest("section");
    const questionId = section.id;

    const choiceId = choice.dataset.choiceId;

    // remove previous selection
    const allChoices = section.querySelectorAll(".choice");
    allChoices.forEach(c => {
        c.classList.remove("selected");
        c.classList.add("dimmed");
    });

    // select clicked one
    choice.classList.add("selected");
    choice.classList.remove("dimmed");

    // reset previous score for a question answer is changed
    if (answeredQuestions.has(questionId)) {
        const previous = section.dataset.selected;
        const previousResult = CHOICE_TO_RESULT[previous];
        scores[previousResult]--;
    }

    // keep selected choice
    section.dataset.selected = choiceId;
    answeredQuestions.add(questionId);

    // update score
    const resultType = CHOICE_TO_RESULT[choiceId];
    scores[resultType]++;

    // If all 3 answered, finish quiz
    if (answeredQuestions.size === 3) {
        finishQuiz();
    }
});

function finishQuiz() {
    quizLocked = true;

    let winner = null;
    let highestScore = -1;

    for (let result in scores) {
        if (scores[result] > highestScore) {
            highestScore = scores[result];
            winner = result;
        }
    }

    const resultBox = document.getElementById("result-box");
    const resultTitle = document.getElementById("result-title");
    const resultText = document.getElementById("result-text");

    resultTitle.textContent = "Winner: " + winner;
    resultText.textContent = RESULTS_MAP[winner];

    resultBox.style.display = "block";
}