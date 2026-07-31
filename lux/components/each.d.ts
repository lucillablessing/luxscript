import * as Lux from "../exports.ts";
declare namespace Each {
    type Props<T> = {
        "in": Iterable<T>;
    };
    type Children<T> = (iteratee: {
        "it": T;
        "index": number;
        "count": number;
        "first": boolean;
        "last": boolean;
        "even": boolean;
        "odd": boolean;
    }) => Lux.ComponentOut;
}
declare const Each: <T>(...inputs: Lux.ComponentIn<Each.Props<T>, Each.Children<T>>) => Lux.ComponentOut;
export default Each;
