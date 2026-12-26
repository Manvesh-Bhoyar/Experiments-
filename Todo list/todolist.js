
const btn = document.getElementById('btn');
const userinput = document.getElementById('userinput');
const todolist = document.getElementById('todo-list');

btn.addEventListener('click', function() {

    // Get user input
    const taskText = userinput.value.trim();

    // Don't add empty tasks
    if (taskText === "") {
        return;
    }

    // Create task container
    const div = document.createElement('div');

    // Create checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    // Create task text
    const span = document.createElement('span');
    span.textContent = taskText;

    // Tick / Untick functionality
    checkbox.addEventListener('change', function() {
        if (checkbox.checked) {
            span.style.textDecoration = 'line-through';
        } else {
            span.style.textDecoration = 'none';
        }
    });

    // Create Remove button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Remove';

    // Remove functionality
    deleteBtn.addEventListener('click', function() {
        div.remove();
    });

    // Add elements inside task container
    div.appendChild(checkbox);
    div.appendChild(span);
    div.appendChild(deleteBtn);

    // Display task
    todolist.appendChild(div);

    // Clear textarea
    userinput.value = '';

});
