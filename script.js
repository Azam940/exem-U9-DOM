const p = document.querySelector(".hi")
const btn = document.querySelector(".btn")
const ul = document.querySelector("ul")

btn.addEventListener("click", () => {
    p.textContent = "Salom!"
    const matn = prompt("Yangi element matnini kiriting:")
    if (matn) {
        const li = document.createElement("li")
        li.textContent = matn
        ul.appendChild(li)
    }
})

const textarea = document.getElementById("area")
const pCount = textarea.nextElementSibling

textarea.addEventListener("input", () => {
    pCount.textContent = `Belgilar soni: ${textarea.value.length}`
})

 

const bos = document.querySelectorAll("#bos")
const pi = document.querySelector("#p")


bos.forEach(b => {
    b.addEventListener("click", () => {
        let current = parseInt(pi.textContent)
        current++;
        pi.textContent = current;
    })
})