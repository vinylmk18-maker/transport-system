let rides = []

function estimateFare(){

let fare = Math.floor(Math.random()*400)+200

document.getElementById("fare").innerHTML = "KES " + fare

}

function bookRide(){

let pickup = document.getElementById("pickup").value
let destination = document.getElementById("destination").value
let vehicle = document.getElementById("vehicle").value

if(pickup=="" || destination==""){
alert("Enter ride details")
return
}

let ride = pickup + " → " + destination + " ("+vehicle+")"

rides.push(ride)

updateHistory()

alert("Ride booked successfully!")

}

function payRide(){

let method = document.getElementById("paymentMethod").value

document.getElementById("paymentStatus").innerHTML =
"Payment completed using " + method

}

function cancelRide(){

document.getElementById("cancelStatus").innerHTML =
"Ride cancelled successfully."

}

function updateHistory(){

let list = document.getElementById("rideHistory")

list.innerHTML=""

for(let i=0;i<rides.length;i++){

let li = document.createElement("li")

li.innerHTML = rides[i]

list.appendChild(li)

}

}

function submitReview(){

let rating = document.getElementById("rating").value

document.getElementById("reviewStatus").innerHTML =
"Review submitted. Rating: "+rating+"/5"

}

function aiAssistant(){

let question = document.getElementById("aiInput").value

let response = "AI Suggestion: UberX is best for short city rides."

if(question.includes("cheap")){
response="AI: Choose Bike or UberX for cheaper rides."
}

if(question.includes("fast")){
response="AI: UberX or Electric is fastest right now."
}

document.getElementById("aiResponse").innerHTML=response

}