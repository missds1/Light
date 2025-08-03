const str = prompt().toLowerCase().trim()

const lights = document.querySelectorAll(".light")

if (str === "красный") {
    lights[0].style.background  = "red"
    alert("STOP")
} else if (str === "желтый") {
    lights[1].style.background  = "yellow"
    alert("WAIT")
} else if (str === "зеленый") {
    lights[2].style.background  = "green"
    alert("GO")
} else {
    alert("break")
} 




