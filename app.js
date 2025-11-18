const modalBtn=document.querySelector(".modal-btn")
const closeBtn=document.querySelector(".close-btn")
const moddal=document.querySelector(".modal-overlay")


modalBtn.addEventListener("click", function(){
  modalBtn.classList.add("open-modal");
  console.log("working");
  
})

closeBtn.addEventListener("click", function(){
    modalBtn.classList.remove("open-modal")
})