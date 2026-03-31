 /*    scroll bar    */
 
 const scrollBtn = document.querySelector(".scroll-top");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
      scrollBtn.style.display = "block";
    } else {
      scrollBtn.style.display = "none";
    }
  });


  /*  animation   */

  AOS.init();



  /*   question   */



  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const button = item.querySelector(".faq-question");

    button.addEventListener("click", () => {
      item.classList.toggle("active");
    });
  });




  /*    ask question   */





  const form = document.getElementById("questionForm");
  const textarea = document.getElementById("userQuestion");
  const charCount = document.getElementById("charCount");
  const modal = document.getElementById("successModal");
  const closeModal = document.getElementById("closeModal");

  // Character Counter
  textarea.addEventListener("input", function() {
    charCount.textContent = textarea.value.length;
  });

  // Submit Form
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    modal.style.display = "flex";
    form.reset();
    charCount.textContent = "0";
  });

  // Close Modal
  closeModal.addEventListener("click", function() {
    modal.style.display = "none";
  });

  // Close modal when clicking outside
  window.addEventListener("click", function(e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });




