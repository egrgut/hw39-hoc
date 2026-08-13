export type Product = {
    id:number;
    title:string;
    price:number;
    description:string;
    category:string;
    image:string;

};

export type RequestState<T> =
    | { type: "idle" }
    | { type: "loading" }
    | { type: "success"; data: T }
    | { type: "error"; message: string };