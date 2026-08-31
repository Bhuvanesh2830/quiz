const questions =[
{
    question: "who is the ceo of google ?",
    answers:[
        { text: "sundhar pichai", correct: true},
        { text: "Elon musk", correct: false},
        { text: "aambani", correct: false},
        { text: "Bhuvanesh", correct: false},

    ]
},

{
     question: " which is fastest land animal ? " ,
    answers:[
        { text: "Falco", correct: false},
        { text: "ostrich", correct: false},
        { text: "Cheetah", correct: true},
        { text: "humming bird", correct: false},

    ]

},

{
     question: "Find the odd one out",
    answers:[
        { text: "Tomato", correct: false},
        { text: "Apple", correct: true},
        { text: "Carrot", correct: false},
        { text: "Beetroot", correct: false},

    ]
},

{
         question: "Say the Answer of this sum 45*45 ",
    answers:[
        { text: "1000", correct: false},
        { text: "2024", correct: false},
        { text: "2010", correct: false},
        { text: "2025", correct: true},

    ]

},


{
             question: "Which animal is the largest animal in the world",
    answers:[
        { text: "Elephant", correct: false},
        { text: "Tiger", correct: false},
        { text: "Shark", correct: false},
        { text: "Blue whale", correct: true},

    ]

}

];
const questionElement = document.getElementById("question");
const answerbutton =document.getElementById("answerbtn");
const nextbutton = document.getElementById("nxtbtn");

let currentquestionindex = 0;
let score =0;

function startquiz(){
    currentquestionindex=0;
    score=0;
    nextbutton.innerHTML="next";
    showquestion();

}

function showquestion(){
    resetstate();
    let currentquestion = questions[currentquestionindex];
    let questionno = currentquestionindex + 1;
    questionElement.innerHTML = questionno +". "+ currentquestion.
    question;
    

    currentquestion.answers.forEach( answer => {
     const button =document.createElement("button");
     button.innerHTML = answer.text;
     button.classList.add("btn"); 
     answerbutton.appendChild(button);
     if(answer.correct){
        button.dataset.correct = answer.correct;
     }
     button.addEventListener("click",selectanswer);
    });
}

function resetstate(){
    nextbutton.style.display = "none" ;
    while(answerbutton.firstChild){
        answerbutton.removeChild(answerbutton.firstChild);
    }
}


function selectanswer(e){
    const selectedbtn = e.target;
    const iscorrect = selectedbtn.dataset.correct === "true";
    if(iscorrect){
        selectedbtn.classList.add("correct");
        score++;
    }
    else{
        selectedbtn.classList.add("incorrect");
    }
    Array.from(answerbutton.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.display = true;
    });
    nextbutton.style.display = "block"
}

function showscore(){
    resetstate();
    questionElement.innerHTML = `you scored ${score} out of ${questions.length}`;
    nextbutton.innerHTML = "restart again";
    nextbutton.style.display="block";
}

function handlenextbutto(){
    currentquestionindex++;
    if(currentquestionindex < questions.length){
        showquestion();

    }else{
        showscore();
    }
}

nextbutton.addEventListener("click",()=>{
    if(currentquestionindex < questions.length){
        handlenextbutto();
     
    }

    else{
        startquiz();
    }
});

startquiz();

