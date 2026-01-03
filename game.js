const p=new URLSearchParams(location.search);
App.level=+p.get("l")||App.level;
document.getElementById("lv").innerText=App.level;

const emojis=["🧠","⚡","🔥","🎯","💡","🚀","⭐","📘","🍀","🎵","💎","🌈"];
const game=document.getElementById("game");
let open=[],lock=false;

let cols=App.level%5==0?6:App.level>30?5:4;
game.style.gridTemplateColumns=`repeat(${cols},1fr)`;

let pairs=(cols*4)/2;
let set=emojis.slice(0,pairs);
let cards=[...set,...set].sort(()=>Math.random()-0.5);

cards.forEach(v=>{
 let d=document.createElement("div");
 d.className="tile";
 d.innerText="❓";
 d.onclick=()=>{
  if(lock||d.classList.contains("open"))return;
  d.innerText=v;
  d.classList.add("open");
  open.push(d);
  if(open.length==2){
    lock=true;
    setTimeout(()=>{
      if(open[0].innerText==open[1].innerText){
        open.forEach(c=>c.classList.add("match"));
        if(document.querySelectorAll(".match").length==cards.length){
          App.level++;App.coins+=3;
          if(App.level>App.best)App.best=App.level;
          App.save();
          setTimeout(()=>location.href="levels.html",800);
        }
      }else{
        open.forEach(c=>{c.innerText="❓";c.classList.remove("open")});
      }
      open=[];lock=false;
    },600);
  }
 };
 game.appendChild(d);
});

function useHint(){
 document.getElementById("ad").style.display="block";
 setTimeout(()=>{
  document.getElementById("ad").style.display="none";
 },2000);
}
