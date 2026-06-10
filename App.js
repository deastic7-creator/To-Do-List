const inputName = document.getElementById("input")
const buttonName = document.getElementById("btn")
const ulName = document.getElementById("ul")


buttonName.addEventListener("click", clickBtn)

function clickBtn() {
    const input = inputName.value.trim()
    console.log(input);
    if (!input) {
        alert("Vazifa kiritilmadi !!")
        return;
    }
    const li = document.createElement("p")
    const span = document.createElement("span")
    span.innerText = input;
    inputName.value = '';
    const button = document.createElement("button")
    button.innerText = "Ochirish"

    li.append(span)
    li.append(button)
    ulName.append(li)
    button.classList.add("delete-btn")
    button.addEventListener("click", () => {
        li.remove()
    })


}


