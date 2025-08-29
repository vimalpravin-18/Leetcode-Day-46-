var numIdenticalPairs = function(nums) {
    let freq = {};
    let ans = 0;

    for (let num of nums) {
        if (freq[num]) {
            ans += freq[num];
            freq[num]++;
        } else {
            freq[num] = 1;
        }
    }
    return ans;
};
