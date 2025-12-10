 //console.log("hello world!");
// let MyVariable="Number";
// console.log(MyVariable);
// MyVariable=41;
// console.log(MyVariable);
// const MyConst=5
// console.log(MyConst)
// MyVariable=2+2;
// console.log(MyVariable)
// MyVariable=MyVariable+MyConst
// console.log(MyVariable)
// console.log(document)
// const FoundTab = document.querySelector("div")
// const FoundClass = document.querySelector(".product_title")
// console.log(FoundTab,FoundClass)
 const PriceTag = document.querySelector(".product_price")
// PriceTag.innerHTML = "9999$"
 const TitleTag = document.querySelector(".product_title")
 const ButtonTag = document.querySelector(".product_button")
// TitleTag.style.color = "red"
// TitleTag.style.fontSize = "70px"
// TitleTag.style.backgroundColor = "black"
 let flagSell
function getSell() //PriceTag.innerHTML = "1000$";
{
if (flagSell == false){
//TitleTag.style.color = "red" 
//itleTag.style.fontSize = "70px"
//TitleTag.style.backgroundColor = "black"
PriceTag.innerHTML = "1000$"
flagSell = true
}
else{PriceTag.innerHTML = "900$"
flagSell = false
//TitleTag.style.color = "black"
//TitleTag.style.fontSize = "2cm"
//TitleTag.style.backgroundColor = "white"

}
ButtonTag.classList.toggle("change-button")
}
console.log(flagSell == true)
console.log(4>5)
console.log(3 != 2)
console.log(4 == 4)
function changeTitle()
{
//if(flagSell == false){
//TitleTag.classList.add("change-title")
//flagSell = true
//}
//else{
//TitleTag.classList.remove("change-title")
//flagSell = false
//}
TitleTag.classList.toggle("change-title")
}
let message = "welcome to the metal pipes"
let place = document.getElementById("animated-title")
let letternumber = 0
function showLetter(){
place.textContent += message[letternumber]
letternumber++ 
if(letternumber<message.length){
setTimeout(showLetter,100)
}
}
showLetter()
function moveparralax(){
const scrolled = window.scrollY
const parralax = document.querySelector('.parralax')
parralax.style.backgroundPositiony = -(scrolled * 0.3)+ 'px'
}
window.addEventListener('scroll',moveparralax)
document.getElementById('themeToggle').addEventListener('click',()=>{
document.body.classList.toggle('dark-theme');	
if (document.body.classList.contains('dark-theme')){
localStorage.setItem('theme','dark');
}
else{localStorage.setItem('theme','light');}

});
if (localStorage.getItem('theme')==='dark'){document.body.classList.add('dark-theme')}
const burgerBtn = document.getElementById('burgerBtn')
const navMenu = document.querySelector('.nav-menu ul')
burgerBtn.addEventListener('click',()=>{burgerBtn.classList.toggle('open')
navMenu.classList.toggle('show')})
let video = document.querySelector('.video_video')
function videoPlay(){
video.play()
}
function videoPause(){
video.pause()
}
function videoMute (){
video.muted = true

}
function videoUnmute(){
video.muted = false
}
const playlist = ["video/video1.mp4","video/video2.mp4"]
const playname = ["Metal Pipe Falling Sound Variations in 60 seconds","How to Solder Copper Pipe The CORRECT Way"]
const playauthor = ["Abstract Memes","GOT2LEARN"]
let number = 0
const videoName = document.querySelector('.video_name')
const videoauthor = document.querySelector('.video_author')
function videoNext(){
if (number < playlist.length - 1){
number++
}
else {number = 0}
video.src = playlist[number]
videoName.innerHTML = playname[number]
videoauthor.innerHTML = playauthor[number]
}
function videoPrev(){
if (number !=0){
number--
}
else {number = playlist.length - 1}
video.src = playlist[number]	
videoName.innerHTML = playname[number]
videoauthor.innerHTML = playauthor[number]
}