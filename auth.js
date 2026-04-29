
// Simple auth using localStorage
function signup() {
  const u = document.getElementById('su_user').value;
  const p = document.getElementById('su_pass').value;
  if(!u || !p) return alert("Fill all fields");
  localStorage.setItem(u, p);
  alert("Signup success");
  window.location.href="login.html";
}

function login() {
  const u = document.getElementById('li_user').value;
  const p = document.getElementById('li_pass').value;
  const saved = localStorage.getItem(u);
  if(saved === p){
    localStorage.setItem("currentUser", u);
    alert("Login success");
    window.location.href="index.html";
  } else {
    alert("Invalid credentials");
  }
}

function logout(){
  localStorage.removeItem("currentUser");
  alert("Logged out");
  window.location.href="index.html";
}
