function pick(obj, key) {
  const keys = key;
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => keys.includes(key)),
  );
}

function omit(obj, key) {
  const keys = key;
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !keys.includes(key)),
  );
}

const user = { name: "Ani", age: 20, password: "1234", city: "Yerevan" };
console.log(pick(user, ["name", "city"])); // { name: 'Ani', city: 'Yerevan' }
console.log(omit(user, ["password"])); // { name: 'Ani', age: 20, city: 'Yerevan' }
console.log(Object.keys(user).length); // 4
