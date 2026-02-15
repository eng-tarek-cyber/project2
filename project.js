// اختر الـ navbar
const navbar = document.getElementById("navbar");

// حدث عند التمرير
window.addEventListener("scroll", function() {
    if(window.scrollY > 100){ // لو الصفحة اتحركت أكتر من 100px
        navbar.classList.add("fixed"); // أضف الكلاس fixed
    } else {
        navbar.classList.remove("fixed"); // شيل الكلاس لما ترجع لفوق
    }
});
