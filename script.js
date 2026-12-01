//   Question 1 
        alert("Welcome to our website visitor!");

        //  Question 2 
        alert("Error! Please enter a valid password.");

        //  Question 3 
       alert("Welcome to JS Land Happy Coding!");

        //  Question 4
        alert("Welcome to JS Land");
        alert("Happy Coding!Prevent this page from creating additional dialogs.");

    
        //  Question 5 
 console.log("Hello I can run JS through my web browser's console");
//  chpter2
// Q1: 
var username;
        console.log(username);

// Q2:
var myName = "Affan Siddiqui";
console.log(myName)     ;


// Q3: 
var message = "Hello     World";
alert(message);
console.log(message);


// Q4: 
var studentName = "Abdullah";
console.log(studentName);

var studentAge = "16 years old";
console.log(studentAge);

var studentCourse = "web Application Development";
console.log(studentCourse);

alert(studentName);
alert(studentAge);
alert(studentCourse);

// Q5: 
var email = "smit@gmail.com";
alert("My email address is " + email);



console.log(email);

// Q6:
var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the Book " + book);
console.log(book);
// chpter3

var age = 16;
alert("I am " + age + " years old.");
console.log(age);

// Question 2:
var numVisits = 14;
alert(
    "You have visited this site " + numVisits + " times");
console.log(numVisits);


// Question 3: 



var birthYear = 2010;
alert("My birth year is " + birthYear + "");
alert(
    "Data type of my declared variable is " + typeof birthYear + "");
console.log(birthYear);

// Question 4: 

var visitorName = "Abdullah";
var productTitle = "T-shirt";
var quantity = 5;
alert(
    visitorName + " ordered " + quantity + " " +
    productTitle + "(s) on XYZ Clothing store"
);
//  cpter4
  // Question 1:
var firstName, lastName, age;
console.log("Question 1:");
console.log("Three variables declared in one statement:");
console.log("firstName, lastName, age");

// Question 2:
console.log(" ");
console.log("Question 2:");

console.log("Five legal variable names:");
console.log("myName");
console.log("user_age");
console.log("$price");
console.log("_score");
console.log("myVariable1");

console.log(" ");
console.log("Five illegal variable names:");
console.log("1name");
console.log("my-name");
console.log("first name");
console.log("@price");
console.log("var");

// Question 3: 

console.log(" ");
console.log("Question 3:");

console.log("Rules for naming JS variables");

console.log(
    "Variable names can only contain letters, numbers, " +
    "dollar signs ($), and underscores (_)."
);
console.log("For example: $my_1stVariable");

console.log(
    "Variable names must begin with a letter, dollar sign ($), " +
    "or underscore (_)."
);
console.log("For example: $name, _name, or name");

console.log("Variable names are case sensitive.");

console.log("Variable names should not be JavaScript keywords.");
// chpter5
 // Q1: Addition
console.log("QUESTION 1: ADDITION");
var num1 = 10;
var num2 = 5;
var sum = num1 + num2;
console.log("Sum: " + sum);

// Q2: 
console.log("QUESTION 2: ARITHMETIC OPERATIONS");

var subtraction = num1 - num2;
var multiplication = num1 * num2;
var division = num1 / num2;
var modulus = num1 % num2;

console.log("Subtraction: " + subtraction);
console.log("Multiplication: " + multiplication);
console.log("Division: " + division);
console.log("Modulus: " + modulus);

// Q3: 
console.log("QUESTION 3: VARIABLE OPERATIONS");

var value;

console.log("Value after variable declaration is: " + value);

value = 5;
console.log("Initial value: " + value);

value++;
console.log("Value after increment is: " + value);

value = value + 7;
console.log("Value after addition is: " + value);

value--;
console.log("Value after decrement is: " + value);

var remainder = value % 3;
console.log("The remainder is: " + remainder);

// Q4: 
console.log("QUESTION 4: MOVIE TICKETS");

var ticketPrice = 600;
var numberOfTickets = 5;
var totalTicketCost = ticketPrice * numberOfTickets;

console.log("Price of one ticket: " + ticketPrice + " PKR");
console.log("Number of tickets: " + numberOfTickets);
console.log("Total cost: " + totalTicketCost + " PKR");





// Q5: 
console.log("QUESTION 5: MULTIPLICATION TABLE");

var tableNumber = 4;

for (var i = 1; i <= 10; i++) {
    console.log(tableNumber + " x " + i + " = " + (  tableNumber * i));
}

// Q6: 
console.log("QUESTION 6: TEMPERATURE CONVERTER");

var celsius = 25;
var fahrenheit = (celsius * 9 / 5) + 32;

console.log(celsius + "°C is " + fahrenheit + "°F");

var fahrenheitTemp = 77;
var celsiusTemp = (fahrenheitTemp - 32) * 5 / 9;

console.log(fahrenheitTemp + "°F is " + celsiusTemp + "  °C");


// Q7: 
console.log("QUESTION 7: SHOPPING CART");

var item1Price =  500;
var item2Price =  800;
var item1Quantity =   2;
var item2Quantity = 1;
var shippingCharges =  200;
var totalCost =
    (item1Price * item1Quantity) +
    (item2Price * item2Quantity) +
    shippingCharges;

console.log("Price of item 1: " + item1Price + " PKR ");
console.log("Quantity of item 1: " + item1Quantity);
console.log("Price of item 2: " + item2Price + " PKR");
console.log("Quantity of item 2: " + item2Quantity);
console.log("Shipping charges: " + shippingCharges + " PKR");
console.log("Total cost: " + totalCost + " PKR");


// Q8: 
console.log("QUESTION 8: MARKS PERCENTAGE");
var totalMarks = 550;
var marksObtained = 420;
var percentage = (marksObtained / totalMarks) * 100;

console.log("Total marks: " + totalMarks);
console.log("Marks obtained: " + marksObtained);
console.log("Percentage: " + percentage + "%");

// Q9:
console.log("QUESTION 9: CURRENCY CONVERSION");
var totalRupees = (10 * 104.80) + (25 * 28);
console.log("Total currency in PKR: " + totalRupees);

// Q10: 
console.log("QUESTION 10: ARITHMETIC EXPRESSION");
var number = 5;
var result = ((number + 5) * 10) / 2;

console.log("Result: " + result);

// Q11: 
console.log("QUESTION 11: AGE CALCULATOR");

var currentYear = 2026;
var birthYear = 2008;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;

console.log("They are either " + age1 + " or " + age2 + " years old");

// Q12: 



console.log("QUESTION 12: THE GEOMETRIZER");

var radius = 5;
var circumference = 2 * 3.142 * radius;
var area = 3.142 * radius * radius;

console.log("Radius: " + radius);
console.log("The circumference is " + circumference);
console.log("The area is " + area);

// Q13: 
console.log("QUESTION 13: LIFETIME SUPPLY CALCULATOR");




var favoriteSnack = "Chips";
var currentAge = 17;
var maximumAge = 70;
var amountPerDay = 2;
var yearsRemaining = maximumAge - currentAge;
var totalSnacks = yearsRemaining * 365 * amountPerDay;

console.log(
    "You will need " + totalSnacks +
    " " + favoriteSnack +
    " to last you until the ripe old age of " + maximumAge
);
// cpter6to9
 // Q1: 
var num = 10;
var result = (num + 5) * 10 / 2;
console.log(result);

// Q2: 
var a = 2, b = 1;
var result = --a - --b + ++b + b--;

console.log("a = " + a);
console.log("b = " + b);
console.log("result = " + result);

// Q3:
var name = prompt("Enter your name");
alert("Hello " + name);

// Q5: 
var number = prompt("Enter a number");
if (number == "") {
    number = 5;
}

console.log(number + " x 1 = " + number * 1);
console.log(number + " x 2 = " + number * 2);
console.log(number + " x 3 = " + number * 3);
console.log(number + " x 4 = " + number * 4);
console.log(number + " x 5 = " + number * 5);
console.log(number + " x 6 = " + number * 6);
console.log(number + " x 7 = " + number * 7);
console.log(number + " x 8 = " + number * 8);
console.log(number + " x 9 = " + number * 9);
console.log(number + " x 10 = " + number * 10);

// Q6: 
var subject1 = prompt("Enter first subject");
var subject2 = prompt("Enter second subject");
var subject3 = prompt("Enter third subject");
var subject4 = prompt("Enter fourth subject");
var subject5 = prompt("Enter fifth subject");
var subject6 = prompt("Enter sixth subject");
var subject7 = prompt("Enter seventh subject");
var marks1 = prompt("Enter marks for " + subject1);
var marks2 = prompt("Enter marks for " + subject2);
var marks3 = prompt("Enter marks for " + subject3);
var marks4 = prompt("Enter marks for " + subject4);
var marks5 = prompt("Enter marks for " + subject5);
var marks6 = prompt("Enter marks for " + subject6);
var marks7 = prompt("Enter marks for " + subject7);

var totalMarks = 550;
var obtainedMarks = marks1 + marks2 + marks3 + marks4 + marks5 + marks6 + marks7;
var percentage = obtainedMarks / totalMarks * 100;

console.log(subject1 + " " + marks1);
console.log(subject2 + " " + marks2);
console.log(subject3 + " " + marks3);
console.log(subject4 + " " + marks4);
console.log(subject5 + " " + marks5);
console.log(subject6 + " " + marks6);
console.log(subject7 + " " + marks7);
console.log("Total Marks: " + totalMarks);
console.log("Obtained Marks: " + obtainedMarks);
console.log("Percentage: " + percentage + "%");
// cpter9to11
// Q1: 
var city = prompt("Enter your city name:");
if (city === "Karachi") {
  console.log("Welcome to city of lights");
}

// Q2: 
var gender = prompt("Enter your gender (male/female):");
if (gender === "male") {
  console.log("Good Morning Sir");
} else if (gender === "female") {
  console.log("Good Morning Ma'am");
}

// Q3: 
var color = prompt("Enter signal color (red/yellow/green):");
if (color === "red") {
  console.log("Must Stop");
} else if (color === "yellow") {
  console.log("Ready to move");
} else if (color === "green") {
  console.log("Move now");
}

// Q4: 
var fuel = (prompt("Enter remaining fuel in litres:"));
if (fuel < 0.25) {
  console.log("Please refill the fuel in your car");
}

// Q5: 
var a = 4;
if (++a === 5) {
  console.log("given condition for variable a is true");
}

var b = 82;
if (b++ === 83) {
  console.log("given condition for variable b is true");
}

var c = 12;
if (c++ === 13) {
  console.log("condition 1 is true");
}
if (c === 13) {
  console.log("condition 2 is true");
}
if (++c < 14) {
  console.log("condition 3 is true");
}
if (c === 14) {
  console.log("condition 4 is true");
}

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
  console.log("The cost equals");
}
if (true) {
  console.log("True");
}
if (false) {
  console.log("False");
}
if ("car" < "cat") {
  console.log("car is smaller than cat");
}

// Q6: 
var sub1 = (prompt("Enter marks of subject 1:"));
var sub2 = (prompt("Enter marks of subject 2:"));
var sub3 = (prompt("Enter marks of subject 3:"));
var totalMarks = (prompt("Enter total marks:"));

var obtained = sub1 + sub2 + sub3;
var percentage = Math.round((obtained / totalMarks) * 100);
var grade;
var remarks;

if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (percentage >= 70) {
  grade = "A";
  remarks = "Good";
} else if (percentage >= 60) {
  grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}

console.log("Marks Sheet");
console.log("Total marks : " + totalMarks);
console.log("Marks obtained : " + obtained);
console.log("Percentage : " + percentage + "%");
console.log("Grade : " + grade);
console.log("Remarks : " + remarks);

// Q7: 
var secret = 7;
var guess = (prompt("Guess the secret number (1 to 10):"));
if (guess === secret) {
  console.log("Bingo! Correct answer");
} else if (guess + 1 === secret) {
  console.log("Close enough to the correct answer");
}

// Q8: 
var num1 = (prompt("Enter a number to check divisibility by 3:"));
if (num1 % 3 === 0) {
  console.log(num1 + " is divisible by 3");
}

// Q9: 
var num2 = (prompt("Enter a number to check even or odd:"));
if (num2 % 2 === 0) {
  console.log(num2 + " is an even number");
} else {
  console.log(num2 + " is an odd number");
}

// Q10: 
var x = (prompt("Enter the temperature:"));
if (t > 40) {
  console.log("It is too hot outside.");
} else if (t > 30) {
  console.log("The Weather today is Normal.");
} else if (t > 20) {
  console.log("Today's Weather is cool.");
} else if (t > 10) {
  console.log("OMG! Today's weather is so Cool.");
}

// Q11: 
var n1 = prompt("Enter first number:");
var n2 = prompt("Enter second number:");
var x = prompt("Enter operation (+, -, *, /, %):");

if (op === "+") {
  console.log("Result: " + (n1 + n2));
} else if (op === "-") {
  console.log("Result: " + (n1 - n2));
} else if (op === "*") {
  console.log("Result: " + (n1 * n2));
} else if (op === "/") {
  console.log("Result: " + (n1 / n2));
} else if (op === "%") {
  console.log("Result: " + (n1 % n2));
} else {
  console.log("Invalid operation");
}
// capter12t0 16
// Q1: Number, uppercase letter or lowercase letter
var ch = prompt("Enter a single character (number or letter):");
var code = ch.charCodeAt(0);

if (code >= 48 && code <= 57) {
  console.log(ch + " is a number");
} else if (code >= 65 && code <= 90) {
  console.log(ch + " is an uppercase letter");
} else if (code >= 97 && code <= 122) {
  console.log(ch + " is a lowercase letter");
} else {
  console.log(ch + " is a special character");
}

// Q2: Larger of two integers
var x = Number(prompt("Enter first integer:"));
var y = Number(prompt("Enter second integer:"));

if (x > y) {
  console.log(x + " is larger");
} else if (y > x) {
  console.log(y + " is larger");
} else {
  console.log("Both integers are equal");
}

// Q3: Positive, negative or zero
var num = Number(prompt("Enter a number:"));

if (num > 0) {
  console.log(num + " is positive");
} else if (num < 0) {
  console.log(num + " is negative");
} else {
  console.log("The number is zero");
}

// Q4: Vowel or not
var letter = prompt("Enter a single character:").toLowerCase();

if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u") {
  console.log(true);
} else {
  console.log(false);
}

// Q5: Password check
var correctPassword = "pakistan123";
var userPassword = prompt("Enter your password:");

if (userPassword === "" || userPassword === null) {
  console.log("Please enter your password");
} else if (userPassword === correctPassword) {
  console.log("Correct! The password you entered matches the original password");
} else {
  console.log("Incorrect password");
}

// Q6: Fixed if/else
var greeting;
var hour = 13;

if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}
console.log(greeting);

// Q7: Time in 24 hour format
var time = Number(prompt("Enter time in 24 hour format (e.g. 1900):"));

if (time >= 0 && time < 1200) {
  console.log("Good morning!");
} else if (time >= 1200 && time < 1700) {
  console.log("Good afternoon!");
} else if (time >= 1700 && time < 2100) {
  console.log("Good evening!");
} else if (time >= 2100 && time <= 2359) {
  console.log("Good night!");
} else {
  console.log("Invalid time");
}
// 17to20
 // Q1: 
        var multi = [[], []];
        console.log("Q1:");
        console.log(multi);

        // Q2: 
        var matrix = [
            [0, 1, 2, 3],
            [1, 0, 1, 2],
            [2, 1, 0, 1]
        ];
        console.log("Q2:");
        console.log(matrix[0] + "");
        console.log(matrix[1] + "");
        console.log(matrix[2] + "");

        // Q3: 
        console.log("Q3:");
        for (var i = 1; i <= 10; i++) {
            console.log(i);
        }

        // Q4: 
        var tableNum = Number(prompt("Enter a number to show its multiplication table"));
        var tableLength = Number(prompt("Enter length multiplication table"));
        console.log("Q4:");
        console.log("Multiplication table of " + tableNum);
        console.log("Length " + tableLength);
        for (var i = 1; i <= tableLength; i++) {
            console.log(tableNum + " x " + i + " = " + tableNum * i);
        }

        // Q5: 
        var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
        console.log("Q5:");
        for (var i = 0; i < fruits.length; i++) {
            console.log(fruits[i]);
        }
        for (var i = 0; i < fruits.length; i++) {
            console.log("Element at index " + i + " is " + fruits[i]);
        }

        // Q6: 
        console.log("Q6:");

        var text = "";
        for (var i = 1; i <= 15; i++) {
            text = text + i + ", ";
        }
        console.log("Counting: " + text);

        text = "";
        for (var i = 10; i >= 1; i--) {
            text = text + i + ", ";
        }
        console.log("Reverse counting: " + text);

        text = "";
        for (var i = 0; i <= 20; i = i + 2) {
            text = text + i + ", ";
        }
        console.log("Even: " + text);

        text = "";
        for (var i = 1; i <= 19; i = i + 2) {
            text = text + i + ", ";
        }
        console.log("Odd: " + text);

        text = "";
        for (var i = 2; i <= 20; i = i + 2) {
            text = text + i + "k, ";
        }
        console.log("Series: " + text);

        // Q7: 
        var A = ["cake", "apple pie", "cookie", "chips", "patties"];
        var order = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
        var found = false;
        console.log("Q7:");
        for (var i = 0; i < A.length; i++) {
            if (order === A[i]) {
                found = true;
                console.log(order + " is available at index " + i + " in our bakery");
                break;
            }
        }
        if (found === false) {
            console.log("We are sorry. " + order + " is not available in our bakery");
        }

        // Q8: 
        var nums = [24, 53, 78, 91, 12];
        var largest = nums[0];
        for (var i = 1; i < nums.length; i++) {
            if (nums[i] > largest) {
                largest = nums[i];
            }
        }
        console.log("Q8:");
        console.log("Array items: " + nums);
        console.log("The largest number is " + largest);

        // Q9: 
        var smallest = nums[0];
        for (var i = 1; i < nums.length; i++) {
            if (nums[i] < smallest) {
                smallest = nums[i];
            }
        }
        console.log("Q9:");
        console.log("Array items: " + nums);
        console.log("The smallest number is " + smallest);

        // Q10: 
        text = "";
        for (var i = 5; i <= 100; i = i + 5) {
            text = text + i + ", ";
        }
        console.log("Q10:");
        console.log(text);
