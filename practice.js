var woman = confirm("Are you a woman?")

if(woman){
    let name = prompt("What is your name?");
    document.write("Hello lady " + name);
} else {
    let name = prompt("What is your name?");
    document.write("Hello sir " + name);
}
