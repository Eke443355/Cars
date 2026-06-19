fetch("http://localhost:5000/api/cars")
.then(res => res.json())
.then(cars => {

    const container = document.getElementById("inventory");

    container.innerHTML = "";

    cars.forEach(car => {

        container.innerHTML += `
        <div class="car-card">
            <img src="${car.image}" />
            <h2>${car.name}</h2>
            <p>Year: ${car.year}</p>
            <p>Price: $${car.price}</p>
        </div>
        `;

    });

});