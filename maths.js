let score = 0;
let loss2 = 0;
let CurrentQuestion = 0;
let quizData = [];

async function loadqdata() {
  const response = await fetch('questions.json');
  const data = await response.json();
 quizdata = data.filter( q => q.question2 && q.options2 && q.answer2);
   loadQuestion2();
}

loadqdata();

function loadQuestion2() {
 let q = quizData[CurrentQuestion];
document.getElementById('question2').innerHTML = q.question2;

const optionshow = document.getElementById('option2');
optionshow.innerHTML = "";

q.options2.forEach(option => {
  const btn = document.createElement('button');
  btn.textContent = option;
  btn.style.margin = "8px";
  btn.onclick = () => checkAnswer(option,q.answer2);
  optionshow.appendChild(btn);
});
}

function checkAnswer(option,answer2) {
  if (option == answer2) {
    score++;
  }
  else { 
    loss2++;
  }
  nextQuestion();
}

function nextQuestion() {
  CurrentQuestion++;
  if (CurrentQuestion >= 10) {
    return;
  }
  else {
    loadQuestion2();
  }
}