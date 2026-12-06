// Mustaan Mogaji-Oleolo
// Date: 11/22/2026
// MatchWatch Form Script: Handles the form submission and displays the results.

function WatchRecommendation(budget, outingType, color){
    this.budget = budget;
    this.outingType = outingType;
    this.color = color;

    this.calculateMarketPrice = function(){
        return this.budget * 5;
    };

    this.getRecommendation = function(){
        if (this.budget >= 200 && this.outingType === "Formal"){
            return "Luxury Pick: Rolex Datejust - Perfect for formal occasions.";
        }
        else if (this.budget >= 100 && this.color === "White"){
            return "Professional Pick: Omega Seamaster - Stylish and versatile.";
        }
        else if (this.budget < 100 || this.outingType === "Casual"){
            return "Budget Pick: Seiko 5 - Great value for everyday wear.";
        }
        else{
            return "Balanced Pick: Tissot PRX - A great watch for any occasion.";
        }
    };
}

// Object Instances

var luxuryWatch = new WatchRecommendation(
    300,
    "Formal",
    "Black"
);

var casualWatch = new WatchRecommendation(
    75,
    "Casual",
    "Blue"
);

// Event Listeners for Form Elements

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
            var checkedColor =
                document.querySelector('input[name="color"]:checked');

            if (!checkedColor){
                document.getElementById("colorFeedback").textContent = "Error: You must select a color.";
            }
            else{
                document.getElementById("colorFeedback").textContent = "Color selected.";
            }
        }
    );
}

//Feature List functions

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

    document.getElementById("featureList").innerHTML =
        featureOutput;
}

// Form Submission onEvent

document.getElementById("watchForm").addEventListener(
    "submit",
    function (event){
        event.preventDefault();

        document.getElementById("submitMessage").textContent =
            "Your responses were successfully recorded.";
    }
);

// Main Form processing

//this function was created to handle the form submission and display the results

document.getElementById("watchForm").addEventListener(
    "submit",
    function(event){

        event.preventDefault();

        var budget = Number(document.getElementById("Budget").value);

        var outingType = document.getElementById("OutingType").value;

        var selectedColor =
            document.querySelector(
                'input[name="color"]:checked'
            );

        var color = selectedColor ? selectedColor.value : "";

        document.getElementById("submitMessage").textContent = "Your responses were successfully recorded.";

        // Creating new object instance based on User input

        var userWatch =
            new WatchRecommendation(
                budget,
                outingType,
                color
            );

        // Accessing object properties and displaying them in the HTML

        document.getElementById("budgetDisplay").textContent = "Your budget is $" + userWatch.budget;


        var marketPrice = userWatch.calculateMarketPrice();

        document.getElementById("priceDisplay").textContent = "Market Price: $" + marketPrice;

        document.getElementById("recommendationResult").textContent = userWatch.getRecommendation();

        document.getElementById("messageDisplay").innerHTML =
            "User Watch: " +
            userWatch.color +
            " watch recommended for " +
            userWatch.outingType +
            " outings." +
            "<br><br>" +
            "Example Luxury Watch: $" +
            luxuryWatch.budget +
            " - " +
            luxuryWatch.getRecommendation() +
            "<br><br>" +
            "Example Casual Watch: $" +
            casualWatch.budget +
            " - " +
            casualWatch.getRecommendation();

        var currentTier = 50;
        var tierOutput = "";

        while (currentTier <= marketPrice) {
            tierOutput += "$" + currentTier + "<br>";
            currentTier += currentTier * 2;
        }

        document.getElementById("tierDisplay").innerHTML =
            tierOutput;

        displayFeatures();
    }
);