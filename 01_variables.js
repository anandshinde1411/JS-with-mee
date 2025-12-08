const accountId = 234569
let accountEmail = "admin@gmail.com"
var accountPass = "12345"
accountCity = "Pune"
let accountState


// accountId = 2; // NOT ALLOWED 

/* 
    Prefer not to use var
    Beacuse of issues in block scope and functional scope 
*/

accountEmail = "Adi@gmail.com"
accountPass = "45678"
accountCity = "Mumbai"

console.log(accountId);

console.table([accountId, accountEmail, accountPass, accountCity, accountState])


