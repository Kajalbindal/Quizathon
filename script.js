const quizData = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: 1,
    fact: "Mars appears red because of iron oxide (rust) on its surface."
  },
  {

    question: "What is the capital city of France?",
    options: ["Paris", "Berlin", "Madrid", "Rome"],
    answer: 0,
    fact: "Paris is known as the 'City of Light'."
  },
  {
    question: "What gas do plants absorb?",
    options: ["Oxygen", "Hydrogen", "Nitrogen", "Carbon Dioxide"],
    answer: 3,
    fact: "Plants absorb CO2 during photosynthesis."
  },
  {
    question: "Who discovered gravity?",
    options: ["Einstein", "Galileo", "Newton", "Tesla"],
    answer: 2,
    fact: "Newton formulated the theory of gravity in the 1600s."
  },
  {
    question: "What is the hardest natural substance?",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    answer: 2,
    fact: "Diamond is the hardest natural material."
  }
 ];
 let current = 0;
 let score = 0;
 let timer;
 let timeLeft = 30;
 function startQuiz() {
  document.getElementById('home').style.display = 'none';
  document.getElementById('quiz').style.display = 'block';
  loadQuestion();
 }
 function loadQuestion() {
  resetTimer();
  startTimer();
  const q = quizData[current];
  document.getElementById("question").innerText = `${current + 1}. ${q.question}`;
  const optionsContainer = document.getElementById("options");
  const factContainer = document.getElementById("fact");
  const nextBtn = document.getElementById("nextBtn");
  optionsContainer.innerHTML = '';
  factContainer.style.display = 'none';
  nextBtn.style.display = 'none';
  q.options.forEach((opt, idx) => {
    const div = document.createElement('div');
    div.classList.add('option');

    div.innerText = opt;
    div.onclick = () => {
      clearInterval(timer);
      if (idx === q.answer) {
        div.classList.add('correct');
        score++;
      }
      document.querySelectorAll('.option').forEach(opt => opt.style.pointerEvents =
 'none');
      factContainer.innerText = `Fact: ${q.fact}`;
      factContainer.style.display = 'block';
      nextBtn.style.display = 'inline-block';
    };
    optionsContainer.appendChild(div);
  });
 }
 function loadNextQuestion() {
  current++;
  if (current < quizData.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
 }
 function endQuiz() {
  document.getElementById('quiz').style.display = 'none';
  document.getElementById('resultScreen').style.display = 'block';
  document.getElementById('scoreText').innerText = `You answered ${score} out of
 ${quizData.length} questions correctly.`;
 }
 function startTimer() {
  timeLeft = 30;
  document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = `Time Left: ${timeLeft}s`;
    if (timeLeft === 0) {
      clearInterval(timer);
      loadNextQuestion();
    }
  }, 1000);
 }
 function resetTimer() {
  clearInterval(timer);
  document.getElementById("timer").innerText = "Time Left: 30s";
 }