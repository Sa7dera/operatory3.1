let kosztBazowy = 50;

let kosztPorcji = 15;

let liczbaPorcji = 8;

let kosztCalkowity = kosztBazowy;



kosztCalkowity += kosztPorcji * liczbaPorcji; // Problem 1 

let rabat = 10; // 10% 

kosztCalkowity -= kosztCalkowity * (rabat / 100); // Problem 2 



let doplataTransport = 25;

kosztCalkowity += doplataTransport; // Problem 3 



let podatek = 23; // 23% VAT 

kosztCalkowity *= (1 + (podatek / 100)); // Problem 4 



console.log("Koszt końcowy:", kosztCalkowity.toFixed(2)); 

//jest krotsza i czytelniejsza