const API = "http://localhost:5000/api/cars";
const UPLOAD_API = "http://localhost:5000/api/upload";

// UPLOAD IMAGE FIRST
async function uploadImage(){

    const fileInput = document.getElementById("imageFile");
    const formData = new FormData();

    formData.append("image", fileInput.files[0]);

    const res = await fetch(UPLOAD_API, {
        method: "POST",
        body: formData
    });

    const data = await res.json();
    return data.imageUrl;
}

// ADD CAR WITH IMAGE
async function addCar(){

    const imageUrl = await uploadImage();

    const car = {
        name: document.getElementById("name").value,
        brand: document.getElementById("brand").value,
        year: document.getElementById("year").value,
        price: document.getElementById("price").value,
        engine: document.getElementById("engine").value,
        image: imageUrl
    };

    await fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(car)
    });

    alert("Car added with image!");
    loadCars();
}