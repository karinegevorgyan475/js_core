function readOnlyView(obj) {
    const view = {};

    for (const key of Object.keys(obj)) {
        Object.defineProperty(view, key, {
            get() {
                return obj[key];
            },
            enumerable: true,
            configurable: true
        });
    }

    return view;
}

const settings = { theme: "dark", lang: "hy" };
const view = readOnlyView(settings);
console.log(view.theme);       // dark
settings.theme = "light";
console.log(view.theme);       // light  (the view always shows the current value)
view.theme = "blue";
console.log(settings.theme);   // light  (the view cannot change the original)
console.log(Object.keys(view)); // [ 'theme', 'lang' ]
