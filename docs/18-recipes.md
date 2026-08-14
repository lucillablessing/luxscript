# recipes

this section houses a collection of simple guides to get you started with the basic scaffolding of a luxscript project.


## basic setup for TypeScript

if you want to have TypeScript transpile JSX in `*.tsx` files for you, your `tsconfig.json` needs to contain the following:

```json55
{
	"compilerOptions": {
		"jsx": "react",
		"jsxFactory": "Lux.createElement",
		"jsxFragmentFactory": "Lux.Fragment"
	}
}
```

and then `import Lux` (or `* as Lux`) `from "luxscript"` in every file containing JSX. (TypeScript will warn you if you forget, so don't worry.)

[the `jsx` option](https://www.typescriptlang.org/tsconfig/#jsx) tells TypeScript how to handle JSX, and it must be set to the value `"react"` for luxscript to work properly. `"jsx": "react"` causes TypeScript to transpile JSX into the function calls luxscript expects: a call to a factory function where the tag is the first argument, the props are the second, and the children are variadic arguments after that. **luxscript doesn't work with the `"react-jsx"` or `"react-jsxdev"` options**, which compile JSX tags to calls to two different functions depending on the presence or absence of children.

the other two options you need to set are [`jsxFactory` (the factory function)](https://www.typescriptlang.org/tsconfig/#jsxFactory) and [`jsxFragmentFactory` (the component to call for a JSX fragment)](https://www.typescriptlang.org/tsconfig/#jsxFragmentFactory), which you can alternatively set to their short names `Lux.$` and `Lux._` if you prefer. (the top-level module exported by luxscript is conventionally called `Lux`, but you can call it anything as long as the name in your `compilerOptions` matches the name you assign to the default or aggregate import from the luxscript module. at any rate, `jsxFactory` needs to be a namespaced name like `Lux.$`, not a plain one like `$`, because for TypeScript [it doubles as the pointer to where the JSX typings are located](https://www.typescriptlang.org/docs/handbook/jsx.html#the-jsx-namespace), which would be wrong otherwise.)

you don't need the [`jsxImportSource` option](https://www.typescriptlang.org/tsconfig/#jsxImportSource). don't set that one.


## basic setup for TypeScript with untyped JSX

to have TypeScript transpile JSX in `*.jsx` files (not just `*.tsx` files), you need these additional setting `"allowJs": true` in your `compilerOptions`. optionally, you can also set `"checkJs": true` if you want TypeScript to do rudimentary best-effort type checking in your JavaScript files, which can be useful for things like catching typos in variable names.


## basic setup for Babel with JSX

as an alternative to TypeScript, you can also use Babel to compile JSX. in that case you'll need at least the `@babel/core`, `@babel/cli`, and [`@babel/plugin-transform-react-jsx`](https://babeljs.io/docs/babel-plugin-transform-react-jsx) packages from npm (install with `--save-dev`), as well as a `babel.config.json` with at least the following:

```json55
{
	"plugins": [
		[
			"@babel/plugin-transform-react-jsx",
			{
				"runtime": "classic",
				"pragma": "Lux.createElement",
				"pragmaFrag": "Lux.Fragment"
			}
		]
	]
}
```

the `"runtime": "classic"` option ensures transpilation into the format luxscript needs (calls to a factory function with `tag, props, ...children`), and **must be enabled**, as the default setting (`"automatic"`) is incorrect for luxscript. the `pragma` and `pragmaFrag` are analogous to the `jsxFactory` and `jsxFragmentFactory` settings for the TypeScript configuration. you don't need the `importSource` setting, don't set that one.

use Babel over TypeScript with caution. it comes with several disadvantages over the TypeScript approach to compiling JSX:

* it pretty much requires a local install, flooding your `node_modules`. (it says it *can* be installed globally, but it doesn't seem to recognize plugins that way.)
* it's much harder to configure, and has fewer configuration options.
* it can randomly lock you out of being able to compile if you move or rename your files, insisting their old locations must still exist and early erroring if they don't, even though it doesn't even read their contents if they do. this happened to me, and is the reason why the luxscript repository doesn't contain an example setup for Babel. I haven't been able to find a fix.
