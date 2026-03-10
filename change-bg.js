// onload document window using js
window.onload = function(){
    //   pick body element ID
    var image = document.getElementById("content");

    var x = window.matchMedia("(max-width: 1025px)");
    if(x.matches){
      //   Background Images
      var images = [
        'url(../Images/Mobile-Background/pexels-taryn-elliott-3889855.jpg)',
        'url(../Images/Mobile-Background/pexels-alex-azabache-3214958.jpg)',
        'url(../Images/Mobile-Background/pexels-ketut-subiyanto-4429452.jpg)',
        'url(../Images/Mobile-Background/pexels-simon-migaj-885880.jpg)',
      ]
      
    //   change image every after 5 seconds
      var i = 0;
      i = Math.floor(images.length * Math.random());
      image.style.backgroundImage = 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), ' + images[i];
      image.style.backgroundSize = "cover";
      image.style.backgroundRepeat = "no-repeat";
      image.style.backgroundPosition = "center";

    } else {
      