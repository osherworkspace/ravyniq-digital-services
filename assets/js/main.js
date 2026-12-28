document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
const toggle=document.querySelector(".menu-toggle"),links=document.querySelector(".nav-links");
if(toggle&&links){toggle.addEventListener("click",()=>{const open=links.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});}
const form=document.querySelector("#enquiry-form");
if(form){form.addEventListener("submit",event=>{event.preventDefault();const data=new FormData(form);const message="Hello RAVYNIQ Digital Services.\nName: "+data.get("name")+"\nService: "+data.get("service")+"\nProject: "+data.get("message");window.open("https://wa.me/2348127203955?text="+encodeURIComponent(message),"_blank","noopener");});}