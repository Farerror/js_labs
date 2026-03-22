import { log } from "util";
import { fail } from "assert";

interface User {
	id: number;
	name: string;
	email?: string;
	isActive: boolean;
}

export function createUser(id: number, name: string, email: string): User {
	return {
		id,
		name,
		email,
		isActive: true,
	};
}

type genretype = "fiction" | "non-fiction";

interface Book {
	title: string;
	author: string;
	year?: number;
	genre?: genretype;
}

export function createBook(book: Book): Book {
	return book;
}

type shapes = "circle" | "square";

export function calculateArea(shape: shapes, params: { radius: number }): number;
export function calculateArea(shape: shapes, params: { side: number }): number;

export function calculateArea(shape: shapes, params: { radius?: number; side?: number }) : number
{
    if (shape === "circle" && params.radius)
    {
        return Math.PI * Math.pow(params.radius, 2);
    }
    else if (shape === "square" && params.side)
    {
        return Math.pow(params.side, 2);
    }
    else throw new Error("не то");
}

console.log(calculateArea("circle", { radius: 1 }));
console.log(calculateArea("square", { side: 5 }));
//console.log(calculateArea("square", { radius: 19 }));


type Status = "active" | "inactive" | "new";
export function getStatusColor(status: Status): string
{
    if (status === "active") return "green";
    if (status === "inactive") return "red";
    if (status === "new") return "yellow";
}


type StringFormatter = (text: string, uppercase?: boolean) => string;



export const firstGlav: StringFormatter = (text, uppercase = false) => {
    if (text.length === 0) return text;

    return text[0].toUpperCase() + text.slice(1);
};


export const secondCut: StringFormatter = (text, uppercase = false) => {
    if (text.length === 0) return text;
    text = text.trim();
    return uppercase ? text.toUpperCase() : text;
};

console.log(firstGlav("max"));
console.log(firstGlav("never"));
console.log(secondCut(" Every body "));
console.log(secondCut(" second ",true));



export function getFirstElement<T>(arr: T[]): T | undefined {
    if (arr === undefined) return undefined;
    return arr[0];
}



interface HasId {
    id: number;
}

export function findById<T extends HasId>(items: T[], id: number): T | undefined {
    return items.find((item) => item.id === id);
}