let hrs = document.getElementById('hrs');
let mins = document.getElementById('mins');
let secs = document.getElementById('secs');
let ampm = document.getElementById('ampm');
let date = document.getElementById('date');

setInterval(() => {
    let now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    let period = (h >= 12) ? "PM" : "AM";

    h = h % 12;
    if (h === 0) h = 12;

    h = String(h).padStart(2, '0');
    m = String(m).padStart(2, '0');
    s = String(s).padStart(2, '0');

    hrs.innerText = h;
    mins.innerText = m;
    secs.innerText = s;
    ampm.innerText = period;

    let options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    date.innerText = now.toLocaleDateString('en-IN', options);

}, 1000);