// Create a new router
const express = require("express");
const router = express.Router();


var shopData = {shopName: "The Golden Cup", 
                productCategories:["Beer", "Wine", "Soft Drinks", "Hot Drinks"]}
const shops = [
  {
    location: "London",
    manager: "Alice Johnson",
    address: "123 High Street, London, UK"
  },
  {
    location: "Manchester",
    manager: "Ben Carter",
    address: "45 Oxford Road, Manchester, UK"
  },
  {
    location: "Birmingham",
    manager: "Sophia Lee",
    address: "22 Broad Street, Birmingham, UK"
  }
];
// Handle the main routes
// TODO
// Export the router object so index.js can access it

router.get("/", (req, res) => {
  res.render("index", shopData);
});

router.get("/about", (req, res) => {
    res.render("about.ejs",  { shopName: shopData.shopName, shopData, shops })
});

router.get("/search", (req, res) => {
    res.render("search.ejs", shopData )
});
router.get('/search_result', function (req, res) {
    // TODO: search in the database
    res.send("You searched for " + req.query.search_text + " in " + req.query.category);

});
router.get("/register", (req,res) => {
    res.render("register.ejs",  shopData); 
}); 
router.post("/registered", (req,res) => { 
  res.send(' Hello '+ req.body.first + ' '+ req.body.last +' you are now registered!'+'We will send an email to you at' + req.body.email)   
});

router.get("/survey", (req, res) => {
  res.render("survey.ejs", shopData); 
});

router.post("/survey_result", (req, res) => {
  const { first, last, email, age, category, student } = req.body;
  
  res.render("survey_result.ejs", {
    shopName: shopData.shopName,
    first,
    last,
    email,
    age,
    category,
    student: student ? "Yes" : "No"
  });
});
module.exports = router;
