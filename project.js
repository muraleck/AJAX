let formtag = document.getElementById("formtag");
let inputtag = document.getElementById("myname");
let datadisplay = document.getElementById("datadisplay");

formtag.addEventListener("submit", function crud(e) {
    e.preventDefault();

    // Create a container div
    let newdivcreate = document.createElement("div");
    datadisplay.appendChild(newdivcreate); // fixed spelling

    // Create input field with submitted name
    let inputtagcreate = document.createElement("input");
    inputtagcreate.value = inputtag.value;
    inputtagcreate.setAttribute("readonly", "readonly");
    newdivcreate.appendChild(inputtagcreate); // fixed spelling

    // Create Edit button
    let editbutton = document.createElement("button");
    editbutton.innerText = 'Edit';
    newdivcreate.appendChild(editbutton);

    // Add edit functionality
    editbutton.addEventListener("click", function editfunction() {
        inputtagcreate.removeAttribute("readonly");
    });

    
});