const inputBox = document.getElementById('input-box');
const inputLevel = document.getElementById('input-level');
const inputDate = document.querySelector('.row-date input');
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
// Kalau mau lebih pendek bisa juga pake cara
// document.getElementById('today').innetHTML = `${days[date.getDay()]}, ${date.getDate()} ${months.getMonths()} ${date.getFullYear()}`;

//Menampilkan jam
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`; 
}

    setInterval(updateClock, 1000);
    updateClock();

// Tambah Task
function addTask() {
    const taskName  = inputBox.value.trim();
    const level = inputLevel.value;
    const dueDate = inputDate.value;

    if(!taskName || !level || !dueDate) {
        alert('Isi semua field!');
        return;
    }

    const li = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';

    const label = document.createElement('label');
    label.innerHTML = `<strong>${taskName}</strong> - ${level} - ${dueDate}`;
    
    const span = document.createElement('span');
    span.innerHTML = "\u00d7"; //tombol delete
        
    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(span);
    todoList.appendChild(li);

        inputBox.value = '';
        inputLevel.value = '';
        inputDate.value = '';
        saveData();
}

todoList.addEventListener('click', function(e){
    if(e.target.classList.contains('task-checkbox')) {
        const label = e.target.nextElementSibling;
        const li = e.target.parentElement;
        
        if(e.target.checked) {
            label.style.textDecoration = 'line-through';
            label.style.color = '#888';
            
// Pindahkan ke completed list setelah 1 detik
            setTimeout(() => {
                li.remove();

// Buat completed list tanpa checkbox
        const completedItem = document.createElement('li');
        const completedLabel = document.createElement('label');
        completedLabel.innerHTML = label.innerHTML;
        completedLabel.style.textDecoration = 'line-through';
        completedLabel.style.color = '#888';
                
        const completedSpan = document.createElement('span');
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
    if (confirm('Hapus semua tugas?')) {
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