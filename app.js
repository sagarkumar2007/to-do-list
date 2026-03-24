let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
    console.log("added");
    let task = document.createElement("li");
    task.innerText = inp.value;

    let delbtn = document.createElement("button");
    delbtn.innerText = "Delete";
    delbtn.classList.add("delete");

    task.appendChild(delbtn);
    ul.appendChild(task);
    inp.value = "";
});

ul.addEventListener("click", function (event) {
    if (event.target.nodeName = "BUTTON") {
        // let listItem = event.target.parentElement;
        // listItem.remove();
        event.target.parentElement.remove();
        console.log("deleted");
    }
});



// let delbtns = document.querySelectorAll(".delete");
// for(delbtn of delbtns) {
//     delbtn.addEventListener("click", function () {
//         let parElm = this.parentElement;
//         console.log("parent elm deleted");
//         parElm.remove();
//     });
// }

