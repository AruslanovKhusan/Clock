const sec = document.querySelector('.s'),
    min = document.querySelector('.m'),
    hour = document.querySelector('.h'),
    hoursNumber = document.querySelector('.hours'),
    minutesNumber = document.querySelector('.minutes'),
    input = document.querySelector('#check'),
    audio = document.querySelector('audio')

function clock() {
    let time = new Date(),
    second = time.getSeconds() * 6,
    minutes = time.getMinutes() * 6,
    hours = time.getHours() * 30
    sec.style = `transform: rotate(${second}deg)`
    min.style = `transform: rotate(${minutes}deg)`
    hour.style = `transform: rotate(${hours + (minutes / 12)}deg)`

    hoursNumber.innerHTML = time.getHours() < 10 ? '0' + time.getHours() : time.getHours()
    minutesNumber.innerHTML = time.getMinutes() < 10 ? '0' + time.getMinutes() : time.getMinutes()

    sec.animate (
    [
        {transform: `rotate(${second}deg)`},
        {transform: `rotate(${second + 6}deg)`}
    ],
    {
        fill: 'forwards',
        duration: 1000,
        easing: 'linear'
    }
    );

    if (input.checked) {
        audio.play()
    }else{
        audio.pause()
    }

    setTimeout(() => {
        clock()
    }, 1000);
}
clock();

const tabs = document.querySelectorAll('.tabsItem'),
      content = document.querySelectorAll('.tabsContentItem')
for (let i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function (e) {
        e.preventDefault()
        /* e - это оргумент который дает нам всю информацию о элементе */
        /* e.preventDefault() - это метод который останавливает действия HTML */
        
        /* При помощи цикла for мы удаляем у всех класс active */
        for (let x = 0; x < tabs.length; x++) {
            tabs[x].classList.remove('active')
            content[x].classList.remove('active')
        }
        /* HTML элемент.classList - работа с классами HTML элемента */
        /* HTML элемент.classList.remove() - Метод который удаляет класс у элемента */
        /* HTML элемент.classList.add() - Метод который добавляет класс у элемента */
        tabs[i].classList.add('active')
        content[i].classList.add('active')
    })
}

const btn = document.querySelector('.stopwatch__btn'),
    secondsWatch = document.querySelector('.stopwatch__seconds'),
    minutesWatch = document.querySelector('.stopwatch__minutes'),
    hoursWatch = document.querySelector('.stopwatch__hours');
    
btn.addEventListener("click", function () {
    if (btn.innerHTML == "start") {
        this.innerHTML = "stop"
        let i = 0
        setTimeout(() => stopWatch(this,i), 1000);
    }else if (this.innerHTML == "stop") {
        this.innerHTML = "clear"
    }else{
        secondsWatch.innerHTML = 0
        minutesWatch.innerHTML = 0
        hoursWatch.innerHTML = 0
        this.innerHTML = "start"
    }
})
/* Наша функция принимает на себя кнопку и итератор */
function stopWatch(btn, i) {
    if (btn.innerHTML == "stop") {
        if (i == 59) {
            i = 0
            secondsWatch.innerHTML = i
            if (minutesWatch == 59) {
                minutesWatch.innerHTML = 0
                hoursWatch.innerHTML++
            }else{
                minutesWatch.innerHTML++
            }
        }else{
            i++
            secondsWatch.innerHTML = i
        }
        {
            setTimeout(() => stopWatch(btn, i), 1000);
        }
    }
}