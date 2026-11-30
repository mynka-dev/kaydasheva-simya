let photo = 0;
let numOfPhoto = 3;

function change() {
    let elem = document.getElementById("photo");
    photo++;
    elem.src = "./images/photo" + (photo % numOfPhoto + 1) + ".jpg";
}