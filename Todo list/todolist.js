// Callback function

function Nature () {
    console.log("nature is beautiful place for birds");
}

function birds (Callback) {
    console.log("Birds generally live in Nature");
    Callback();
}

function animals (Callback) {
    console.log("Animal and Birds live together in Nature");
    Callback();
}

// callback all functions

birds(function (){
    animals(Nature);
});

console.log();

animals(function(){
   birds(Nature)
})

console.log();

