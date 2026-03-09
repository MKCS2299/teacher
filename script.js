const storyLines = [

"I have a small request.",

"Not a serious one… but a very important one.",

"I need a dance teacher.",

"But the role has strict requirements.",

"They must be patient with someone who definitely has a clingy problem.",

"They must laugh when the student spins the wrong way.",

"And they must motivating..... hehehe.",

"After reviewing all candidates…",

"Only one person qualifies.",

"You.",

"Because dancing always felt like freedom.",

"Just music, millu movement and fun.",

"And somehow you make that feeling even better.",

"So if I'm going to learn dancing…",

"There's only one person I want to dance with.",

"And there is one moment I keep imagining.",

"Slow music.",

"A close hug.",

"Swaying a little off beat.",

"And I can hide my eyes in someone's neck.",

"And for some reason…",

"That moment only makes sense if it's with you."

]

let index = 0

const story = document.getElementById("story")
const nextBtn = document.getElementById("nextBtn")
const ending = document.getElementById("ending")

document.getElementById("startBtn").onclick = () => {

document.getElementById("startBtn").style.display="none"

nextBtn.style.display="inline-block"

story.innerText = storyLines[index]

}

nextBtn.onclick = () => {

index++

if(index < storyLines.length){

story.innerText = storyLines[index]

}
else{

nextBtn.style.display="none"

ending.style.display="block"

}

}
