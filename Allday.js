function calculatefactorial(n){
    if (n < 0){
        return "Factorial not desctibed";
    }else if (n === 0){
        return 1;
    }else{
        let Factorial = 1;
        for(let i = 1; i<= n; i++){
            Factorial*= i;
        }
        return Factorial;
    }
}
let result = calculatefactorial(9);
console.log(result);