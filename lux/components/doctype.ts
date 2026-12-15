import Lux, { $, anonymous } from "../exports.ts";
import { $doctype }          from "../lux.ts";



namespace Doctype {
	export type Props = {
		"is"?: string;
	};
	export type Children = Lux.EmptyChild;
}

/**
 * Creates an HTML doctype declaration node.
 *
 * This component takes the optional prop `is` to determine what to write in
 * the doctype declaration. The value of this prop must be a string and, once
 * trimmed of whitespace, a case-insensitive match for the string `html`, since
 * no other doctypes are valid by the HTML5 standard. It can be also omitted,
 * in which case it defaults to `html` in lowercase.
 * ```tsx
 * <Doctype is="HTML" />
 * <Doctype/>
 * // renders:
 * // <!DOCTYPE HTML>
 * // <!DOCTYPE html>
 * ```
 * The case of the `DOCTYPE` part, in contrast, is controlled by the
 * `allCapsDoctype` renderer setting
 * (see {@link https://github.com/lucillablessing/luxscript/blob/main/tutorial/11-renderer-settings.md|tutorial: renderer settings}):
 * ```tsx
 * await Renderer.render(<Doctype/>)
 * // renders:
 * // <!DOCTYPE html>
 * await Renderer.render(<Doctype/>, { allCapsDoctype: false })
 * // renders:
 * // <!doctype html>
 * ```
 * The `<Doctype/>` component never takes any children, and luxscript will
 * throw an error if you do provide it children. It also takes no other props
 * nor any directives.
 *
 * @param [is="html"] What to write as the doctype declaration.
 */
const Doctype: Lux.Component<Doctype.Props, Doctype.Children> = anonymous(({
	is,
}, lux) => {
	return $($doctype(is), lux.directives, lux.children);
});

export default Doctype;
