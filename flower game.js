/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
var flowerGame = function(n, m) {
    const xEven = Math.floor(n / 2);
    const xOdd  = Math.ceil(n / 2);
    const yEven = Math.floor(m / 2);
    const yOdd  = Math.ceil(m / 2);
    return xEven * yOdd + xOdd * yEven;
};

// Examples
console.log(flowerGame(3, 2)); // 3
console.log(flowerGame(1, 1)); // 0
