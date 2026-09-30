import Lux, { _ }   from "luxscript";
import Blank        from "../components/blank.tsx";
import Cf           from "../components/cf.tsx";
import CodeBlock    from "../components/code-block.tsx";
import Toc          from "../components/toc.tsx";
import ReadmeLayout from "../layouts/readme-layout.tsx";
import Hello        from "../examples/hello.tsx";



const Readme: Lux.Page = () => {
	return (
		<ReadmeLayout here={import.meta.filename}>
			<img src="./lux.svg" alt="LuX, the minimal SSG" />
			<Blank/>
			<h2>introduction</h2>
			<p _="=">
				<b>luxscript</b> is a minimal static site generator.
			</p>
			<p _="=">
				it doesn't parse Markdown or any templating language, doesn't walk your site directory with a glob,
				doesn't optimize your images, and doesn't add predefined bloat to your HTML. it simply defines
				components, layouts, and pages as plain JavaScript functions, and seamlessly integrates with
				<Cf _="<" at="jsx">JSX</Cf>, <Cf at="typescript">TypeScript</Cf>, and
				<Cf _="<" at="tsx">even both at once</Cf>.
			</p>
			<Blank/>
			<h2>quick start</h2>
			<p _="=">
				below is a guide to quickly get started with luxscript in a new project. this guide assumes you'll be
				using JSX and TypeScript, and additionally assumes you have <Cf at="npm">npm</Cf> and
				<Cf _="<" at="node">Node.js</Cf> installed.
			</p>
			<p _="=">
				to start, add luxscript as a dev dependency: <code>npm install --save-dev luxscript</code>.
				then, set up TypeScript with a <code>tsconfig.json</code> that includes at least the following:
			</p>
			<Blank/>
			<CodeBlock file="../files/example-tsconfig.json" language="json5" />
			<p _="=">
				then, you can start writing luxscript components! here's an example:
			</p>
			<Blank/>
			<CodeBlock file="../examples/hello.tsx" language="tsx" showPath />
			<p _="=">
				to run luxscript in your project, we'll be using Node.js. since we're working with TypeScript, add the
				Node.js typings to your project by running <code>npm install --save-dev @types/node</code> and
				register them in your <code>tsconfig.json</code>, since they don't come with TypeScript built-in:
			</p>
			<Blank/>
			<CodeBlock file="../files/example-tsconfig-with-node.json" language="json5" />
			<p _="=">
				now we're ready to run luxscript! add a build script like the below, anywhere in your project:
			</p>
			<Blank/>
			<CodeBlock file="../examples/build/my-build-script.ts" language="ts" showPath />
			<p _="=">
				compile your project with <code>tsc</code> and run the script with
				<code _="<">node path/to/your/script.js</code>. it should write a file with the following contents:
			</p>
			<Blank/>
			<CodeBlock language="html">
				<Hello/>
			</CodeBlock>
			<p _="=">
				if this worked for you, yay! you have working luxscript!
			</p>
			<p _="=">
				for more details and other possible setups, see the <Cf chapterN="17">recipes</Cf> section.
			</p>
			<Blank/>
			<Toc/>
		</ReadmeLayout>
	);
};

export default Readme;
