let mode = false;

function toggleBtn() {
    mode = !mode
    let btn =  document.getElementById("toggle");

    if (mode) {
        document.body.style.backgroundColor = "black";
        btn.textContent = "🌞Light Mode"
    } else{
        document.body.style.backgroundColor = "white";
        btn.textContent = "🌙Dark Mode"
    }
}