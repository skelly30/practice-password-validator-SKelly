/*
Your application should:
● Use readlineSync.question() to prompt a user for input.
● Prompt a user to enter a password.
● Loop through the password to ensure that it meets the password
requirements, using the appropriate iteration statement(s) to do so. Make
sure you consider how iteration affects top-to-bottom execution of your code
and when a while or do-while loop would be more appropriate.
● Return one of the following statements:
○ If the password meets the requirements, a statement to let the user
know they have been successful
○ If the password does NOT meet the requirements, a statement to let
the user know their password does not meet the requirements
*/



// importing in readlineSync
const readlineSync = require('readline-sync');

// creating the isValid function
// making sure password is longer than 8 characters
// making sure it has at least one uppercase letter
// making sure it has at least one number
function isValidPassword(password) {
  const isLongEnough = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  return isLongEnough && hasUppercase && hasNumber;
}

// initializing password and isValid
let password;
let isValid = false;

// creating do...while loop
do {
  password = readlineSync.question('Enter a password: ');

  if (isValidPassword(password)) {
    console.log('Password accepted. You have been successful.');
    isValid = true;
  } else {
    console.log('Password does not meet the requirements. Try again.');
    console.log('- Must be at least 8 characters long');
    console.log('- Must contain at least one uppercase letter');
    console.log('- Must contain at least one number\n');
  }

} while (!isValid);
