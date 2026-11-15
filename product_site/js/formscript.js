// Mustaan Mogaji-Oleolo
// Date: 10/4/2026
// MatchWatch Form Script: Handles the form submission and displays the results.

//Initially, I wanted the page to store the inputted data upon hitting the submit button
//But it looks like it requires a function and an "onSubmit" event handler, which we would learn about later.
//However, I found another way to retrieve the form data using URLSearchParams.
// This approach allows me  to access the form data directly from the URL query string and update the page content
//via a simple page refresh upon hitting the submit button.

//Reference: https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams

const params = new URLSearchParams(window.location.search);


var budget = Number(params.get("Budget"));
var outingType = params.get("OutingType");
var color = params.get("color");


//this function was created to display the different features of the watch recommendation system
function displayFeatures() {
    var features = [
        "Personalized Recommendations",
        "Budget Matching",
        "Color Coordination",
        "Market Price Estimates"
    ];

    var featureOutput = "";

    for (var i = 0; i < features.length; i++) {
        featureOutput += "<li>" + features[i] + "</li>";
    }

    document.getElementById("featureList").innerHTML = featureOutput;
}

//this function was created to display the recommended watch based on the user's input
function displayRecommendation(budget, outingType, color) {
    var recommendation = "";

    if (budget >= 200 && outingType === "Formal") {
        recommendation =
            "Luxury Pick: Rolex Datejust - Perfect for formal occasions.";
    }
    else if (budget >= 100 && color === "White") {
        recommendation =
            "Professional Pick: Omega Seamaster - Stylish and versatile.";
    }
    else if (budget < 100 || outingType === "Casual") {
        recommendation =
            "Budget Pick: Seiko 5 - Great value for everyday wear.";
    }
    else {
        recommendation =
            "Balanced Pick: Tissot PRX - A great watch for any occasion.";
    }

    document.getElementById("recommendationResult").textContent =
        recommendation;
}

//this function was created to calculate the market price based on the user's budget
function calculateMarketPrice(budget) {
    return budget * 5;
}

var marketPrice = calculateMarketPrice(budget);

document.getElementById("budgetDisplay").textContent =
    "Your budget is $" + budget;

document.getElementById("priceDisplay").textContent =
    "Market Price: $" + marketPrice;

document.getElementById("messageDisplay").textContent =
    "Recommended for " + outingType +
    " with a " + color + " watch.";

var currentTier = 50;
var tierOutput = "";


while (currentTier <= marketPrice) {
    tierOutput += "$" + currentTier + "<br>";
    currentTier += currentTier * 2;
}


document.getElementById("tierDisplay").innerHTML =
    tierOutput;

displayRecommendation(budget, outingType, color);
displayFeatures();