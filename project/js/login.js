document.getElementById("loginBtn").addEventListener('click', loginAdmin);
function loginAdmin() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    if(email =="huutran0991@gmail.com" && password == "123456") {
        alert("Đăng Nhập Thành Công");
        document.location.href = 'list.html';
    }
    else{
        alert("Tài Khoản hoặc mật khẩu sai");

    }
       return;
  
};
