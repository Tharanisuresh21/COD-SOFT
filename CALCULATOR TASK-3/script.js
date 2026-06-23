let display = document.getElementById("display");
let history = document.getElementById("history");

function append(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function erase(){
    display.value = display.value.slice(0,-1);
}

function calculate(){

    try{

        let expression = display.value;
        let result = eval(expression);

        let item = document.createElement("li");
        item.textContent = expression + " = " + result;

        item.onclick = function(){
            display.value = result;
        };

        history.prepend(item);

        display.value = result;

    }

    catch{
        display.value = "Error";
    }
}
document.addEventListener("keydown", function(event){

    const key = event.key;
    if(!isNaN(key) || "+-*/.%",includes(key)){
        append(key);
    }
    else if(key === "Enter"){
        calculate();
    }

    else if(key === "Backspace"){
        erase();
    }

    else if(key === "Escape"){
        clearDisplay();
    }
});
function clearHistory(){
    localStorage.removeItem("history");

    history.innerHTML = "";
}