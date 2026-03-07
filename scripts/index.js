console.log("Welcome");

document.getElementById('signInBtn').addEventListener('click',function(){
    //1. Get the Username 
    const userNameInput = document.getElementById('userNameInput');
    const userName = userNameInput.value;
    console.log(userName);

    // 2. Get the password 
    const passwordInput = document.getElementById('passwordInput');
    const password = passwordInput.value ;
    console.log(password);

    //Verify the username and password
    if(userName == "admin" && password =="admin123"){
        alert("Sign In successful");
        window.location.assign("/homepage.html");
    }
    else{
        return alert("Sign In invalid");
    }


})