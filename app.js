const hourHand = document.getElementById('hour');
const minuteHand = document.getElementById('minute');
const secondHand = document.getElementById('second');
const digital = document.getElementById('digital');
const clock = document.getElementById('clock');

// Clock numbers
const clockRadius = 125; 
const center = 150; 

for(let i=1; i<=12; i++){
  const angle = (i/12) * 2 * Math.PI - Math.PI/2;
  const x = center + clockRadius * Math.cos(angle);
  const y = center + clockRadius * Math.sin(angle);
  const num = document.createElement('div');
  num.className = 'number';
  num.style.left = x + 'px';
  num.style.top = y + 'px';
  num.textContent = i;
  clock.appendChild(num);
}

function updateClock() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const hourDeg = ((hours % 12)/12)*360 + (minutes/60)*30 - 90;
  const minuteDeg = (minutes/60)*360 + (seconds/60)*6 - 90;
  const secondDeg = (seconds/60)*360 - 90;

  hourHand.style.transform = `rotate(${hourDeg}deg)`;
  minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
  secondHand.style.transform = `rotate(${secondDeg}deg)`;

  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h = hours < 10 ? '0'+hours : hours;
  const m = minutes < 10 ? '0'+minutes : minutes;
  const s = seconds < 10 ? '0'+seconds : seconds;
  digital.textContent = `${h}:${m}:${s} ${ampm}`;
}

setInterval(updateClock, 1000);
updateClock();

// 3D float effect with mouse
document.addEventListener('mousemove', e=>{
  const cx = window.innerWidth/2;
  const cy = window.innerHeight/2;
  const dx = (e.clientX - cx)/30;
  const dy = (e.clientY - cy)/30;
  clock.style.transform = `rotateX(${-10+dy}deg) rotateY(${10+dx}deg)`;
});
