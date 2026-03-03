document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('applyForm');
  if(!form) return;

  form.addEventListener('submit', function(e){
    const cover = document.getElementById('cover');
    if(cover && cover.value.trim().length < 100){
      e.preventDefault();
      alert('Please provide a cover letter of at least 100 characters.');
      cover.focus();
      return;
    }
    // Demo: show submission acknowledgement
    e.preventDefault();
    alert('Application submitted (demo). Thank you!');
  });
});
