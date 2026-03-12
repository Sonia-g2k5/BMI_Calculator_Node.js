const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.get("/", (req, res) => {
res.sendFile(__dirname + "/index.html");
});

app.post("/bmi", (req, res) => {

let age = req.body.age;
let gender = req.body.gender;
let activity = req.body.activity;

let h = parseFloat(req.body.h);
let w = parseFloat(req.body.w);

let bmi = w / (h * h);

let result = "";
let tip = "";

if (bmi < 18.5) {
result = "Underweight";
tip = "Eat more healthy foods like milk, nuts, bananas and fruits.";
}
else if (bmi < 25) {
result = "Normal";
tip = "Maintain your balanced diet and exercise regularly.";
}
else if (bmi < 30) {
result = "Overweight";
tip = "Reduce junk food and start daily exercise.";
}
else {
result = "Obese";
tip = "Consult a doctor and follow a strict diet plan.";
}

res.send(`
<!DOCTYPE html>
<html>
<head>
<title>BMI Result</title>

<style>

body{
font-family: Arial;
background:#E6E6FA;
display:flex;
justify-content:center;
align-items:center;
height:100vh;
margin:0;
}

.card{
background:#F8F4FF;
padding:30px;
border-radius:12px;
width:350px;
text-align:center;
box-shadow:0 5px 15px rgba(0,0,0,0.2);
}

h2{
color:#6A5ACD;
}

h3{
color:#7B68EE;
}

.tip{
background:#EFE7FF;
padding:12px;
border-radius:8px;
margin-top:10px;
}

a{
display:inline-block;
margin-top:20px;
text-decoration:none;
background:#9370DB;
color:white;
padding:10px 18px;
border-radius:6px;
}

a:hover{
background:#7A5ACD;
}

</style>

</head>

<body>

<div class="card">

<h2>Your BMI : ${bmi.toFixed(2)}</h2>
<h3>Status : ${result}</h3>

<p><b>Age:</b> ${age}</p>
<p><b>Gender:</b> ${gender}</p>
<p><b>Activity:</b> ${activity}</p>

<div class="tip">
<h3>Health Tip</h3>
<p>${tip}</p>
</div>

<a href="/">Back</a>

</div>

</body>
</html>
`);

});

app.listen(3000, () => {
console.log("Server running at http://localhost:3000");
});