function boasvindas(n,h) {
    if (h>=5 && h<= 12) {
        console.log("Bom dia " + n + "!");
    } else if (h >= 13 && h <= 18) {
        console.log("Boa tarde " + n + "!");
    } else { 
        console.log("Boa noite " + n + "!");
    }
}

boasvindas("Nathascha", 21);