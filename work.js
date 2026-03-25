let CurrentQuestion = 0;
let score = 0;
let quizData = [];
let loss = 0;

fetch('questions.json')
  .then(response => response.json())
  .then(data => {
    quizData = data;
    loadQuestion();
  });

function loadQuestion() {
  document.getElementById("result").textContent = "";
  let q = quizData[CurrentQuestion];
  document.getElementById("question").textContent = q.queston;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.getElementById("button");
    btn.textContent = "";
    btn.style.margin = "8px";
    btn.onclick = () => {
      checkAnswer(option, q.answer);
      setTimeout(() => {
        nextQuestion();
      }, 800);
    }
     optionsDiv.appendChild("btn");
  });
 
}

function checkAnswer(option, answer) {
  const result = document.getElementById("result");
if (option == answer) {
  result.textContent = "correct !";
  result.style.color = "green";
  result.style.fontSize = "xl";
  score++;
}
else{
result.textContent = "wrong !";
result.style.color = "red";
result.style.fontSize = "xl";
  loss++;
}
  document.getElementById("score").innerHTML = "score";
  document.getElementById("loss").innerHTML = "loss";
  document.getElementById("profit").innerHTML = "score";

  if (score == 10) {
    audioplay();
  }
}

function nextQuestion() {
  CurrentQuestion++;
  if (CurrentQuestion < quizData.length) {
    loadQuestion();
  }
  else {
    document.getElementById("question").textContent = "quiz complete";
        document.getElementById("result").textContent = "";
            document.getElementById("option").innerHTML = "";
  }
}
const audio = document.getElementById("myAudio")
function audioplay() {
  myAudio.play;
}