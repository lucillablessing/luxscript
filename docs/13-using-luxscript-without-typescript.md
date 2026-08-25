# using luxscript without TypeScript

luxscript is written entirely in TypeScript restricted to be as sound as possible, and is designed to integrate seamlessly with TypeScript in your own projects. but it's also possible to use it without TypeScript, if you want to shield your mind from the brainrot of some of TypeScript's design decisions, or simply want to skip a compilation step and you don't have the Node type stripping feature at your disposal either.

for the most part, you don't really need to know anything to not use TypeScript with luxscript, you just… don't write type annotations. in return, you need to know the API a little better to ensure you don't pass values of wrong types, because **most of luxscript doesn't do runtime type checking**.

a few of the most crucial parts of the rendering lifecycle *do* typecheck their values at runtime, though, for that little bit of extra protection:

* the element factory (`$`, `Lux.createElement`, etc.) will check that its tag is a string, function, or special key, and that its props are an object, `null`, or `undefined`.
	* additionally, it will check that its props are, if an object, then a *plain* object – that is, an object whose prototype is either `null` or `Object.prototype`. this is to prevent accidentally passing something like an array or a promise as props.
* the `Traverser` class (and any class extending it) will check the type of each traversed item that it touches, ensuring it is a valid `Lux.Renderable`.
* attributes written on HTML element nodes will be typechecked to ensure they are primitives.
* the `class:list` and `style:set` directives will also have their values typechecked when they're being resolved.
* the render functions will check the validity of the settings object, which includes type checking.
* [as mentioned before, function components will check that they didn't return `undefined` or `Promise<undefined>`](./03-passing-children.md#children-types).


## using luxscript without TypeScript, but with JSX

you can actually still use TypeScript (program) to transpile JSX, even if you don't want to write it in TypeScript (language)! TypeScript can be configured to allow JavaScript files in a compilation, and those can be JSX files. see the [recipes](./17-recipes.md).

if you really don't like TypeScript (program), there's still other ways to transpile JSX. one example of an alternative JSX transpiler is [Babel](https://babeljs.io/). the [recipes](./17-recipes.md) chapter contains an example setup. Babel has some strange quirks, though, so really do consider using TypeScript instead.
