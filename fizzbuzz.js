/* Esercizio

Scrivi un programma che stampi i numeri da 1 a 100,
ma per i multipli di 3 stampi “Fizz” al posto del numero e per i multipli di 5 stampi Buzz.
Per i numeri che sono sia multipli di 3 che di 5 stampi FizzBuzz.

Prima di partire a scrivere codice poniamoci qualche domanda:
Come faccio a sapere se un numero è divisibile per?
Abbiamo visto qualcosa di particolare che possiamo usare?

Consigli del giorno:
scriviamo sempre prima dei commenti in italiano per capire cosa vogliamo fare
proviamo ad immaginare le operazioni che vogliamo far svolgere al nostro programma così come lo faremmo "a mano"

## Raccolta dati

- stampo i numeri da 1 a 100
- per i multipli di 3 stampo "fizz"
- per i multipli di 5 stampo "buzz"
- per i multipli sia di 3 che di 5 stampo "Fizzbuzz"

## Elaborazione */

// Stampo i numeri da 1 a 100

for (let i = 1; i <= 100; i++) {
  console.log(i);
}

// Stampo fizz per i multipli di 3

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0) {
    console.log("Fizz");
  } else {
    console.log(i);
  }
}

// Stampo buzz per i multipli di 5

for (let i = 1; i <= 100; i++) {
  if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// Stampo Fizzbuzz per i multipli sia di 3 che di 5

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("Fizzbuzz");
  } else {
    console.log(i);
  }
}

// Stampo il programma completo

for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
