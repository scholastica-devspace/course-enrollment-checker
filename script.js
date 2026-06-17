// Requirements for enrolling in the Web Development Course

// 1. Access to a computer.
// 2. Basic knowledge of HTML and CSS.
// 3. Successful completion of the HSC examination.
// 4. Commitment to completing the course. 


let hasComputer= "yes";
let knowsHTMLCSS= "yes";
let passedHSC= "no";
let committedToCourse= "yes";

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
