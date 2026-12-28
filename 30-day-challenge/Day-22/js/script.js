// Arrays
const hobbies = ["Reading", "Sewing",
    "Attending Conferences", "Watching Movies", "Coding"];

    console.log(hobbies[0]);

    console.log(hobbies.length);
    
    hobbies.push("Music");
    console.log(hobbies);
    hobbies.pop();
    console.log(hobbies);
    hobbies[1] = "Dancing";
    console.log(hobbies);
    
    // Loops

    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
    
    //Multiplication Table

    for (let i = 1; i <= 12; i++) {
        console.log(7 + " x" + i + "="
            + (7 * i));
    }

    const myHobbies = ["Reading",
        "Sewing", "Attending Conferences", "Watching Movies", "Coding"];

    // Loops through hobbies

    for (const hobby of myHobbies) {
        console.log("I enjoy" + hobby);
    }

    let countdown = 5

    while (countdown > 0) {
        console.log(countdown);
        countdown--;
    }

    console.log("Go!");
    
    const fruits = ["Apple", "Mango", "Orange",
        "Banana"];

        for (let i = 0; i < fruits.length; 
            i++) {
                console.log(fruits[i]);
                 }

    for (let i = 1; i <= 10; i++) {
        if (i % 2 === 0) {
            console.log(i + "is even");
        } else {
            console.log(i + "is odd");
        }
        
    }

    const numbers = [10, 20, 30, 40,
        50];

        let total = 0;

        for (const number of numbers) {
            total +=number;
        }

        console.log("Total:", total);
        
        const scores = [45, 78, 92, 34,
            88];

            let highest = scores[0];

            for (const score of scores) {
                if (score > highest){
                    highest = score
                }
            }

            console.log("highest score:",
                highest);
            