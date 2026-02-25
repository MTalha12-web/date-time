//GetNameofToday()
let currenttime = new Date();
console.log("currenttime", currenttime)
console.log("currenttime.getdate", currenttime.getDate())
console.log("currenttime.getmonth", currenttime.getMonth())
console.log("currenttime.getfullyear", currenttime.getFullYear())
console.log("currenttime.gethours", currenttime.getHours())
console.log("current.getminutes", currenttime.getMinutes())
console.log("currenttime.getsecond", currenttime.getSeconds())

function tellTime() {
    let now = new Date();
    let thehr = now.getHours()
    let themin = now.getMinutes()
    let thesec = now.getSeconds()
    output.innerHTML += thehr + ":" + themin + ":" + thesec;
}
function GetNameofToday() {
let rightnow = new Date();
let theday = rightnow.getDate();
let NameofToday = dayNames[theday];
document.getElementById("output").innerHTML = NameofToday;
tellTime()
}

//CalculateDayspassedsinceibom()
function CalculateDayspassedsinceibom() {
    let dob = document.getElementById("inputText").value;
    console.log(dob);
    if (!dob) {
        alert("enter dob");
    }
    let today = new Date();
    console.log(today)
    let borndate = new Date(dob);
    console.log(borndate)
    let msdiff = today.getTime() - borndate.getTime();
    console.log(msdiff)
    let daydiff = msdiff / (1000 * 60 * 60 * 24);
    console.log(daydiff)
    let html = Math.floor(daydiff) + " days";
    document.getElementById("output").innerHTML = html;
    let now = new Date();
    let thehr = now.getHours();
    let themin = now.getMinutes();
    let thesec = now.getSeconds();
    let total = thehr + themin + thesec;
    document.getElementById("output").innerHTML = total;
}


//WhenisyouextBirthday()
function WhenisyouextBirthday() {
    let dob = document.getElementById("inputText").value;
    if(!dob) {
        alert("Enter the num")
    }
     let today = new Date();
     let nextBirthday = new Date(dob);
     let msdiff = nextBirthday.getTime() - today.getTime();
     let daydiff = msdiff / (1000 * 60 * 60 * 24);
     let html = Math.floor(daydiff);
     document.getElementById("output").innerHTML = html;

     let now = new Date();
     let thehr = now.getHours();
     let themin = now.getMinutes();
     let thesec = now.getSeconds();
     let total = thehr + themin + thesec;
     document.getElementById("output").innerHTML = total;

}


//GreetUser()
function GreetUser() {
    let username = prompt("Enter your name");
    let user = "Good Afternoon" + " " + username;
    document.getElementById("output").innerHTML = user;
}


//TellTime1()
function TellTime1() {
    let now = new Date();
    let thehr = now.getHours();
    let themin = now.getHours();
    let thesec = now.getSeconds();
    let total = "<br> You clicked the button" + thehr + ":" + themin + ":" + thesec + ":" + "</br>";
    document.getElementById("output").innerHTML = total;
}


//TellTime2()
function Telltime2() {
    let now = new Date();
    let thehr = now.getHours();
    let themin = now.getHours();
    let thesec = now.getSeconds();
    let total = "<br> You clicked the button" + thehr + ":" + themin + ":" + thesec + ":" + "</br>";
    document.getElementById("output").innerHTML = total;
}


//TellTime3()
function Telltime3() {
    let now = new Date();
    let thehr = now.getHours();
    let themin = now.getHours();
    let thesec = now.getSeconds();
    let total = "<br> You clicked the button" + thehr + ":" + themin + ":" + thesec + ":" + "</br>";
    document.getElementById("output").innerHTML = total;
}

//CalculateTax()
function CalculateTaxbtn() {
    let price = prompt("Enter Price");
    let taxrate = 17;
    let tax = price * taxrate / 100;
    let html = "Tax: " + tax;
    document.getElementById("output").innerHTML = html;
}

//CalculateTotal()
function CalculateTotal() {
    let price = prompt("Enter price");
    let taxrate = 17;
    let tax = price * taxrate / 100;
    let html = "price + tax : " + price + tax;
    document.getElementById("output").innerHTML = html;
}