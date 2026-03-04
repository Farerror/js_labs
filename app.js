"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function createUser(id, name, email) {
    return {
        id: id,
        name: name,
        email: email,
        isActive: true,
    };
}
function createBook(book) {
    return book;
}
function calculateArea(shape, params) {
    if (shape === "circle" && params.radius) {
        return Math.PI * Math.pow(params.radius, 2);
    }
    else if (shape === "square" && params.side) {
        return Math.pow(params.side, 2);
    }
    else
        throw new Error("не то");
}
console.log(calculateArea("circle", { radius: 1 }));
console.log(calculateArea("square", { side: 5 }));
function getStatusColor(status) {
    if (status === "active")
        return "green";
    if (status === "inactive")
        return "red";
    if (status === "new")
        return "yellow";
}
var firstGlav = function (text, uppercase) {
    if (uppercase === void 0) { uppercase = false; }
    if (text.length === 0)
        return text;
    return text[0].toUpperCase() + text.slice(1);
};
var secondCut = function (text, uppercase) {
    if (uppercase === void 0) { uppercase = false; }
    if (text.length === 0)
        return text;
    text = text.trim();
    return uppercase ? text.toUpperCase() : text;
};
console.log(firstGlav("max"));
console.log(firstGlav("never"));
console.log(secondCut(" Every body "));
console.log(secondCut(" second ", true));
function getFirstElement(arr) {
    if (arr === undefined)
        return undefined;
    return arr[0];
}
function findById(items, id) {
    return items.find(function (item) { return item.id === id; });
}
