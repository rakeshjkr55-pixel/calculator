# Ex.No:06 JavaScript Calculator
## Date:09/12/2026
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
git init

git add .

git commit -m "Calculator project"

git branch -M main

git remote add origin https://github.com/rakeshjkr55-pixel/calculator.git

git push -u origin main

git add .

git commit -m "Update calculator project"

git push origin main



<!DOCTYPE html>
<html>
    
<head>
    
    <title>Student Marks Calculator</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    
    <div class="container">
        <h1>Student Marks Calculator</h1>

        <input type="text" id="name" placeholder="Enter Student Name">
        <input type="number" id="m1" placeholder="Subject 1 Marks">
        <input type="number" id="m2" placeholder="Subject 2 Marks">
        <input type="number" id="m3" placeholder="Subject 3 Marks">

        <button onclick="calculate()">Calculate</button>

        <h3 id="result"></h3>
    </div>

    <script src="script.js"></script>
</body>

</html>




body {

    font-family: Arial;
    background: linear-gradient(120deg, #2193b0, #6dd5ed);
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

.container {

    background: white;
    padding: 30px;
    border-radius: 15px;
    width: 320px;
    text-align: center;
}

input {

    width: 90%;
    padding: 12px;
    margin: 8px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

button {

    background: #2193b0;
    color: white;
    padding: 12px 25px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

button:hover {

    background: #176b80;
}


h3 {

    color: #176b80;
}


function calculate() {

    let name = document.getElementById("name").value;
    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);

    if (name.trim() === "" ||
        document.getElementById("m1").value === "" ||
        document.getElementById("m2").value === "" ||
        document.getElementById("m3").value === "" ||
        [m1, m2, m3].some(m => !Number.isFinite(m) || m < 0 || m > 100)) {
        alert("Enter valid details and marks between 0 and 100");
        return;
    }

    let total = m1 + m2 + m3;
    let average = total / 3;
    let grade = average >= 90 ? "A" :
                average >= 75 ? "B" :
                average >= 50 ? "C" : "Fail";

    document.getElementById("result").innerHTML =
        "Student: " + name +
        "<br>Total: " + total +
        "<br>Average: " + average.toFixed(2) +
        "<br>Grade: " + grade;
}




## OUTPUT
<img width="1917" height="957" alt="Screenshot 2026-12-09 212249" src="https://github.com/user-attachments/assets/481fb2e2-d972-43d6-9eba-89eee25bac3f" />



## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
