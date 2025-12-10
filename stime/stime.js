const startbtn = document.querySelector(".start");
const stopbtn = document.querySelector(".stop");
const resetbtn = document.querySelector(".reset");

let hrs = 0,min = 0,sec = 0,ms = 0 ,setTime;

startbtn.addEventListener('click',()=>{
    startbtn.classList.add('start-active')
    stopbtn.classList.remove('stop-active')
   
    setTime = setInterval(()=>{
        ms++;
        if(ms==100){
            sec++;
            ms=0;
        }
        if(sec==60){
            min++;
            sec=0;
        }
        if(min==60){
            hrs++;
            min=0;
        }
        update();
    },10);

});

stopbtn.addEventListener('click',()=>{
    clearInterval(setTime);
    startbtn.classList.remove('start-active')
    stopbtn.classList.add('stop-active')
})

resetbtn.addEventListener('click',()=>{
    hrs = 0,min = 0,sec = 0,ms = 0;
    clearInterval(setTime);
    update();
    startbtn.classList.remove('start-active')
    stopbtn.classList.remove('stop-active')
})

function update(){
  let hour = hrs<10 ? '0'+hrs :hrs 
  let minute = min<10 ? '0'+min :min 
  let second = sec<10 ? '0'+sec :sec
  let msec = ms<10 ? '0'+ms :ms 

   document.querySelector(".hrs").innerText=hour;
   document.querySelector(".min").innerText=minute;
   document.querySelector(".sec").innerText=second;
   document.querySelector(".ms").innerText=msec;

}