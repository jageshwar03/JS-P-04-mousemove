
let main = document.querySelector("main") 
let cursor = document.querySelector(".cursor")
let h1 = document.querySelector("h1")


main.addEventListener("mousemove", (dets)=>{
    cursor.style.left = dets.x+'px';
    cursor.style.top = dets.y + "px";
})

main.addEventListener('mouseleave',()=>{
    cursor.style.opacity = 0;
})
main.addEventListener('mouseenter',()=>{
    cursor.style.opacity=1;
})