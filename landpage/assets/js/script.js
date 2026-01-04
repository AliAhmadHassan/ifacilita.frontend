window.onscroll = function() {scroolFunction()};

function scroolFunction() {
    if (document.body.scrollTop > (screen.availHeight-100)  || document.documentElement.scrollTop > (screen.availHeight-100) ) {
        document.getElementById("divMenu").className = "menu fixed";
    } else {
        document.getElementById("divMenu").className = "menu default";
    }
}


function comoFunciona_over(element, indice){
    element.className = "item activated"
    document.querySelector(".como-funciona .como-funciona-image").className = "como-funciona-image image-" + indice;

}

 function comoFunciona_out(element, indice){
    element.className = "item"
    //document.querySelector(".como-funciona .como-funciona-image").innerHTML = "<img src='assets/image/Group 858.png'/>"
} 