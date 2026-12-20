var Rectangle = /** @class */ (function () {
    function Rectangle(width, height) {
        this.width = width;
        this.height = height;
    }
    ;
    Object.defineProperty(Rectangle.prototype, "Height", {
        get: function () {
            return this.height;
        },
        set: function (height) {
            if (height <= 0) {
                throw new RangeError("Size must be a positive number");
            }
            this.height = height;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Rectangle.prototype, "Width", {
        get: function () {
            return this.width;
        },
        set: function (width) {
            if (width <= 0) {
                throw new RangeError("Size must be a positive number!");
            }
            this.width = width;
        },
        enumerable: false,
        configurable: true
    });
    Rectangle.prototype.get_Area = function () {
        return this.height * this.width;
    };
    return Rectangle;
}());
var rectangle = new Rectangle(10, 20);
console.log(rectangle.get_Area());
