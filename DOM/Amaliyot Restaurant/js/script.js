

// XATO BO'LGAN QATOR O'CHIRILDI
// document.activeElement("");

let tabs = document.querySelectorAll(".tabheader__item"),
    tabContents = document.querySelectorAll(".tab_content"),
    tabParent = document.querySelector(".tabheader__items");

// Barcha kontentlarni yashirish
function tabsHeaden() {
    tabContents.forEach((item) => {
        item.style.display = "none";
    });

    tabs.forEach((item) => {
        item.classList.remove("tabheader__item_active");
    });
}

tabsHeaden();



let modelOpen = document.querySelectorAll(".phone"),
    modal = document.querySelector(".modal"),
    modalClose = document.querySelector(".modal__close")


modelOpen.forEach(item =>{
    item.addEventListener("click", ()=>{
        modal.classList.add("show")
        modal.classList.add("anime")
        modal.classList.remove("hide")
        // modalClose.classList.add("show")
        // modalClose.classList.remove("hide")
    })
})


modalClose.addEventListener("click", ()=>{
    modal.classList.remove("show")
    modal.classList.add("hide")
})






// Kerakli tabni ko‘rsatish
function show(index) {
    tabContents[index].style.display = 'flex';
    tabs[index].classList.add("tabheader__item_active");
    tabContents[index].classList.add["anime"]
}

// Default — birinchi tab
show(0);

// Tab bosilganda almashtirish
tabParent.addEventListener("click", (e) => {
    if (e.target.classList.contains("tabheader__item")) {
        tabs.forEach((item, i) => {
            if (e.target === item) {
                tabsHeaden();
                show(i);
            }
        });
    }
});










