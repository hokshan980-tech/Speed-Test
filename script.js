const gaugeCanvas = document.getElementById('gauge');
const ctx = gaugeCanvas.getContext('2d');

let currentPoints = 0;
let targetPoints = 0;
let animating = false;

function drawGauge(points) {
  ctx.clearRect(0, 0, gaugeCanvas.width, gaugeCanvas.height);

  // Background arc
  ctx.beginPath();
  ctx.arc(150, 150, 100, Math.PI, 0);
  ctx.lineWidth = 20;
  ctx.strokeStyle = '#e6e6ff';
  ctx.stroke();

  // Foreground arc
  const grad = ctx.createLinearGradient(50, 50, 250, 150);
  grad.addColorStop(0, '#6c63ff');
  grad.addColorStop(1, '#9f7fff');

  ctx.beginPath();
  ctx.arc(150, 150, 100, Math.PI, Math.PI + points * Math.PI / 100);
  ctx.lineWidth = 20;
  ctx.strokeStyle = grad;
  ctx.stroke();

  // Needle
  let angle = Math.PI + points * Math.PI / 100;
  ctx.beginPath();
  ctx.moveTo(150, 150);
  ctx.lineTo(
    150 + 90 * Math.cos(angle),
    150 + 90 * Math.sin(angle)
  );
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#333';
  ctx.stroke();

  // Center
  ctx.beginPath();
  ctx.arc(150, 150, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#333';
  ctx.fill();

  // Speed text
  ctx.font = '24px sans-serif';
  ctx.fillStyle = '#333333ff';
  ctx.textAlign = 'center';
  ctx.fillText(points.toFixed(2) + ' Mbps', 150, 140);
}

function animateNeedle() {
  if (!animating) return;
  currentPoints += (targetPoints - currentPoints) * 0.03;
  drawGauge(currentPoints);
  requestAnimationFrame(animateNeedle);
}

function startTest() {
  const downloadElem = document.getElementById('download');
  const uploadElem = document.getElementById('upload');
  const latencyElem = document.getElementById('latency');
  const timeElem = document.getElementById('time');

  const finalDownload = 60 + Math.random() * 40;
  const finalUpload = 20 + Math.random() * 20;
  const latencyBase = 10 + Math.random() * 40;

  let progress = 0;
  animating = true;
  targetPoints = 0;

  const testInterval = setInterval(() => {
    targetPoints += (finalDownload - targetPoints) * 0.05;

    downloadElem.innerText =
      (targetPoints + (Math.random() - 0.5) * 2).toFixed(2) + ' Mbps';
    uploadElem.innerText =
      (finalUpload + (Math.random() - 0.5) * 2).toFixed(2) + ' Mbps';
    latencyElem.innerText =
      (latencyBase + (Math.random() - 0.5) * 5).toFixed(0) + ' ms';
    timeElem.innerText = new Date().toLocaleTimeString();

    progress++;
    if (progress > 50) {
      clearInterval(testInterval);
      targetPoints = finalDownload;
    }
  }, 200);

  animateNeedle();
}

function resetTest() {
  currentPoints = 0;
  targetPoints = 0;
  animating = false;
  drawGauge(0);

  document.getElementById('download').innerText = '0.00 Mbps';
  document.getElementById('upload').innerText = '0.00 Mbps';
  document.getElementById('latency').innerText = '— ms';
  document.getElementById('time').innerText = '';
}

drawGauge(0);
