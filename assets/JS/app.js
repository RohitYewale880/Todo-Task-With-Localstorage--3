let cl = console.log;

let todocontainer = document.getElementById('todocontainer');
let todoform = document.getElementById('todoform');
let todoitem = document.getElementById('todoitem');
let btnAddtodo = document.getElementById('btnAddtodo');
let btnUpdatetodo = document.getElementById('btnUpdatetodo');

let todoarr;
if (localStorage.getItem('todoarr')) {
    todoarr = JSON.parse(localStorage.getItem('todoarr'));
} else {
    todoarr = [];
}

function addarrtolocalstorage() {
    localStorage.setItem('todoarr', JSON.stringify(todoarr));
}

function sweetalert(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer: 3000
    });
}

//crate and read
function createlist(arr) {
    let result = `<ul class="list-group">`;

    arr.forEach((ele) => {
        result += `
            <li id = "${ele.todoId}" class="list-group-item d-flex justify-content-between align-items-center">
                <strong>${ele.todoItem}</strong>
                <div>
                    <i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                    <i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
                </div>
            </li>
        `
    })
    result += `</ul>`
    todocontainer.innerHTML = result;
}

function onAddtodo(eve) {
    eve.preventDefault();
    let obj = {
        todoItem: todoitem.value,
        todoId: Date.now().toString()
    }

    todoform.reset();

    todoarr.push(obj);
    addarrtolocalstorage();

    let li = document.createElement('li');
    li.id = obj.todoId;
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `
                <strong>${obj.todoItem}</strong>
                <div>
                    <i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                    <i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
                </div>
    `

    let ul = document.querySelector('#todocontainer ul');
    ul.prepend(li);

    sweetalert(`The todoitem ${obj.todoItem} id Added Successfully...!`, 'success');
}

//remove
function onRemove(eve) {
    let REMOVE_ID = eve.closest('li').id;
    let getconfirm = confirm('Are you sure do you want to delete this todoitem...!');

    if (getconfirm) {
        let getindex = todoarr.findIndex((ele) => ele.todoId === REMOVE_ID);
        let item = todoarr.splice(getindex, 1);
        addarrtolocalstorage();

        eve.closest('li').remove();

        sweetalert(`The todoitem ${item[0].todoItem} id Remove Successfully...!`, 'error');
    }
}

//edit and update
function onEdit(eve) {
    let EDIT_ID = eve.closest('li').id;
    localStorage.setItem('EDIT_ID', JSON.stringify(EDIT_ID));
    let EDIT_OBJ = todoarr.find((ele) => ele.todoId === EDIT_ID);

    todoitem.value = EDIT_OBJ.todoItem;

    btnAddtodo.classList.add('d-none');
    btnUpdatetodo.classList.remove('d-none');
}

function onUpdatetodo(eve) {
    let EDIT_ID = JSON.parse(localStorage.getItem('EDIT_ID'));
    localStorage.removeItem('EDIT_ID');

    let UPDATED_OBJ = {
        todoItem: todoitem.value,
        todoId: EDIT_ID
    }

    todoform.reset();

    let getindex = todoarr.findIndex((ele) => ele.todoId === EDIT_ID);
    todoarr[getindex] = UPDATED_OBJ;
    addarrtolocalstorage();

    let li = document.getElementById(EDIT_ID).firstElementChild;
    li.innerText = UPDATED_OBJ.todoItem;

    btnAddtodo.classList.remove('d-none');
    btnUpdatetodo.classList.add('d-none');

    sweetalert(`The todoitem ${UPDATED_OBJ.todoItem} id Update Successfully...!`, 'success');
}


createlist(todoarr);
todoform.addEventListener('submit', onAddtodo)
btnUpdatetodo.addEventListener('click', onUpdatetodo)



