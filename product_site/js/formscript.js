// Mustaan Mogaji-Oleolo
// Date: 11/22/2026
// MatchWatch Form Script: Handles the form submission and displays the results.

//Now, I can actually implement the onEvent for the submit button and the form elements :D

document.getElementById("Budget").addEventListener(
    "focus",
    function (){
        document.getElementById("budgetFeedback").textContent = "Please enter a budget greater than 0.";
    }
);

document.getElementById("OutingType").addEventListener(
    "focus",
    function (){
        document.getElementById("outingFeedback").textContent = "Please enter Formal or Casual.";
    }
);

document.getElementById("OutingType").addEventListener(
    "blur",
    function (){
        if (this.value.trim() === ""){
            document.getElementById("outingFeedback").textContent = "Error: Outing type cannot be blank.";
        }
        else{
            document.getElementById("outingFeedback").textContent = "Valid outing type entered.";
        }
    }
);

var colors = document.getElementsByName("color");

for (var i = 0; i < colors.length; i++){
    colors[i].addEventListener(
        "focus",
        function (){
            document.getElementById("colorFeedback").textContent = "Please select a watch color.";
        }
    );
}

for (var i = 0; i < colors.length; i++){
    colors[i].addEventListener(
        "blur",
        function (){
            var checkedColor = document.querySelector('input[name="color"]:checked');
            if (!checkedColor){
                document.getElementById("colorFeedback").textContent = "Error: You must select a color.";
            }
            else{
                document.getElementById("colorFeedback").textContent = "Color selected.";
            }
        }
    );
}

//this function was created to display the features of the MatchWatch application
function displayFeatures(){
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

//this function was created to display the recommendation based on the user's budget, outing type, and color preference
function displayRecommendation(budget, outingType, color) {
    var recommendation = "";

    if (budget >= 200 && outingType === "Formal") {
        recommendation = "Luxury Pick: Rolex Datejust - Perfect for formal occasions.";
    }
    else if (budget >= 100 && color === "White") {
        recommendation = "Professional Pick: Omega Seamaster - Stylish and versatile.";
    }
    else if (budget < 100 || outingType === "Casual") {
        recommendation = "Budget Pick: Seiko 5 - Great value for everyday wear.";
    }
    else {
        recommendation = "Balanced Pick: Tissot PRX - A great watch for any occasion.";
    }

    document.getElementById("recommendationResult").textContent = recommendation;
}

//this function was created to calculate the market price based on the user's budget
function calculateMarketPrice(budget){
    return budget * 5;
}

document.getElementById("watchForm").addEventListener(
    "submit",
    function (event){
        event.preventDefault();
        document.getElementById("submitMessage").textContent = "Your responses were successfully recorded.";
    }
);

//this function was created to handle the form submission and display the results
document.getElementById("watchForm").addEventListener(
    "submit",
    function(event){
        event.preventDefault(); 

        // Instead of getting the values from URL parameters, we now get them directly from the form inputs
        var budget = Number(document.getElementById("Budget").value);
        var outingType = document.getElementById("OutingType").value;

        var selectedColor = document.querySelector(
            'input[name="color"]:checked'
        );

        var color = selectedColor ? selectedColor.value : "";

        document.getElementById("submitMessage").textContent =
            "Your responses were successfully recorded.";


        var marketPrice = calculateMarketPrice(budget);

        document.getElementById("budgetDisplay").textContent = "Your budget is $" + budget;
        document.getElementById("priceDisplay").textContent = "Market Price: $" + marketPrice;
        document.getElementById("messageDisplay").textContent = "A " + color + " watch recommended for " + outingType + " outings.";

        var currentTier = 50;
        var tierOutput = "";

        while (currentTier <= marketPrice) {
            tierOutput += "$" + currentTier + "<br>";
            currentTier += currentTier * 2;
        }

        document.getElementById("tierDisplay").innerHTML = tierOutput;

        displayRecommendation(budget, outingType, color);
        displayFeatures();
    }
);