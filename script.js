function checkEligibility() {
    let age = Number(document.getElementById("age").value);
    let isCitizen = document.getElementById("citizen").value === "true";

   if (age >= 18 && isCitizen) {
    console.log("You are eligible to vote!");
    document.getElementById("result").textContent =
        "You are eligible to vote!";
} else {
    console.log("You are not eligible to vote.");
    document.getElementById("result").textContent =
        "You are not eligible to vote.";
}

}
