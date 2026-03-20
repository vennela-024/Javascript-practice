// var a = "30";
// var b = 20;
// var z = parseInt(a);
// var y = String(b);
// document.write(typeof z + "<br>");
// document.write(typeof y);


let name = prompt("What is your name?");
let Marks = prompt("What are your marks?");

switch(true) {
    case Marks >= 90 && Marks <= 100:
        result = "Hey you are the topper";
    break;

    case Marks >= 80 && Marks < 90:
        result = "Hey you are runner up";
    break;

    default:
        result = "Hey you should score more bro";
}

    document.write("Hello " + name + " your result is " + result );