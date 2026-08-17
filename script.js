// User-defined function
function calculateResult() {

    // Variables and data types
    let marks = [];

    // Iteration statement
    for (let i = 1; i <= 5; i++) {

        let mark = Number(
            document.getElementById("mark" + i).value
        );

        marks.push(mark);
    }

    // Calculate total
    let total = 0;

    for (let i = 0; i < 5; i++) {

        total = total + marks[i];
    }

    // Calculate average
    let average = total / 5;

    // Selection statement
    let grade;

    if (average >= 90) {

        grade = "A+";

    } else if (average >= 80) {

        grade = "A";

    } else if (average >= 70) {

        grade = "B";

    } else if (average >= 60) {

        grade = "C";

    } else if (average >= 50) {

        grade = "D";

    } else {

        grade = "F";
    }

    // Pass / Fail
    let status = "PASS";

    for (let i = 0; i < 5; i++) {

        if (marks[i] < 40) {

            status = "FAIL";

            break;
        }
    }

    // Display result
    let result = document.getElementById("result");

    result.style.display = "block";

    result.innerHTML = `
        <h2>Student Result</h2>

        <p><strong>Total Marks:</strong> ${total}</p>

        <p><strong>Average:</strong> ${average.toFixed(2)}</p>

        <p><strong>Grade:</strong> ${grade}</p>

        <p>
            <strong>Status:</strong>
            <span class="${status === "PASS" ? "pass" : "fail"}">
                ${status}
            </span>
        </p>
    `;
}


// Form submit event
document.getElementById("gradeForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        calculateResult();
    }
);


// Reset result
document.getElementById("gradeForm").addEventListener(
    "reset",
    function() {

        document.getElementById("result").style.display = "none";
    }
);