const form = document.getElementById('newsletter-form');
const emailInput = form.querySelector('input[type="email"]');
const errorMsg = form.querySelector('.error');
const newsletterCta = document.querySelector('.newsletter-cta');
const successMessage = document.querySelector('.success-msg');
const dismissButton = successMessage.querySelector('.dismiss-button');


form.addEventListener('submit', function(e){
  e.preventDefault();

  console.log('Form submitted');

  const emailValue = emailInput.value.trim();
  const emailPattern =/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(!emailPattern.test(emailValue)){
    errorMsg.style.display = 'block';
    emailInput.style.border =  '1px solid var(--Red)';
    emailInput.style.color = 'var(--Red)';
    emailInput.style.backgroundColor = 'rgba(243, 142, 105, 0.33)';
  } else{
    errorMsg.style.display = 'none';
    newsletterCta.style.display = "none";
    successMessage.style.display = "grid";
  
  }
});


dismissButton.addEventListener('click', function(){
  successMessage.style.display = 'none';
  newsletterCta.style.display = 'grid';
    form.reset();
})