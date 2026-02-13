const incBtn = document.getElementById('inc');
const decBtn = document.getElementById('dec');
const clsBtn = document.getElementById('cls');
const error = document.getElementById("error");
const count = document.getElementById("count");

let counter = 0;

function incFunc(){
    counter++;
    count.innerText = counter;

    if(counter > 0){
        decBtn.classList.remove('active-decrement');
        decBtn.disabled = false;
        error.classList.remove('active-error');
        clsBtn.classList.remove('clearbtn');
    }
}

function decFunc(){
    counter--;
    count.innerText = counter;

    if (counter < 1){
        decBtn.disabled = true;
        decBtn.classList.add('active-decrement');
        error.classList.add('active-error');
        clsBtn.classList.add('clearbtn');
    }
}

function clsFunc(){
    counter = 0;
    count.innerText = counter;
    clsBtn.classList.add('clearbtn');
    error.classList.add('active-error');
    decBtn.disabled = true;
    decBtn.classList.add('active-decrement');
}

incBtn.addEventListener('click', incFunc);
decBtn.addEventListener('click', decFunc)
clsBtn.addEventListener('click', clsFunc)