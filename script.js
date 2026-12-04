const questionBank = {
  Java: [
    ["Which keyword is used to create a subclass in Java?",["implements","extends","inherits","super"],1,"The extends keyword creates a class inheritance relationship.","Easy"],
    ["Which method is the usual entry point of a Java application?",["start()","run()","main()","init()"],2,"The JVM starts a standard Java application by calling main().","Easy"],
    ["Which type stores true or false?",["int","char","boolean","String"],2,"The boolean type stores either true or false.","Easy"],
    ["What is method overloading?",["Same method name with different parameter lists","A method in another package","Changing a variable value","Hiding all methods"],0,"Overloading uses the same method name with different parameter lists.","Medium"],
    ["Which collection does not allow duplicate elements?",["ArrayList","HashSet","LinkedList","Vector"],1,"A Set stores unique elements; HashSet is one implementation.","Medium"],
    ["What does the final keyword mean when applied to a variable?",["It becomes public","It cannot be reassigned after initialization","It is deleted","It becomes static"],1,"A final variable can be assigned once and cannot be reassigned.","Medium"],
    ["Which concept allows one interface to have multiple implementations?",["Encapsulation","Polymorphism","Compilation","Casting"],1,"Polymorphism lets code work with different concrete implementations through a common type.","Medium"],
    ["Which block is generally used to ensure cleanup code runs after try/catch?",["throw","throws","finally","final"],2,"The finally block normally runs whether or not an exception occurs.","Hard"],
    ["Which interface is the root of the Java collection hierarchy?",["Collection","Iterable","Map","Serializable"],1,"Iterable is the root interface that enables iteration; Collection extends it.","Hard"],
    ["What is the purpose of the JVM?",["Write source code","Execute Java bytecode","Design web pages","Store SQL tables"],1,"The Java Virtual Machine executes compiled Java bytecode.","Hard"]
  ],
  Python: [
    ["Which symbol starts a single-line comment in Python?",["//","#","<!--","**"],1,"Python single-line comments begin with #.","Easy"],
    ["Which function displays output?",["echo()","print()","write()","show()"],1,"print() displays values in the output stream.","Easy"],
    ["Which data type stores key-value pairs?",["list","tuple","dict","set"],2,"A dictionary stores key-value pairs.","Easy"],
    ["What is the result of len('code')?",["3","4","5","Error"],1,"The string 'code' contains four characters.","Medium"],
    ["Which keyword defines a function?",["func","define","def","function"],2,"Python uses def to define a function.","Easy"],
    ["Which collection is immutable?",["list","set","dictionary","tuple"],3,"A tuple cannot be changed after it is created.","Medium"],
    ["What does a list comprehension create?",["A list from an expression and iterable","A class","A file","A database"],0,"List comprehensions provide a concise way to create lists.","Medium"],
    ["Which statement handles an exception?",["catch","except","error","rescue"],1,"Python uses except in a try/except block.","Medium"],
    ["What does __init__ commonly define in a class?",["Object initialization","Program termination","Loop condition","Module import"],0,"__init__ initializes a newly created object.","Hard"],
    ["Which keyword creates a generator function result step by step?",["return","yield","break","pass"],1,"yield produces a value and suspends the generator's state.","Hard"]
  ],
  SQL: [
    ["Which SQL command retrieves data?",["GET","OPEN","SELECT","FETCH ALL"],2,"SELECT is used to retrieve rows from a table.","Easy"],
    ["Which clause filters rows?",["ORDER BY","WHERE","GROUP BY","JOIN"],1,"WHERE filters rows based on a condition.","Easy"],
    ["Which command adds a new row?",["INSERT","UPDATE","ALTER","DROP"],0,"INSERT adds new records to a table.","Easy"],
    ["Which function counts rows?",["SUM()","TOTAL()","COUNT()","NUMBER()"],2,"COUNT() returns the number of rows or non-NULL values, depending on its argument.","Medium"],
    ["Which clause sorts query results?",["SORT","ORDER BY","ARRANGE","GROUP BY"],1,"ORDER BY sorts the result set.","Easy"],
    ["What does a primary key ensure?",["Rows can be duplicated","Each row has a unique, non-NULL identifier","All values are text","A table is sorted"],1,"A primary key uniquely identifies each row and cannot be NULL.","Medium"],
    ["Which JOIN returns only matching rows from both tables?",["INNER JOIN","LEFT JOIN","FULL JOIN","CROSS JOIN"],0,"INNER JOIN returns rows that satisfy the join condition in both tables.","Medium"],
    ["Which clause filters grouped results?",["WHERE","HAVING","ORDER BY","LIMIT"],1,"HAVING filters groups after GROUP BY.","Hard"],
    ["What is database normalization mainly intended to reduce?",["Data redundancy and update anomalies","Query language use","All indexes","Table names"],0,"Normalization structures data to reduce unnecessary duplication and anomalies.","Hard"],
    ["Which ACID property means a transaction is all-or-nothing?",["Consistency","Isolation","Atomicity","Durability"],2,"Atomicity ensures a transaction fully succeeds or is rolled back.","Hard"]
  ],
  DSA: [
    ["Which data structure follows LIFO?",["Queue","Stack","Tree","Graph"],1,"A stack follows Last In, First Out.","Easy"],
    ["Which data structure follows FIFO?",["Stack","Queue","Heap","Tree"],1,"A queue follows First In, First Out.","Easy"],
    ["What is the index of the first element in a typical zero-indexed array?",["0","1","-1","2"],0,"Zero-indexed arrays begin at index 0.","Easy"],
    ["Which search algorithm requires sorted data?",["Linear search","Binary search","Depth-first search","Breadth-first search"],1,"Binary search repeatedly halves a sorted search range.","Medium"],
    ["What is the average time complexity of merge sort?",["O(n)","O(log n)","O(n log n)","O(n²)"],2,"Merge sort divides and merges in O(n log n) time.","Medium"],
    ["Which traversal explores a graph level by level?",["DFS","BFS","Inorder","Postorder"],1,"Breadth-first search visits vertices level by level.","Medium"],
    ["Which structure is commonly used to implement recursion calls?",["Queue","Call stack","Hash table","Heap"],1,"Function calls and their local state are managed using the call stack.","Medium"],
    ["What is the worst-case time complexity of quicksort?",["O(n log n)","O(n²)","O(log n)","O(n)"],1,"Poor pivot choices can produce highly unbalanced partitions and O(n²) time.","Hard"],
    ["In a min-heap, where is the smallest element stored?",["At the root","At the last leaf","Anywhere","In the leftmost leaf always"],0,"The min-heap property places the smallest element at the root.","Hard"],
    ["What is the main purpose of a hash table?",["Maintain sorted order","Map keys to values for fast average lookup","Traverse trees","Store only numbers"],1,"Hash tables use hashes to support fast average-case key lookup.","Hard"]
  ],
  AI: [
    ["What does AI stand for?",["Automated Internet","Artificial Intelligence","Advanced Input","Applied Interface"],1,"AI stands for Artificial Intelligence.","Easy"],
    ["Which is a common example of supervised learning?",["Learning from labelled examples","Grouping without labels","Random guessing","Manual sorting"],0,"Supervised learning trains on examples with known labels or targets.","Easy"],
    ["What is a dataset?",["A collection of data","A programming language","A computer part","A network cable"],0,"A dataset is an organized collection of data used for analysis or modelling.","Easy"],
    ["What is classification in machine learning?",["Predicting a category or class","Sorting files by name only","Compressing images","Deleting data"],0,"Classification predicts a discrete label or category.","Medium"],
    ["What is overfitting?",["Model performs well on training data but poorly on unseen data","Model has no parameters","Data is always missing","Training never starts"],0,"Overfitting occurs when a model learns training-specific patterns that do not generalize.","Medium"],
    ["Which metric is the fraction of correct predictions?",["Precision","Recall","Accuracy","F1 only"],2,"Accuracy is correct predictions divided by total predictions.","Medium"],
    ["What is NLP concerned with?",["Human language processing","Chip manufacturing","Network routing","Image printing"],0,"Natural Language Processing focuses on working with human language.","Medium"],
    ["Why is a train-test split used?",["To estimate performance on unseen data","To increase file size","To remove all labels","To avoid evaluating a model"],0,"A held-out test set helps estimate generalization to unseen examples.","Hard"],
    ["What does a neural network learn during training?",["Weights and biases","Only file names","The monitor resolution","Keyboard shortcuts"],0,"Training adjusts parameters such as weights and biases to reduce a loss function.","Hard"],
    ["What is the purpose of a loss function?",["Measure prediction error for optimization","Choose a laptop","Store images","Create user accounts"],0,"A loss function quantifies model error and guides training optimization.","Hard"]
  ]
};

const skillSelect = document.getElementById("skillSelect");
const quizArea = document.getElementById("quizArea");
const resultArea = document.getElementById("resultArea");
const submitBtn = document.getElementById("submitBtn");
const retakeBtn = document.getElementById("retakeBtn");
let submitted = false;

function renderQuiz() {
  submitted = false;
  resultArea.innerHTML = "";
  submitBtn.hidden = false;
  retakeBtn.hidden = true;
  const skill = skillSelect.value;
  const questions = questionBank[skill];
  document.getElementById("questionCount").textContent = `${questions.length} questions`;
  quizArea.innerHTML = questions.map((q, i) => `
    <article class="question" id="question-${i}">
      <h3><span class="q-number">Q${i + 1}.</span>${q[0]}</h3>
      <div class="options">
        ${q[1].map((option, j) => `
          <label class="option">
            <input type="radio" name="answer-${i}" value="${j}">
            <span>${String.fromCharCode(65 + j)}. ${option}</span>
          </label>`).join("")}
      </div>
    </article>`).join("");
}

function gradeQuiz() {
  if (submitted) return;
  submitted = true;
  const skill = skillSelect.value;
  const questions = questionBank[skill];
  let score = 0;
  let unanswered = 0;
  const review = questions.map((q, i) => {
    const chosen = document.querySelector(`input[name="answer-${i}"]:checked`);
    const answer = chosen ? Number(chosen.value) : -1;
    if (answer === -1) unanswered++;
    const isCorrect = answer === q[2];
    if (isCorrect) score++;
    const status = isCorrect ? '<span class="correct">Correct</span>' : '<span class="incorrect">Incorrect</span>';
    const yourAnswer = answer === -1 ? "Not answered" : q[1][answer];
    return `<div class="review-item"><strong>Q${i + 1}: ${status}</strong><br>
      Your answer: ${escapeHTML(yourAnswer)}<br>
      Correct answer: <strong>${escapeHTML(q[1][q[2]])}</strong><br>
      <span>${escapeHTML(q[3])}</span></div>`;
  }).join("");

  const percentage = Math.round((score / questions.length) * 100);
  let grade, level, advice;
  if (score >= 9) { grade = "A"; level = "Advanced"; advice = "Excellent work. Try harder problems and build a small project using this skill."; }
  else if (score >= 7) { grade = "B"; level = "Intermediate"; advice = "Good progress. Review the questions you missed and practise practical examples."; }
  else if (score >= 5) { grade = "C"; level = "Beginner"; advice = "You have a starting foundation. Revise the basics and take the quiz again."; }
  else { grade = "D"; level = "Needs Practice"; advice = "Start with the fundamentals, study one topic at a time and retry when ready."; }

  resultArea.innerHTML = `<section class="result-card">
    <p class="eyebrow">YOUR RESULT • ${escapeHTML(skill)}</p>
    <div class="result-score">${score}/${questions.length} · ${percentage}%</div>
    <h3>Grade ${grade} — ${level}</h3>
    <p>${advice}</p>
    <p>${unanswered ? `${unanswered} question(s) were left unanswered.` : "You answered every question."}</p>
    <h3>Answer review and explanations</h3>${review}
  </section>`;
  submitBtn.hidden = true;
  retakeBtn.hidden = false;
  resultArea.scrollIntoView({behavior:"smooth", block:"start"});
  try {
    const history = JSON.parse(localStorage.getItem("skillBridgeResults") || "[]");
    history.push({skill, score, total: questions.length, percentage, grade, date: new Date().toISOString()});
    localStorage.setItem("skillBridgeResults", JSON.stringify(history.slice(-50)));
  } catch (error) {
    console.warn("Progress could not be saved in this browser.", error);
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

skillSelect.addEventListener("change", renderQuiz);
submitBtn.addEventListener("click", gradeQuiz);
retakeBtn.addEventListener("click", renderQuiz);
renderQuiz();
