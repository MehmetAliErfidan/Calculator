const numbers = document.querySelectorAll(".numBtn"); 

const display = document.getElementById("display");

const operatorBtn = document.querySelectorAll(".operator-btn");

const calculate = document.getElementById("calculate");

const clear = document.getElementById("clear");

const power = document.getElementById("power");

const erase = document.getElementById("delete");

const sqrt = document.getElementById("sqr-root");

const cbrt = document.getElementById("cube-root");




numbers.forEach(btn => {
  btn.addEventListener("click", () => {
    display.value += btn.innerText;
  });
});

operatorBtn.forEach(btn =>{
    btn.addEventListener("click", () => {
        display.value += btn.innerText;
    });
} );

clear.addEventListener("click", () => {
    display.value = "";
});

erase.addEventListener("click", () => {
    display.value = display.value.slice(0, -1);
}
);

sqrt.addEventListener("click", () => {
    let number = parseFloat(display.value); 
    display.value = Math.sqrt(number);
})

cbrt.addEventListener("click", () => {
    let number = parseFloat(display.value);
    display.value = Math.cbrt(number);
})

power.addEventListener("click", () => {
    let number = parseFloat(display.value);
    display.value = eval(number * number);  
})

calculate.addEventListener("click", () => {
    try {
        display.value = eval(display.value)
    }
    catch{
        display.value = "Hata!"
    }
})






