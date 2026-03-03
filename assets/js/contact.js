document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('contactForm');
  if(!form) return;

  form.addEventListener('submit', function(e){
    // simple client-side validation example
    const desc = document.getElementById('projectDesc');
    if(desc && desc.value.trim().length < 50){
      e.preventDefault();
      alert('Please provide at least 50 characters for the project description.');
      desc.focus();
    }
  });
});
