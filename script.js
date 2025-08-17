var timeForm = document.querySelector('#timerForm');

timeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    timeForm.style.animation = 'anim1 linear 0.3s';
    timeForm.style.opacity = '0';

    let minutes = Number.parseInt(timeForm.elements['minutes'].value);
    let totalSeconds = minutes * 60;
    let timer = document.querySelector('#timer');
    
    let interval = setInterval(() =>{
        if (totalSeconds <= 0){
            clearInterval(interval);
            timer.style.animation = '';
            timer.style.background = 'orange';
            return;
        }
        totalSeconds -= 1;

        if (totalSeconds <= 30){
            timer.style.animation = 'anim2 infinite 1s';
        }

        let newMinutes = Math.floor(totalSeconds / 60);
        let newSeconds = totalSeconds % 60;
        let m = newMinutes < 10 ? `0${newMinutes}` : newMinutes;
        let s = newSeconds < 10 ? `0${newSeconds}` : newSeconds;
        timer.textContent = `${m} : ${s}`;
    }, 1000);
});
