const input= document.getElementById('taskInput')
const button= document.getElementById('button')
const taskList= document.getElementById('taskList')

button.addEventListener('click', function(e){
    e.preventDefault()
    const testo= input.value
    const li= document.createElement('li')
    li.classList.add('taskItem')
    const span = document.createElement('span')
    span.innerText = testo
    span.addEventListener('click', function() {
        span.classList.toggle('completata')
    })
    const delButton= document.createElement('button')
    delButton.innerText= 'X'
    delButton.classList.add('delete')
    delButton.addEventListener('click', function() {
        li.remove()
    })
    taskList.appendChild(li)
    li.appendChild(span)
    li.appendChild(delButton)
    input.value = ""
})