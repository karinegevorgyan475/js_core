function getByPath(obj: any, path: string) {
    if (obj === null || obj === undefined) {
        return undefined;
    }

    const keys: string[] = path.split(".");
    for (const key of keys) {
        if (obj === null || obj === undefined) {
            return undefined
        }
        obj = obj[key];
    };
    return obj;
};

const data = {
  user: {
    address: { city: "Yerevan" },
  },
};

console.log(getByPath(data, "user.address.city"));
console.log(getByPath(data,"user.phone.number"));
console.log(getByPath(data,"obj.name"))

