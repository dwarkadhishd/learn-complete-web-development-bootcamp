// 1. `$` is jQuery's short nickname for `document.querySelectorAll()`.
//    - Plain JS:  document.querySelectorAll("h1")
//    - jQuery:    $("h1")  --> selects ALL <h1> tags on the page at once!

// 2. `.css("property", "value")` changes the CSS style of everything selected.
//    - 2 values inside = SET/CHANGE the style:  $("h1").css("color", "red");
//    - 1 value inside  = READ/CHECK the style:   $("h1").css("color");
$("h1").css("color", "red");


//  WHAT IT DOES:
//  Instead of writing CSS inside JS, you keep your styles in
//  style.css and just turn those classes ON or OFF with jQuery.
//
//  COMMANDS:
//  - .addClass("name")     --> Turns ON a CSS class
//  - .removeClass("name")  --> Turns OFF a CSS class
//  - .toggleClass("name")  --> Switches it ON if off, OFF if on

$("h2").addClass("big-title"); // Adds class="big-title" to all <h2> tags
$("h2").removeClass("big-title"); // Removes class="big-title" from all <h2> tags


// Bonus — adding two classes at once (separate with a space):
$("h2").addClass("big-title margin-50");

// this will check that it has a perticular class or not in that element
$("h2").hasClass("margin-50");

$(".one").text("Hello"); // changes every thing inside " "
$(".three").text("<i>Dwarka</i>") // doesn't appy style
$(".two").html("<i>Dwarka</i>"); // changes only text and apply style


$("a").attr("href"); //gives which attribute is applied on 'a' 
$("a").attr("href", "https://github.com/dwarkadhishd");// apply new attribute

$("h2").attr("class"); // tells which classes are applied on 'h2'


//=================
// Event Listeners
//=================
// ones you click on this 'h2' so it will change color
$("h2").click(function() {
    $("h2").css("color", "purple");
});


//=========================
// Event Listeners for all
//=========================
// normal javascript
for (var i = 0; i<5; i++){
    document.querySelectorAll("button")[i].addEventListener("click",function(){
        document.querySelector("h2").style.color = "blue";
    });
}

// jquery

$("button").click(function(){
    $("h2").css("color", "blue");
});

// key down - when ever you press key it will change and detect 
$(document).keydown(function(event){
    $("h1").html(event.key);
});