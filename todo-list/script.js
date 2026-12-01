const input = document.querySelector('.input');
const list = document.querySelector('#todo');
const form = document.querySelector('form');
let tasks = JSON.parse(localStorage.getItem('tasks')) ?? [];

function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
form.addEventListener('submit', (event) => {
    event.preventDefault()
    const value = input.value.trim();
    if (value.length > 0){   
        const item = document.createElement('li');
        const btn = document.createElement('button');
        const btn_d = document.createElement('button');
        const new_task = {'task': value, 'completada': false};
        item.textContent = value;
        btn.textContent = 'Completada';
        btn.classList.add('btn-complete');
        btn_d.textContent = 'Borrar';
        btn_d.classList.add('btn-delete');
        list.appendChild(item);
        item.appendChild(btn);
        item.appendChild(btn_d);
        tasks.push(new_task);
        console.log(tasks)
        input.value = ''
        saveTasks(tasks);
        btn.addEventListener('click', () => {
            item.classList.toggle('complete');
            new_task.completada = !new_task.completada;
            console.log(tasks);
            saveTasks(tasks);
        })

        btn_d.addEventListener('click', () => {
            const position = tasks.indexOf(new_task);
            item.remove();
            tasks.splice(position,1);
            console.log(tasks);
            saveTasks(tasks);
        })
    } 
})


