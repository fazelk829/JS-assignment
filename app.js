// Assignment o1

// Chapter 01


// Q1
// alert("hello this is my webpage");

// Q2
// alert("Error! Please Enter A Valid Password");

// Q3
// alert("Welcome To JS Land...\nHappy Coding!");

// Q4
// alert("Welcome To JS Land");
// alert("Happy Coding!nPrevent This Page From Creating Additional Dialogs.");

// Q5
// alert("Hello... I can run JS through my web browser`s console.");
// console.log("Hello... I can run JS through my web browser`s console.");

// Q6
// alert("Existing HTML & CSS Project");

// Q7
// Missing


// Chapter 02


// Q1
// var username = "Fazeel";

// Q3
// var myName = ("Fazeel");
// alert("my name is "+""+myName);

// Q4
// var myName = ("Fazeel");
// var age = ("15 Years old");
// var app = ("Certified Mobile Application Deverlopment");

// alert(myName);
// alert(age);
// alert(app);

// Q5
// alert("Pizza\nPizz\nPiz\nPi\nP");

// Q6
// var email = ("My email address is fazelk829@gmail.com");
// alert(email);

// Q7
// var book = ("I am trying to learn from the book A Smarter way to learn Javascript");
// alert(book);

// Q8
// document.write("Yah! I can write HTML content through Javascript");


// Chapter 03


// Q1
// var age = ("I am 15 years old");
// alert(age);

// Q2
// var visted =+prompt( "How mamy times to visit this site");
// alert ( "you have visited this site"+ " " + visted +" "+ "time");

// Q3
// var birthyear = +prompt("Enter Your Date of Birth");
// document.write("My Birth Year is", +birthyear+"<br>Data type of my declared variable is number")

// Q4
// var visitorName = prompt ("Enter your name");
// var producTitle = prompt ("Enter your product");
// var order = +prompt ("Order now in digits");
// var clothingStore = prompt ("Enter store name");
// document.write (visitorName + producTitle + order + clothingStore);


// Chapter 04


// Q1
// var a = 1, b = 2, c = 3, d = 4;
// alert(a + b + c + d);

// Q2
// 5 legal names
// var userName = "fazeel";
// var _name = "fazeel";
// var $name = "fazeel";
// var full_name = "fazeel";
// alert(userName + _name + $name + full_name);

// 5 Illegal names
// var @name ="fazeel";
// var 1name = "fazeel";
// var first-name ="fazeel";
// var var ="fazeel";
// var first name = "fazeel";
// alert(@name + 1name + first-name + var + first name);

// Q3
// document.write("<h1>Rules For Naming JS Variables</h1><br><br>Variable names can only contain______,_____,_____and_____. For example <b>$ my_1st variable.</b><br>Variables must begin with a _____, _____ or _____. For example <b>$ name, _name or name</b>Variable names are case ________.<br>Variable names should not be JS ______.");


// Chapter 05

// Q1
// var num1 = 3;
// var num2 = 5;
// var sum = num1 + num2;
// document.write("Sum of " + num1 + " and " + num2 + " is " + sum);

// Q2
// var num1 = 3;
// var num2 = 5;
// var subtraction = num1 - num2;
// var multiplication = num1 * num2;
// var division = num1 / num2;
// var modulus = num1 % num2;
// document.write("Subtraction of " + num1 + " and " + num2 + " is " + subtraction + "<br>");
// document.write("Multiplication of " + num1 + " and " + num2 + " is " + multiplication + "<br>");
// document.write("Division of " + num1 + " and " + num2 + " is " + division + "<br>");
// document.write("Modulus of " + num1 + " and " + num2 + " is " + modulus + "<br>");

// Q3
//  var value;
//  document.write("Value after variable declaration is: " + value + "<br>");

//  value = 5;
//  document.write("Initial value: " + value + "<br>");
        
//  value++;
//  document.write("Value after increment is: " + value + "<br>");

//  value = value + 7;
//  document.write("Value after addition is: " + value + "<br>");
 
//  value--;
//  document.write("Value after decrement is: " + value + "<br>");
 
//  var remainder = value % 3;
//  document.write("The remainder is: " + remainder);       
 
// 4)
//  var ticketPrice = 600;
//  var totalCost = ticketPrice * 5;

//  document.write("The cost of buying 5 tickets to a movie is " + totalCost + " PKR");
       
// 5)
// var userInput = Number(prompt("Enter a number"));

// document.write(userInput, " x 1 = ", userInput * 1, "<br>",
//     userInput, " x 2 = ", userInput * 2, "<br>",
//     userInput, " x 3 = ", userInput * 3, "<br>",
//     userInput, " x 4 = ", userInput * 4, "<br>",
//     userInput, " x 5 = ", userInput * 5, "<br>",
//     userInput, " x 6 = ", userInput * 6, "<br>",
//     userInput, " x 7 = ", userInput * 7, "<br>",
//     userInput, " x 8 = ", userInput * 8, "<br>",
//     userInput, " x 9 = ", userInput * 9, "<br>",
//     userInput, " x 10 = ", userInput * 10, "<br>"
// );

// 6)
// var celsiusTemp = +prompt("Enter celsius temperature");

// var FahrenheitTemp = +prompt("Enter Fahrenheit temperature");

// var convertF = (celsiusTemp * 9) / 5 + 32;

// var convertC = ((FahrenheitTemp - 32) * 5) / 9;

// document.write("Fahrenheit ", convertF);

// document.write("Celsius ", convertC);

// 7)
//  var product1 = "Shirt";
//  var product2 = "Jeans";
//  var price1 = 1600;  
//  var price2 = 2500;  
//  var quantity1 = +prompt("Enter Your Quentity"); 
//  var quantity2 = +prompt("Enter Your Quentity");  
//  var shippingCharges = 200; 
//  var totalCost = (price1 * quantity1) +(price2 * quantity2) + shippingCharges;


//  document.write("<h1>Receipt</h1>");
//  document.write("Product 1: " + product1 + " (x" + quantity1 + ") = " + (price1 * quantity1) + " PKR<br>");
//  document.write("Product 2: " + product2 + " (x" + quantity2 + ") = " + (price2 * quantity2) + " PKR<br>");
//  document.write("Shipping Charges: " + shippingCharges + " PKR<br><br>");
//  document.write("<strong>Total Cost: " + totalCost + " PKR</strong>");
 
// 8)
// var totalmarks = +prompt("Enter Your Total Marks");
// var marksobtained = +prompt("Enter Your Obtained Mark");
// var percentage = (marksobtained/totalmarks) * 100;

// document.write("Total Marks: " + totalmarks + "<br>");
// document.write("Marks Obtained: " + marksobtained + "<br>");
// document.write("Percentage:" + percentage);

// 9)
// var dollar = (104.80);
// var riyal = (28);
// var convert1 = (dollar*10);
// var convert2 = (riyal*25);
// var totalCost =(convert1 + convert2)

// document.write(
//     "<h1>Currency in PKR</h1> Total currency in PKR:" + totalCost
// )

// 10)
// var num = (9)
// var result = ((num+5)*10)/2;
// document.write(result)

// 11)
// var current_year = +prompt("Enter Your Current year");
// var birth_year = +prompt("Enter Your Birth year");
// var calculate = (current_year - birth_year);

// document.write("<h1>Age Calculater</h1> Current Year:"+current_year+"</br>Birth Year:"+birth_year+"</br>Your Age:"+calculate)

// 12)
// var radius = +prompt("Enter your radious");
// var nn =(3.142);
// var circumference =( 2 * nn * radius);
// var area = ( nn * radius * radius)

// document.write("<h1>The Geomatrizer</h1> Radious of a circule:"+radius +"</br>  Thwe circumference is:"+ circumference+"</br>The area is:"+area
// )

// 13)
// var favoritesnack = prompt("Enter your favorite snack");
// var currentage = +prompt("Enter your current age");
// var maxage = +prompt("Enter your maximum age");
// var ammountperday = +prompt("Enter your ammount per day");
// var totalsnack =(maxage - currentage) * 365 *ammountperday ;
// document.write("<h1>The Life Time Supply Calculater</h1> Favorite Snack:"+favoritesnack+"</br>Current Age:"+currentage+"</br>Estimated masimum Age:"+maxage+"</br>Ammount of snack per day:"+ammountperday+ "</br>Totalcoast"+totalsnack)

// CHAPTER NO SIX TO NINE 

// 1)
//  var a = 10;

// document.write("<h1>Result</h1>:<br>");
// document.write("The value of a is: " + a + "<br><br>");

// document.write("The value of ++a is: " + (++a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a++ is: " + (a++) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of --a is: " + (--a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a-- is: " + (a--) + "<br>");
// document.write("Now the value of a is: " + a + "<br>");

// 2)
// var a = 2, b = 1;
// var result = --a - --b + ++b + b--;
// document.write(result)

// 3)
// var username = prompt("Enter Your Name:");
// alert("Hello " + userName + "Welcome to my website.");

// 4)

//   var number = prompt("Enter a Number :", 5);

//  if (number === "" || number === null) {
//             number = 5; 
//         }

//  document.write("<h2> Table of " + number + "</h2>");
//  for (var t = 1; t <= 10; t++) {
// document.write(number + " x " + t + " = " + (number * t) + "<br>")}

// 5)
//  var subject1 = prompt("Enter first subject name:");
//  var subject3 = prompt("Enter third subject name:");
//  var subject2 = prompt("Enter second subject name:");
//  var totalMarks = 100;
//  var obtained1 = +prompt("Enter obtained marks for " + subject1 + ":");
//  var obtained2 = +prompt("Enter obtained marks for " + subject2 + ":");
//  var obtained3 = +prompt("Enter obtained marks for " + subject3 + ":");
//  var totalObtained = obtained1 + obtained2 + obtained3;
//  var percentage = (totalObtained / (totalMarks * 3)) * 100;

 
//  document.write("<h1>Marks Sheet</h1>");
//  document.write("<table border='1' cellpadding='5'>");
//  document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th></tr>");
//  document.write("<tr><td>" + subject1 + "</td><td>" + totalMarks + "</td><td>" + obtained1 + "</td></tr>");
//  document.write("<tr><td>" + subject2 + "</td><td>" + totalMarks + "</td><td>" + obtained2 + "</td></tr>");
//  document.write("<tr><td>" + subject3 + "</td><td>" + totalMarks + "</td><td>" + obtained3 + "</td></tr>");
//  document.write("</table>");
//  document.write("<br><b>Total Obtained Marks: </b>" + totalObtained);
//  document.write("<br><b>Percentage: </b>" + percentage.toFixed(2) + "%");

