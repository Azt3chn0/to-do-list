window.onload = function(){
    const checkbox = document.getElementById("check1");

    const saved = localStorage.getItem("check1");
    if (saved === "true"){
    checkbox.checked = true;
}

checkbox.addEventListener("change", () => {
    localStorage.setItem("check1", checkbox.checked);
});

    const checkbox2 = document.getElementById("check2");

    const saved2 = localStorage.getItem("check2");
    if (saved2 === "true"){
        checkbox2.checked = true;
    }

    checkbox2.addEventListener("change", () => {
        localStorage.setItem("check2", checkbox2.checked);
    });
};