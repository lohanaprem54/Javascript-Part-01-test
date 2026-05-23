 function discountCalc() {

      var amount = document.getElementById("amount").value;
      var discount;
      var finalAmount;

      if (amount > 5000) {

        discount = amount * 20 / 100;

      } 
      else if (amount > 2000) {

        discount = amount * 10 / 100;

      } 
      else {

        discount = 0;
        document.write("Sorry ap discount ke like nhi ho ")
     

      }

      finalAmount = amount - discount;

      document.getElementById("result").innerHTML =
        "Amount: " + amount + " PKR <br>" +
        "Discount: " + discount + " PKR <br>" +   
        "Final Amount: " + finalAmount + " PKR";

    }

// Task 02//
var user = "Prem";
var password = "Prem124";

var inputuser = prompt("Enter Your Sweet Name");
var inputpassword = prompt("Enter Your Secret Password");

if (inputuser === user && inputpassword === password) {
    document.write("Congrats Login Successful");
} else {
    document.write("Invalid! Try Again");
}