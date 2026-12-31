const display =
document.querySelector("#count");

const addButton =
document.querySelector("#addButton");

const subtractButton =
document.querySelector("#subtractButton");

const resetButton =
document.querySelector("#resetButton");

addButton.addEventListener("click"
    , addOne);

subtractButton.addEventListener("click"
    , subtractOne);

 resetButton.addEventListener("click"
    , resetCount);

  let count = 0;
  
  function addOne() {
    count++;
    display.textContent = count;
  }

  function subtractOne() {
    count--;
    display.textContent = count;
  }

  function resetCount() {
    count = 0;
    display.textContent = count;
  }

  const nameInput = 
  document.querySelector("#nameInput");

  const preview = 
  document.querySelector("#preview");

  nameInput.addEventListener("input"
    , function() {
        preview.textContent = "Hello, " + nameInput.value + "!";
    });

    const signupForm = 
    document.querySelector("#signupForm");

    const fullName = 
    document.querySelector("#fullName");

    const email = 
    document.querySelector("#email");

    const message = 
    document.querySelector("#message");

    signupForm.addEventListener("submit",
        function(event) {
            event.preventDefault();

            if (fullName.value.trim() === ""
        || !email.value.includes("@")) {
            message.textContent =
    "Please enter a valid name and email.";    
         } else {
            message.textContent = 
            "Sign-up successfull!";
            signupForm.reset();

            setTimeout(function() {
                message.textContent = "";
            }, 3000);
         }
        });