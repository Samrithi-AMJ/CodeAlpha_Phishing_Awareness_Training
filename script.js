let currentPage=0;

const pages=document.querySelectorAll(".page");

function showPage(index){
  pages.forEach(page=>page.classList.remove("active"));
  pages[index].classList.add("active");
  let progress=((index)/(pages.length-1))*100;
  document.getElementById("progressBar").style.width=progress+"%";
}

function nextPage(){
  if(currentPage<pages.length-1){
    currentPage++;
    showPage(currentPage);
  }
}

function prevPage(){
  if(currentPage>0){
    currentPage--;
    showPage(currentPage);
  }
}

function calculateScore(){
  let score=0;

  for(let i=1;i<=10;i++){
    let answer=document.querySelector(`input[name="q${i}"]:checked`);
    if(answer && answer.value=="1"){
      score++;
    }
  }

  let result=document.getElementById("result");

  if(score>=5){
    result.innerHTML=
    `<h2 class='pass'>
      Passed! Score: ${score}/10
    </h2>
    <br>
    <button onclick="nextPage()">
      Get Certificate
    </button>`;
  } else {
    result.innerHTML=
    `<h2 class='fail'>
      Failed! Score: ${score}/10
    </h2>`;
  }
}

window.latestCertificateSVG = null;

function buildCertificateSVG(name){
  const date = new Date().toLocaleDateString();
  const escapedName = name.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

  return `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#e2e8f0"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="900" rx="50" fill="url(#bg)" stroke="#38bdf8" stroke-width="12"/>
    <rect x="70" y="70" width="1060" height="760" rx="40" fill="#ffffff" opacity="0.96"/>
    <text x="600" y="180" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="54" fill="#0f172a" font-weight="700">CERTIFICATE OF COMPLETION</text>
    <line x1="420" y1="208" x2="780" y2="208" stroke="#38bdf8" stroke-width="6" opacity="0.8"/>
    <text x="600" y="300" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#475569">This certifies that</text>
    <text x="600" y="370" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="46" fill="#0f172a" font-weight="700">${escapedName}</text>
    <text x="600" y="430" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#475569">has successfully completed</text>
    <text x="600" y="500" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="36" fill="#0f172a" font-weight="700">PHISHING AWARENESS TRAINING</text>
    <text x="600" y="560" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#475569">and demonstrated knowledge of:</text>
    <text x="600" y="620" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#334155">✔ Phishing Attacks &#8226; ✔ Social Engineering &#8226;</text>
    <text x="600" y="650" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#334155">✔ Fake Website Detection &#8226; ✔ Email Security &#8226;</text>
    <text x="600" y="680" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" fill="#334155">✔ Cybersecurity Best Practices</text>
    <text x="600" y="760" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#475569">Date: ${date}</text>
  </svg>`;
}

function downloadCertificateImage(){
  if(!window.latestCertificateSVG){
    alert('Generate your certificate first.');
    return;
  }

  const svgData = window.latestCertificateSVG;
  const svgBlob = new Blob([svgData], {type:'image/svg+xml;charset=utf-8'});
  const url = URL.createObjectURL(svgBlob);
  const image = new Image();

  image.onload = function(){
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 900;
    const context = canvas.getContext('2d');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(function(blob){
      if(!blob){
        alert('Could not generate PNG.');
        URL.revokeObjectURL(url);
        return;
      }
      const pngUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = 'phishing-certificate.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(pngUrl);
      URL.revokeObjectURL(url);
    }, 'image/png');
  };

  image.onerror = function(){
    alert('Unable to create PNG certificate.');
    URL.revokeObjectURL(url);
  };

  image.src = url;
}

function generateCertificate(){
  let name=document.getElementById("username").value;

  if(name===""){
    alert("Enter your name");
    return;
  }

  window.latestCertificateSVG = buildCertificateSVG(name);

  document.getElementById("certificateArea").innerHTML=
  `<div class="certificate">

    <h1>CERTIFICATE OF COMPLETION</h1>
    <hr>
    <p>This certifies that</p>
    <h2>${name}</h2>
    <p>has successfully completed</p>
    <h2>PHISHING AWARENESS TRAINING</h2>
    <p>and demonstrated knowledge of:</p>
    <p>✔ Phishing Attacks<br>✔ Social Engineering<br>✔ Fake Website Detection<br>✔ Email Security<br>✔ Cybersecurity Best Practices</p>
    <p>Date: ${new Date().toLocaleDateString()}</p>
    <button type="button" onclick="downloadCertificateImage()">Download Certificate (PNG)</button>
  </div>`;
}

showPage(0);
