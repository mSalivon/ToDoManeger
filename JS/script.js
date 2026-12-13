let taskInput = document.getElementById("taskInput")
let addBtn = document.getElementById("addBtn")
let taskList = document.getElementById("taskList")

const filterAll = document.getElementById("filterAll")
const filterActive = document.getElementById("filterActive")
const filterCompleted = document.getElementById("filterCompleted")
const searchInput = document.getElementById("searchInput")

// кнопки сортировки
const sortDefault = document.getElementById("sortDefault")
const sortAsc = document.getElementById("sortAsc")
const sortDesc = document.getElementById("sortDesc")

let currentFilter = "all" // Показываем все задачи по умолчанию
let currentSort = "default" // Показываем все задачи по умолчанию

let tasks = []
let completedTasks = [] // Массив для хранения выполненных задач
let savedTasks = localStorage.getItem("tasks")
if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks)
}

// Загрузка выполненных задач из localStorage
let savedCompleted = localStorage.getItem("completedTasks")
if (savedCompleted !== null) {
    completedTasks = JSON.parse(savedCompleted)
}

// закрузка состояние сортировки из localStorage
let savedSort = localStorage.getItem("currentSort")
if (savedSort !== null) currentSort = savedSort


function addTaskToDOM(taskText, index) {
    let li = document.createElement("li")
    li.classList.add("task-item")
    let span = document.createElement("span")
    span.textContent = taskText
    // Проверяем — есть ли задача в списке выполненных
    // Если есть — сразу добавляем класс completed
    if (completedTasks.includes(taskText)) {
        span.classList.add("completed")
    }
    // Клик по задаче — зачёркивание
    span.addEventListener("click", function () {
        span.classList.toggle("completed")
        if (span.classList.contains("completed")) {
            if (!completedTasks.includes(taskText)) completedTasks.push(taskText)
        } else {
            const i = completedTasks.indexOf(taskText)
            // indexOf возвращает индекс задачи в массиве, если найдено, иначе -1
            if (i !== -1) completedTasks.splice(i, 1)
        }
        //  Сохраняем
        localStorage.setItem("completedTasks",
            JSON.stringify(completedTasks))
    })


    let deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Удалить"
    deleteBtn.classList.add("delete-btn")
    deleteBtn.addEventListener("click", function () {
        tasks.splice(index, 1)
        localStorage.setItem("tasks", JSON.stringify(tasks))
        li.remove()
    })
    li.appendChild(span)
    li.appendChild(deleteBtn)
    taskList.appendChild(li)
}





function render() {
    taskList.innerHTML = "" // Очищаем список перед отрисовкой
    // Это нужно, чтобы при фильтрации или добавлении задачи не оставались старые
    // элементы, не дублировались и отображались только актуальные задачи.
    let filteredTasks = tasks.slice() // Копия массива всех задач
    if (currentFilter === "active") {
        filteredTasks = tasks.filter(function (task) {
            return !completedTasks.includes(task) // Только не выполненные
        })
    } else if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function (task) {
            return completedTasks.includes(task) // Только выполненные
        })
    }
    // Фильтр по поиску
    let query = searchInput.value.toLowerCase()
    if (query !== "") {
        filteredTasks = filteredTasks.filter(function (task) {
            // ВНИМАНИЕ: здесь includes — метод строки, а не массива
            return task.toLowerCase().includes(query)
        })
    }

    // Сортировка
    if (currentSort === "asc") {
        filteredTasks = filteredTasks.sort(function (a, b) {
            return a.localeCompare(b)
        })
    } else if (currentSort === "desc") {
        filteredTasks = filteredTasks.sort(function (a, b) {
            return b.localeCompare(a)
        })
    }

    for (let i = 0; i < filteredTasks.length; i++) {
        addTaskToDOM(filteredTasks[i], i)
    }
}


function addTask() {
    let text = taskInput.value
    if (text !== "") {
        tasks.push(text)
        localStorage.setItem("tasks", JSON.stringify(tasks))
        addTaskToDOM(text, tasks.length - 1)
        taskInput.value = ""
    }
}

addBtn.addEventListener("click", addTask)
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask()
    }
})
filterAll.addEventListener("click", function () {
    currentFilter = "all"
    render()
})
filterActive.addEventListener("click", function () {
    currentFilter = "active"
    render()
})
filterCompleted.addEventListener("click", function () {
    currentFilter = "completed"
    render()
})
//обробоочтчик события для поиска задач
searchInput.addEventListener("input", function () {
    render()
})
sortDefault.addEventListener("click", function () {
    currentSort = "default"
    localStorage.setItem("currentSort", currentSort)
    render()
})
sortAsc.addEventListener("click", function () {
    currentSort = "asc"
    localStorage.setItem("currentSort", currentSort)
    render()
})
sortDesc.addEventListener("click", function () {
    currentSort = "desc"
    localStorage.setItem("currentSort", currentSort)
    render()
})


render()


