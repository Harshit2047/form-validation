 let students=JSON.parse(localStorage.getItem("student")) || [];


document.querySelector(".js-view").addEventListener("click", () => {
    window.location.href = "index.html";
});
function renderView(){
    const tableElement=document.querySelector(".js-tbody");
    tableElement.innerHTML='';
    if(students.length===0) return;
    students.forEach((studentObj)=>{
        tableElement.innerHTML+=`
            <tr>
                <td>${studentObj.rollNumber}</td>
                <td>${studentObj.name}</td>
                <td>${studentObj.date}</td>
                <td>${studentObj.score}</td>
            </tr>
        `
    });
}
renderView();
