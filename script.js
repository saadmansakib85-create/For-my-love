const screens = document.querySelectorAll(".screen");

function nextScreen(number){
    screens.forEach(s => s.classList.remove("active"));
    document.getElementById("screen" + number).classList.add("active");
}

const message = `I LOVE YOU ❤️

I know things are a lil rough right now...
but jene rakho I'll always be there for youuu.

Don't worry, everything will be fine jaantush.
In Sha Allah shob thik hoye jabe.

Tomar pashe achi ami jaan...
Don't lose hope baby. 🤍

I love you a lotttt more...

More than my french fries. 🍟❤️

Your wife,

Kashmi 🤍`;

function startLetter(){

    nextScreen(4);

    const target = document.getElementById("typing");

    target.innerHTML = "";

    let i = 0;

    const speed = 45;

    function type(){

        if(i < message.length){

            target.innerHTML += message.charAt(i);

            i++;

            setTimeout(type,speed);

        }else{

            document.getElementById("loveBtn").style.display="inline-block";

        }

    }

    type();

}

function finish(){

    nextScreen(6);

}

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = ["❤️","💖","💕","🤍"][Math.floor(Math.random()*4)];

    heart.style.left = Math.random()*100+"vw";

    heart.style.fontSize = (20+Math.random()*25)+"px";

    heart.style.animationDuration = (6+Math.random()*4)+"s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(()=>heart.remove(),10000);

}

setInterval(createHeart,500);

document.getElementById("loveBtn")?.addEventListener("click",heartBurst);

function heartBurst(){

    const burst = document.getElementById("burst");

    for(let i=0;i<40;i++){

        const h=document.createElement("div");

        h.className="pop-heart";

        h.innerHTML=["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

        h.style.left=Math.random()*window.innerWidth+"px";

        h.style.top=Math.random()*window.innerHeight+"px";

        h.style.animationDelay=(Math.random()*0.4)+"s";

        burst.appendChild(h);

        setTimeout(()=>h.remove(),1500);

    }

}