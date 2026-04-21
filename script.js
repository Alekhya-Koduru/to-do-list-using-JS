let form=document.getElementById("form")
const allTask = []
const validateForm = (event) => {

    event.preventDefault()
    let display=document.getElementById("display");
    let userinput = event.target.ui;
    // display.innerHTML="hello"
    // allTask.forEach((task)=> {
    //     console.log(task);
    // });
    allTask.push(userinput.value);
    display.innerHTML=""
    display.innerHTML +=allTask.map((task) => 
 `<li> ${task} <button> delete </button> </li>`);
    userinput.value = "";
};
 form.addEventListener('submit',validateForm)