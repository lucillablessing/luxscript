import { $, Children } from "../exports.js";
const Each = async ({ "in": them }, lux) => {
    const mappedChildren = Children.toArray(lux.children).map(template => {
        const items = [...them];
        const count = items.length;
        return items.map((it, index) => template({
            "it": it,
            "index": index,
            "count": count,
            "first": index === 0,
            "last": index === count - 1,
            "even": index % 2 === 0,
            "odd": index % 2 !== 0,
        }));
    });
    return $("", lux.directives, ...mappedChildren);
};
export default Each;
