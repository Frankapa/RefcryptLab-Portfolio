function openMenu(){
    const nav = document.getElementById("navLinks");

    nav.classList.toggle("mobile-open");
}

const textElement = document.getElementById('effect');        
let isVisible = true;        function toggleText() {            
    if (isVisible) {                
        textElement.style.opacity = 0.2; 
         } else {               
         textElement.style.opacity = 1; 
         }            isVisible = !isVisible; 
         }        setInterval(toggleText, 2000); 

const textElement2 = document.getElementById('effect2');        
let isVisible2 = true;
         function toggleText2() {   
    if (isVisible2) {
        textElement2.style.opacity = 0.2; 
         } else {
         textElement2.style.opacity = 1; 
         }          isVisible2 = !isVisible2; 
         }        setInterval(toggleText2, 2000); 
const textElement3 = document.getElementById('effect3');        
let isVisible3 = true;
         function toggleText3() {   
    if (isVisible3) {
        textElement3.style.opacity = 0.2;
         } else {
         textElement3.style.opacity = 1; 
         }          isVisible3 = !isVisible3; 
         }        setInterval(toggleText3, 2000); 

   