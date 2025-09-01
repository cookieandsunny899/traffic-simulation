let red = document.querySelector('.red')
let yellow = document.querySelector('.yellow')
let green = document.querySelector('.green')
let buttonOne = document.querySelector('.button1')
let buttonTwo = document.querySelector('.button2')
let buttonThree = document.querySelector('.button3')

buttonOne.addEventListener('click', function(){
red.style.backgroundColor = 'red'    
    yellow.style.backgroundColor = 'rgb(114, 63, 0)'
     green.style.backgroundColor = 'rgb(1, 44, 1)'
})
buttonTwo.addEventListener('click', function(){
    yellow.style.backgroundColor = 'yellow'
    red.style.backgroundColor = ' rgb(77, 1, 1)'
     green.style.backgroundColor = 'rgb(1, 44, 1)'
})
buttonThree.addEventListener('click', function(){
    green.style.backgroundColor = 'lime'
    yellow.style.backgroundColor = 'rgb(114, 63, 0)'
    red.style.backgroundColor = ' rgb(77, 1, 1)'
})