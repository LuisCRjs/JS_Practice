const button = document.querySelector('#create')
const input = document.querySelector('.input')
const list = document.querySelector('#todo')
button.addEventListener('click', () => {
    if (input.value.length > 0){
        const item = document.createElement('li')
        item.textContent = input.value
        list.appendChild(item)
        input.value = ''
    }
})
