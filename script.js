document.getElementById('workout-form').addEventListener('submit', function(e) {
    e.preventDefault();
  
    const exercise = document.getElementById('exercise').value;
    const duration = document.getElementById('duration').value;
    const type = document.getElementById('type').value;
  
    const list = document.getElementById('list');
    const item = document.createElement('li');
  
    item.textContent = `🏋️ ${exercise} – ${duration} min (${type})`;
    list.appendChild(item);
  
    // Clear form
    document.getElementById('exercise').value = '';
    document.getElementById('duration').value = '';
    document.getElementById('type').value = '';
  });
  