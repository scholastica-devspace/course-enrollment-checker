// Requirements for enrolling in the Web Development Course

// 1. Access to a computer.
// 2. Basic knowledge of HTML and CSS.
// 3. Successful completion of the HSC examination.
// 4. Commitment to completing the course. 


let hasComputer= prompt("Do you have a computer? (yes/no)");
let knowsHTMLCSS= prompt("Do you know HTML and CSS? (yes/no)");
let passedHSC= prompt("Have you passed HSC? (yes/no)");
let committedToCourse= prompt("Are you committed to completing the course? (yes/no)");

if (hasComputer === "yes"){
    if (knowsHTMLCSS === "yes"){
        if (passedHSC === "yes"){
            if (committedToCourse === "yes"){
            console.log("Eligible for enrollment.");
            }
            else{
                console.log("Course commitment required.")
            }
        }
        else{
            console.log("HSC not completed.")
        }
    }
    else{
        console.log("HTML/CSS knowledge required.")
    }   
}
else{
    console.log("Computer required.")
}
