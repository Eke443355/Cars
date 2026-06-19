function animateValue(id, start, end, duration){

    let current = start;
    let increment = end / (duration / 20);

    let timer = setInterval(() => {

        current += increment;

        if(current >= end){
            current = end;
            clearInterval(timer);
        }

        document.getElementById(id).textContent =
        Math.floor(current);

    },20);
}

animateValue("carsSold",0,5000,2000);
animateValue("customers",0,4500,2000);
animateValue("years",0,16,2000);