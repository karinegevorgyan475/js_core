function getByPath(obj, path) {
    if (obj === null || undefined) {
        return undefined;
    }
    var key = path.split(".");
    var keys = [];
    for (var _i = 0, keys_1 = keys; _i < keys_1.length; _i++) {
        var key_1 = keys_1[_i];
        if (obj === null || obj === undefined) {
            return undefined;
        }
        obj = obj[key_1];
    }
    ;
    return obj;
}
;
var data = {
    user: {
        address: { city: "Yerevan" }
    }
};
console.log(getByPath(data, "user.address.city"));
console.log(getByPath(data, "user.phone.number"));
console.log(getByPath(data, "obj.name"));
