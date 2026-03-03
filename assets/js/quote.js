document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('quoteForm');
  if(!form) return;

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!form.checkValidity()){
      form.reportValidity();
      return;
    }
    const start = document.getElementById('startDate');
    const end = document.getElementById('endDate');
    if(start && end && start.value && end.value && end.value <= start.value){
      end.setCustomValidity('Completion date must be after start date');
      end.reportValidity();
      return;
    }
    alert('Quote request submitted (demo)');
  });
});
