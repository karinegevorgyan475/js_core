function invert(obj) {
    return Object.fromEntries(
        Object.entries(obj).map(([key, value]) => [value, key])
    );
}

console.log(invert({ a: "x", b: "y" }));      // { x: 'a', y: 'b' }
console.log(invert({ am: "Armenia", fr: "France" }));
// { Armenia: 'am', France: 'fr' }
