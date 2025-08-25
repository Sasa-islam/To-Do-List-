function add() {
   let task_input = document.getElementById("tasks").value.trim();

   if (task_input === "") {
       alert("no valul")
       return;
   }


   let li = document.createElement("li");

   li.innerText = task_input;

   li.innerHTML = `<span>${task_input}</span>
   <button onclick="finish(this)">Finish</button>
               <button onclick="this.parentElement.remove()">Remove</button>`;


   document.getElementById("ul").appendChild(li);

   document.getElementById("tasks").value = ""


}

function finish(element) {
   element.innerHTML = "✔️";
   element.disabled = true;

}