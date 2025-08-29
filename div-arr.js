var countPairs = function(nums, k) {
    let ans = 0;
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        if (!map.has(nums[i])) map.set(nums[i], []);
        map.get(nums[i]).push(i);
    }

    for (let arr of map.values()) {
        for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
                if ((arr[i] * arr[j]) % k === 0) ans++;
            }
        }
    }
    return ans;
};
