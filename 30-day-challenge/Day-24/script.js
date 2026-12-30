//Select the heading
const heading = 
document.getElementById("heading");

//Select the paragraph
const paragraph =
document.getElementById("paragraph");

//Select the button
const button = 
document.getElementById("changeButton");

console.log(heading);
console.log(paragraph);
console.log(button);

heading.textContent = "I Am Learning DOM Manipulation!";

paragraph.style.color = "blue";
paragraph.style.fontsize = "24px";
paragraph.style.fontweight = "bold";
paragraph.classList.add("highlight")

const image = 
document.getElementById("myImage");

image.setAttribute("src",
    "https://placehold.co/200x150");

    image.setAttribute("alt",
        "My new image");

        const newItem =
        document.createElement("li");

        newItem.textContent = "I created this with Javascript!";

        const myList = 
        document.getElementById("myList");

        myList.appendChild(newItem);

        button.addEventListener("click",
            function () {

                document.body.style.backgroundColor = "Lightblue";
                
                heading.textContent = "I'm Feeling Happy Today!";
            });

            paragraph.classList.remove("highlight");







