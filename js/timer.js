let Myseconds = 0
let timer = null
const secondsDisplay =document.getElementById('seconds')
const startBtn =document.getElementById('startBtn')
const stopBtn =document.getElementById('stopBtn')
const resetBtn =document.getElementById('resetBtn')
function updateTimer(){
Myseconds++
secondsDisplay.textContent = Myseconds
}
startBtn.addEventListener('click', () =>{
if (timer === null){
timer = setInterval(updateTimer, 1000)
}}  )
stopBtn.addEventListener('click', () =>{
clearInterval(timer)
timer = null
})
resetBtn.addEventListener('click', () =>{
Myseconds = 0
secondsDisplay.textContent = Myseconds
clearInterval(timer)
timer = null
})