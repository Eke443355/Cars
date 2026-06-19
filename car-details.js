const cars = {

BMW:{
name:"BMW M4",
year:"2025",
price:"$75,000",
engine:"3.0L Twin Turbo",
image:"https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800"
},

Porche:{
name:"Porche 911",
year:"2025",
price:"$95,000",
engine:"4.0L V8",
image:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"
},

Chevrollete:{
name:"Chevrollete",
year:"2024",
price:"$120,000",
engine:"5.2L V10",
image:"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800"
},

For:{
name:"Ford Mustang GT",
year:"2024",
price:"$60,000",
engine:"5.0L V8",
image:"https://images.unsplash.com/photo-1603553329474-99f95f35394f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Rm9yZCUyME1Vc3RhbmclMjBHVHxlbnwwfHwwfHx8MA%3D%3D"
},

lamborghini:{
name:"Lamborghini Huracan",
year:"2025",
price:"$250,000",
engine:"5.2L V10",
image:"https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?w=800"
},

ferrari:{
name:"Ferrari 488 GTB",
year:"2025",
price:"$280,000",
engine:"3.9L Twin Turbo V8",
image:"https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800"
}

};

const params = new URLSearchParams(window.location.search);

const car = params.get("car");

if(cars[car]){

document.getElementById("carName").textContent = cars[car].name;
document.getElementById("carYear").textContent = cars[car].year;
document.getElementById("carPrice").textContent = cars[car].price;
document.getElementById("carEngine").textContent = cars[car].engine;
document.getElementById("carImage").src = cars[car].image;

}

document.getElementById("bookBtn")
.addEventListener("click", () => {

document.getElementById("bookingSection")
.style.display = "block";

window.scrollTo({
top:document.getElementById("bookingSection").offsetTop,
behavior:"smooth"
});

});

document.getElementById("bookingForm")
.addEventListener("submit",(e)=>{

e.preventDefault();

const name =
document.getElementById("fullname").value;

document.getElementById("success").innerHTML =
"✅ Test drive booked successfully for " + name + ".";

document.getElementById("bookingForm").reset();

});