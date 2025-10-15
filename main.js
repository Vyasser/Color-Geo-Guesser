const random = document.getElementById("random");
const wheel = document.getElementById("colorWheel");
const score = document.getElementById("score");
const modal = document.getElementById("modal");
const close = document.getElementById("btn");
const color1 = document.getElementById("color1");
const color2 = document.getElementById("color2");
const porsontag = document.getElementById("porsontag");
const porsontag2 = document.getElementById("porsontag2");
const Round_num = document.getElementById("round");
const size = Math.min(window.innerWidth * 0.5, 300);

let target;
let round = 0;
let Score = 0;

const colorPicker = new iro.ColorPicker("#colorWheel", {
  width: size,
  color: "#ffffffff",
  borderWidth: 8,
  borderColor: "#ffffffff",
  boxShadow : "5px 5px 20px black 5px  " ,
  layout: [
    { component: iro.ui.Wheel }
  ]
});

function changeRandomColor (){
    const randomColorf = "#" + Math.floor(Math.random() * 16777215).toString(16);
    target = randomColorf ;
    random.style.backgroundColor = randomColorf;
}

window.onload = function () {
  changeRandomColor ();
}

function hexToRgb(hex) {
  hex = hex.replace("#", "");
  if (hex.length === 3) { 
    hex = hex.split("").map(x => x + x).join("");
  }
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  return { r, g, b };
}

function colorDistance(hex1, hex2) {
  const c1 = hexToRgb(hex1);
  const c2 = hexToRgb(hex2);
  const distance = Math.sqrt(
    Math.pow(c1.r - c2.r, 2) +
    Math.pow(c1.g - c2.g, 2) +
    Math.pow(c1.b - c2.b, 2)
  );
  const maxDistance = Math.sqrt(3 * Math.pow(255, 2));
  const similarity = 100 - (distance / maxDistance) * 100;
  return Math.max(0, Math.min(100, similarity));

}

colorPicker.on("input:end", (color) => {

  let sc = colorDistance(color.hexString, target);
  if (Score == 0) {
    Score = sc;
  }else{
    if (Score < sc) {
      Score = sc;
    }
  }
  score.innerText = "Score: " + Score.toFixed(3) + "%";
  color1.style.backgroundColor = target;
  color2.style.backgroundColor = color.hexString;
  porsontag.innerText = sc.toFixed(3) + "%";
  porsontag2.innerText = "Your accuracy percentage: "+ sc.toFixed(2) + "%";
  round++;
  modal.style.display = "block";
});

close.addEventListener("click", () => {
  changeRandomColor ();
  Round_num.innerText = "Round: " + round;
  modal.style.display = "none";
});