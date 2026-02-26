document.getElementById('projectForm').addEventListener('submit', function(e){
    e.preventDefault();

    // اختيار الـ toast
    var toast = document.getElementById("toast");

    // إضافة الكلاس لإظهارها
    toast.classList.add("show");

    // إزالة الكلاس بعد 3 ثواني
    setTimeout(function(){
        toast.classList.remove("show");
    }, 3000);
});
