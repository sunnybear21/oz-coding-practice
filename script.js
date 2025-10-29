// ===== Motivational Quotes Collection =====
// Different quotes based on remaining tasks count
const motivationalQuotes = {
    0: [
        "🎉 축하합니다! 모든 할 일을 완료했습니다!",
        "✨ 완벽해요! 이제 휴식을 취하세요!",
        "🏆 대단해요! 오늘의 모든 임무를 완수했습니다!"
    ],
    1: [
        "💪 거의 다 왔어요! 마지막 하나만 더!",
        "🌟 한 걸음만 더! 곧 끝납니다!",
        "🎯 집중하세요! 마지막 하나가 남았습니다!"
    ],
    2: [
        "🚀 좋아요! 조금만 더 힘내세요!",
        "⭐ 절반 이상 완료! 계속 가세요!",
        "💫 잘하고 있어요! 조금만 더 화이팅!"
    ],
    default: [
        "\"Doing what you love is the cornerstone of having abundance in your life.\" - Wayne Dyer",
        "\"The way to get started is to quit talking and begin doing.\" - Walt Disney",
        "\"Success is not final, failure is not fatal: it is the courage to continue that counts.\" - Winston Churchill",
        "\"Believe you can and you're halfway there.\" - Theodore Roosevelt",
        "\"The only way to do great work is to love what you do.\" - Steve Jobs",
        "\"Don't watch the clock; do what it does. Keep going.\" - Sam Levenson"
    ]
};

// ===== Initialize when page loads =====
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.querySelector('.add-btn');
    const taskList = document.querySelector('.task-list');
    const remainingCount = document.querySelector('.remaining');
    const quoteElement = document.querySelector('.quote');

    // ===== Update remaining tasks count =====
    function updateRemainingCount() {
        // Count unchecked checkboxes to get remaining tasks
        const uncheckedTasks = document.querySelectorAll('.task-item input[type="checkbox"]:not(:checked)');
        const count = uncheckedTasks.length;

        // Update remaining count text
        remainingCount.textContent = `Your remaining todos : ${count}`;

        // Update quote based on count
        updateQuote(count);
    }

    // ===== Update motivational quote =====
    function updateQuote(remainingTasks) {
        let quotes;

        // Select appropriate quote list based on remaining tasks
        if (remainingTasks === 0) {
            quotes = motivationalQuotes[0];
        } else if (remainingTasks === 1) {
            quotes = motivationalQuotes[1];
        } else if (remainingTasks === 2) {
            quotes = motivationalQuotes[2];
        } else {
            quotes = motivationalQuotes.default;
        }

        // Pick random quote from the list
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        quoteElement.textContent = randomQuote;
    }

    // ===== Add checkbox change listener =====
    function addCheckboxListener(checkbox) {
        checkbox.addEventListener('change', function() {
            // Update count whenever checkbox state changes
            updateRemainingCount();
        });
    }

    // ===== Add edit button listener =====
    function addEditListener(editBtn) {
        editBtn.addEventListener('click', function() {
            const taskItem = this.closest('.task-item');
            const label = taskItem.querySelector('label');
            const currentText = label.textContent;

            // Create input field for editing
            const editInput = document.createElement('input');
            editInput.type = 'text';
            editInput.className = 'edit-input';
            editInput.value = currentText;

            // Replace label with input
            label.style.display = 'none';
            label.after(editInput);
            editInput.focus();

            // Save on Enter or blur
            function saveEdit() {
                const newText = editInput.value.trim();
                if (newText !== '') {
                    label.textContent = newText;
                }
                label.style.display = '';
                editInput.remove();
            }

            editInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    saveEdit();
                }
            });

            editInput.addEventListener('blur', saveEdit);
        });
    }

    // ===== Add delete button listener =====
    function addDeleteListener(deleteBtn) {
        deleteBtn.addEventListener('click', function() {
            // Find and remove parent task-item element
            const taskItem = this.closest('.task-item');
            taskItem.remove();

            // Update count after deletion
            updateRemainingCount();
        });
    }

    // ===== Add new task =====
    function addNewTask() {
        const taskText = taskInput.value.trim();

        // Don't add if input is empty
        if (taskText === '') {
            alert('할 일을 입력해주세요!');
            return;
        }

        // Create new task item HTML
        const taskId = 'task-' + Date.now(); // Generate unique ID
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        taskItem.innerHTML = `
            <input type="checkbox" id="${taskId}">
            <label for="${taskId}">${taskText}</label>
            <button class="edit-btn"><i class="fas fa-pen"></i></button>
            <button class="delete-btn"><i class="fas fa-xmark"></i></button>
        `;

        // Add to task list
        taskList.appendChild(taskItem);

        // Add event listeners to new elements
        const newCheckbox = taskItem.querySelector('input[type="checkbox"]');
        const newEditBtn = taskItem.querySelector('.edit-btn');
        const newDeleteBtn = taskItem.querySelector('.delete-btn');
        addCheckboxListener(newCheckbox);
        addEditListener(newEditBtn);
        addDeleteListener(newDeleteBtn);

        // Clear input field
        taskInput.value = '';

        // Update remaining count
        updateRemainingCount();
    }

    // ===== Initial Setup =====
    // Add listeners to all existing checkboxes
    const allCheckboxes = document.querySelectorAll('.task-item input[type="checkbox"]');
    allCheckboxes.forEach(checkbox => {
        addCheckboxListener(checkbox);
    });

    // Add listeners to all existing edit buttons
    const allEditBtns = document.querySelectorAll('.edit-btn');
    allEditBtns.forEach(btn => {
        addEditListener(btn);
    });

    // Add listeners to all existing delete buttons
    const allDeleteBtns = document.querySelectorAll('.delete-btn');
    allDeleteBtns.forEach(btn => {
        addDeleteListener(btn);
    });

    // Add button click event
    addBtn.addEventListener('click', addNewTask);

    // Add task when Enter key is pressed in input
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addNewTask();
        }
    });

    // Set initial count and quote on page load
    updateRemainingCount();
});
