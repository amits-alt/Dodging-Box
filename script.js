let e = document.getElementById("dushman");
let p = document.getElementById("amit");
let msg = document.getElementById("msg");

document.onmousemove = (m) => {
    p.style.left = m.clientX + "px";
};

function aakraman(){
    let x = Math.random()*90 +"vw";
    e.style.left = x;
    e.style.top ="0";

    let fall = setInterval(()=>{
        e.style.top = (e.offsetTop +8) + "px";
        if(checkHit()){
            msg.innerText = "💀game over💀";
            clearInterval(fall);
        }
    }, 20);
}

function checkHit(){
    let ex=e.offsetLeft, ey=e.offsetTop;
    let px=p.offsetLeft, py=p.offsetTop;
    return Math.abs(ex-px)<40 && Math.abs(ey-py)<40;
}

setInterval(aakraman, 1000);