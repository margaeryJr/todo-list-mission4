const inputBox = document.getElementById('input-box');
const todoList = document.getElementById('todo-list');
const completedList = document.getElementById('completed-list');

const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];

const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

const date = new Date();
const day = date.getDate();
const month = months[date.getMonth()];
const today = days[date.getDay()];
const year = date.getFullYear();

// Menampilkan tanggal
document.getElementById('today').innerHTML = today + ', ' + day + ' ' + month + ' ' + year;

//Menampilkan jam
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    const timeNow = `${hours}:${minutes}:${seconds}`;

    document.getElementById('clock').textContent = timeNow;
}

// Perbarui tiap 1 detik
    setInterval(updateClock, 1000);
    updateClock();


function addTask() {
    if(inputBox.value === '') {
        alert('You must write something!');
    }
    else {
        let li = document.createElement('li');
        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';

        let label = document.createElement('label');
        label.textContent = inputBox.value;

        let span = document.createElement('span');
        span.innerHTML = "\u00d7"; //tombol delete
        
        li.appendChild(checkbox);
        li.appendChild(label);
        li.appendChild(span);
        todoList.appendChild(li);

        inputBox.value = '';
        saveData();
    }
}

todoList.addEventListener('click', function(e){
    if(e.target.classList.contains('task-checkbox')) {
        const label = e.target.nextElementSibling;
        const listItem = e.target.parentElement;
        
        if(e.target.checked) {
            label.style.textDecoration = 'line-through';
            label.style.color = '#888';
            
// Pindahkan ke completed list setelah 1 detik
            setTimeout(() => {
                listItem.remove();

// Buat completed list tanpa checkbox
                let completedItem = document.createElement('li');
                let completedLabel = document.createElement('label');
                completedLabel.textContent = label.textContent;
                completedLabel.style.textDecoration = 'line-through';
                completedLabel.style.color = '#888';
                
                let completedSpan = document.createElement('span');
                completedSpan.innerHTML = "\u00d7";
                
                completedItem.appendChild(completedLabel);
                completedItem.appendChild(completedSpan);
                completedList.appendChild(completedItem);
                
                saveData();
            }, 1000);
        } else {
            label.style.textDecoration = 'none';
            label.style.color = '';   
        }
        saveData();
    }
    else if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveData();
    }
});

// Event listener untuk hapus task di completed list
completedList.addEventListener('click', function(e) {
    if (e.target.tagName === 'SPAN') {
        e.target.parentElement.remove();
        saveData();
    }
});

// Fungsi untuk hapus semua task
function deleteAllTasks() {
    if (confirm('Are you sure you want to delete all tasks?')) {
        todoList.innerHTML = '';
        completedList.innerHTML = '';
        saveData();
    }
}

// local storage
function saveData() {
    localStorage.setItem('todoData', todoList.innerHTML);
    localStorage.setItem('completedData', completedList.innerHTML);
}

function showTask() {
    const todoData = localStorage.getItem('todoData');
    const completedData = localStorage.getItem('completedData');
    
    if (todoData) {
        todoList.innerHTML = todoData;
    }
    if (completedData) {
        completedList.innerHTML = completedData;
    }
}

showTask();