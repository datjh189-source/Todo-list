document.addEventListener('DOMContentLoaded', () =>{
  const inputTodo = document.getElementById("input-todo");
  const btn = document.getElementById("btn");
  const list = document.getElementById("list-todo");
  const removeImg = document.getElementById("adidas");
  const logo = document.querySelector("logo");
  
  
  const remove = () => {
    removeImg.style.display=list.children.length === 0? 'block' : 'none' ;
    logo.style.width = list.children.length > 0 ? '100%' : '50%';
  
  };

  const addTask = (event) => {
    const taskText = inputTodo.value.trim();
    if(!taskText){
      return;
    }
    const li = document.createElement('li');
    li.innerHTML = `
    <input type = "checkbox" class = "checkbox"> 
    <span>${taskText}</span>
    <div class="task-btn">
      <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
      <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
    </div>
    `;
    const checkbox = li.querySelector('.checkbox');
    const editbtn = li.querySelector('.edit-btn');
    editbtn.addEventListener('click', () => {
      if(!checkbox.checked) {
        inputTodo.value = li.querySelector('span').textContent;
      }
    })



    li.querySelector('.delete-btn').addEventListener('click' , () => {
      li.remove();
      remove();
    });


    list.appendChild(li);
    inputTodo.value = '';
    remove();


  };

  btn.addEventListener('click', addTask);
  inputTodo.addEventListener('keypress', (e) => {
    if(e.key === 'Enter'){
      addTask(e);
    }
  });

})

