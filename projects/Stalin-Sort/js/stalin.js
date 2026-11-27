const delay = ms => new Promise(res => setTimeout(res, ms)); // https://stackoverflow.com/questions/14226803/wait-5-seconds-before-executing-next-line
const submitBtn = document.getElementById('submit');
const textarea  = document.getElementById('input');
const output = document.getElementById('output');
const final = document.getElementById('final');
const anthem = document.getElementById('anthem');
const events = ['mousemove', 'pointerdown', 'pointerup', 'click', 'keydown', 'touchend'];
const shot = document.getElementById('shot');
const reload = document.getElementById('reload');

async function zagrajAnthem() {
    try {
        await anthem.play();
        events.forEach(z => document.removeEventListener(z, zagrajAnthem));
    } catch (e) {
    }
}

async function shotAndReload() {
    shot.play();
    await delay(1000);
    reload.play();
}

events.forEach(z => document.addEventListener(z, zagrajAnthem));

function displayStr(numbers, n) {
    let str = '';
    for (let i = 0; i < numbers.length; i++) {
        if (i === n) {
            str += "[" + numbers[i] + "]" + " ";
        }
        else {
            str += numbers[i] + " ";
        }
    }
    output.innerHTML = str;
}

submitBtn.addEventListener('click', async function (event) {
    event.preventDefault();
    const str = textarea.value;
    if (str === "") {
        return;
    }

    const numbers = str.split(/\s+/).map(Number);
    let result = [];

    displayStr(numbers, 0);
    await delay(500);
    let lastNumber = numbers[0];
    result.push(numbers[0]);
    for (let i = 1; i < numbers.length; i++) {
        displayStr(numbers, i);
        await delay(750);
        if (numbers[i] < lastNumber) {
            numbers[i] = "&#x2620;";
            shotAndReload();
        }
        else {
            result.push(numbers[i]);
            lastNumber = numbers[i];
        }
        displayStr(numbers, i);
        await delay(750);
    }

    let Final = "";
    for (let i = 0; i < result.length; i++) {
        Final = Final + result[i] + " ";
    }
    final.innerHTML = Final;
});