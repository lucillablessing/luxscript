import { $ } from "../exports.js";
const Fragment = (_, lux) => {
    return $("", lux.directives, lux.children);
};
export default Fragment;
