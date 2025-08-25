let number = Math.floor(Math.random() * 101);
// floor runder nedad og ceil runder opad, så hvis jeg har floor og skriver 10, vil den maks blive 9 osv. math round runder til nærmeste hele tal


console.log("tilfældigt tal " + number);

const randomNumber = document.getElementById("random number");
randomNumber.innerText = number;