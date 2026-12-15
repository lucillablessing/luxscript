<h1>recipes</h1>
<a href="16-adding-html-element-typings.md">❮ previous: adding HTML element typings</a> · <a href="../readme.md">home</a> · <a href="18-odds-and-ends.md">next: odds and ends ❯</a>
<hr/>
<p>
	this section houses a collection of simple guides to get you started with the basic scaffolding of a luxscript project.
</p>
<h2>basic setup for TypeScript</h2>
<p>
	if you want to have TypeScript transpile JSX in <code>*.tsx</code> files for you, then, as mentioned in the introductory chapter, your <code>tsconfig.json</code> needs to contain at least the following:
</p>

```json
{
	"compilerOptions": {
		"jsx": "react",
		"jsxFactory": "Lux.createElement",
		"jsxFragmentFactory": "Lux.Fragment"
	}
}
```
<p>
	and then <code>import Lux</code> (or <code>* as Lux</code>) <code>from "@lux/luxscript"</code> in every file containing JSX. (TypeScript will warn you if you forget, so don't worry.)
</p>
<p>
	<a href="https://www.typescriptlang.org/tsconfig/#jsx">the <code>jsx</code> option</a> tells TypeScript how to handle JSX, and it <em>must</em> be set to the value <code>"react"</code> for luxscript to work properly. <code>"jsx": "react"</code> instructs TypeScript to transpile JSX into the function calls that luxscript expects: a call to a factory function, where the tag is the first argument, the props are the second, and the children are variadic arguments after that. <strong>luxscript doesn't work with the <code>"react-jsx"</code> or <code>"react-jsxdev"</code> options</strong>, which compile JSX tags to calls to two different functions depending on the presence or absence of children.
</p>
<p>
	the other two options you need to set are <a href="https://www.typescriptlang.org/tsconfig/#jsxFactory"><code>jsxFactory</code> (the factory function)</a> and <a href="https://www.typescriptlang.org/tsconfig/#jsxFragmentFactory"><code>jsxFragmentFactory</code> (the component to call for a JSX fragment)</a>, which you can alternatively set to their short names <code>Lux.$</code> and <code>Lux._</code> if you prefer. (the top-level module exported by luxscript is conventionally imported as <code>Lux</code>, but you can really call it anything as long as the name in your <code>compilerOptions</code> matches the name you assign to the default or aggregate import from the luxscript module.)
</p>
<p>
	beware that <code>jsxFactory</code> <strong>must</strong> be set to a namespaced accessor of the factory function, such as <code>Lux.$</code> – it won't work to set it to <code>$</code> and then always <code>import &lbrace; $ &rbrace; from "@lux/luxscript"</code> – because for TypeScript, <a href="https://www.typescriptlang.org/docs/handbook/jsx.html#the-jsx-namespace"><code>jsxFactory</code> doubles as the pointer to where the JSX typings are located</a>, which would be wrong otherwise.
</p>
<p>
	you don't need the <a href="https://www.typescriptlang.org/tsconfig/#jsxImportSource"><code>jsxImportSource</code> option</a> nor the <a href="https://www.typescriptlang.org/tsconfig/#reactNamespace"><code>reactNamespace</code> option</a>. don't set them.
</p>
<h2>basic setup for TypeScript with untyped JSX</h2>
<p>
	to have TypeScript transpile JSX in <code>*.jsx</code> files (not just <code>*.tsx</code> files), you need the additional setting <code>"allowJs": true</code> in your <code>compilerOptions</code>. optionally, you can also add <code>"checkJs": true</code> if you want TypeScript to do rudimentary best-effort type checking in your JavaScript files, which can be useful for things like catching typos in variable names.
</p>
<h2>basic setup for Babel with JSX</h2>
<p>
	as an alternative to TypeScript, you can also use Babel to compile JSX. in that case you'll need at least the <code>@babel/core</code>, <code>@babel/cli</code>, and <a href="https://babeljs.io/docs/babel-plugin-transform-react-jsx"><code>@babel/plugin-transform-react-jsx</code></a> packages from npm (install them with <code>--save-dev</code>), as well as a <code>babel.config.json</code> with at least the following:
</p>

```json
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
<p>
	the <code>"runtime": "classic"</code> option is the equivalent of TypeScript's <code>"jsx": "react"</code> and <strong>must be enabled</strong>, as the default setting (<code>"runtime": "automatic"</code>) is incorrect for luxscript. the <code>pragma</code> and <code>pragmaFrag</code> settings are the equivalents of <code>jsxFactory</code> and <code>jsxFragmentFactory</code> respectively. you don't need the <code>importSource</code> setting, don't set that one.
</p>
<p>
	<strong>use Babel over TypeScript with caution</strong>. it comes with several disadvantages over the TypeScript approach to compiling JSX:
</p>
<ul>
	<li>it pretty much <em>requires</em> a local install, flooding your <code>node_modules</code>. (it says it <em>can</em> be installed globally, but it doesn't seem to recognize plugins that way.)</li>
	<li>it's much harder to configure, and has fewer configuration options.</li>
	<li>it can randomly lock you out of being able to compile if you move or rename your files, insisting their old locations must still exist and early erroring if they don't, even though it doesn't even read their contents if they do. this happened to me when testing luxscript with Babel, and I haven't been able to find a fix.</li>
</ul>
<hr/>
<a href="16-adding-html-element-typings.md">❮ previous: adding HTML element typings</a> · <a href="../readme.md">home</a> · <a href="18-odds-and-ends.md">next: odds and ends ❯</a>
