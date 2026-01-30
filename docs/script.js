const addBtn = document.getElementById("addBtn");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");
const cancelBtn = document.getElementById("cancelBtn");
const form = document.getElementById("todoform");
const textinput = document.getElementById("textinput");
const dateinput = document.getElementById("dateinput");
const list = document.getElementById("list");

// 눌렀을 때 모달 열기.
addBtn.addEventListener('click', function(){
    modal.classList.add('on');
});
// 모달 닫는 2가지.
function closeModal() {
    modal.classList.remove('on');
    form.reset();
};

closeBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);

// 일정 추가.
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const text = textinput.value.trim();
    if(!text){
        return;
    }
    const date = dateinput.value;
    const li = document.createElement("li");

    const content = document.createElement("span");
    content.textContent = date ? `[${date}] ${text}` : `[----] ${text}`;
    const delBtn = document.createElement("button");
    delBtn.textContent = "삭제";
    delBtn.addEventListener('click', () => {
        li.remove();
    });

    li.append(content);
    li.appendChild(delBtn);

    list.appendChild(li);

    closeModal();
});





