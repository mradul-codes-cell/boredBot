// 1. Grab the correct HTML elements using their unique IDs
const logoBtn = document.getElementById("btn"); 
const activityHeading = document.getElementById("activity-text"); // Targets the paragraph text
const titleHeading = document.getElementById("activity"); // Targets the h1 title

// 2. Add the click event listener to the button 
logoBtn.addEventListener("click", getidea); 

function getidea() { 
    // 3. Fetch the data from the API 
    fetch("https://apis.scrimba.com/bored/api/activity") 
        .then(response => response.json()) 
        .then(data => { 
            console.log(data); 
            
            // 4. Update the webpage screen elements safely
            activityHeading.textContent = data.activity; 
            titleHeading.textContent = "🦾 HappyBot🦿"; 
            
            // 5. Add the background gradient transition class
            document.querySelector("main").classList.add("fun"); 
        })
        .catch(err => console.error("Error fetching data:", err));
}
