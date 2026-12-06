function welcomeMessage() {
document.getElementById("message").innerHTML
=
"اهلا وسهلا بك.";
}
let backgroundChanged = false;
function changeBackground() {
if (backgroundChanged){
document.body.style.backgroundColor
    = "#153247";
}else{
document.body.style.backgroundColor
= "#ADD8E6";}
}
{backgroundChanged = !
backgroundChanged;}