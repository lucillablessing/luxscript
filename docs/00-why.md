# why?

I made luxscript because I found that existing static site generators:

* have lots of features I don't need
* perform lots of bloat work I don't need
* [make a `node_modules` folder heavier than a black hole](https://www.reddit.com/r/ProgrammerHumor/comments/6s0wov/heaviest_objects_in_the_universe/)
* [can't even output pretty HTML, with all that!](https://github.com/withastro/astro/issues/5662)

in contrast, luxscript:

* just reads JSX and writes HTML
* *can* and does, by default, output pretty HTML, with correct indentation and everything; with many heuristics and optional explicit directives to control the exact output
* has a single [optional dependency](https://docs.npmjs.com/cli/v10/configuring-npm/package-json?v=true#optionaldependencies), an [XML parser](https://github.com/rgrove/parse-xml) which is itself dependency-less (which you only need if you want to use the [Picoparser](./08-picoparser.md) feature; and I'm planning to replace even it with a “native” one for the next major release).

additionally:

* it's written entirely in [TypeScript as sound as it can get](https://effectivetypescript.com/2021/05/06/unsoundness/) – no `any`, no type assertions, no type guards, no array mutation, and much, much more abstinence. (one thing I notably *didn't* end up doing is marking array and object types as `readonly` – [it provides little type safety](https://github.com/Microsoft/TypeScript/issues/13347), and makes things verbose and sometimes causes type conundrums. just **don't mutate** any objects luxscript provides, pretty please.) it's a miracle I got it to work; I had to fight harsh battles against TypeScript about a dozen times, and several disfeatures of luxscript are the result of TypeScript limitations.
* it has a core which is runtime-engine-agnostic: it just generates HTML strings; how you write them to files is up to you.
* it doesn't use any global variables: all state is stored internally in `Renderer` class instances, letting you theoretically run as many of them as you want in parallel.
* its top-level module is available as both an aggregate import (`import * as Lux from "luxscript"`) and a default import (`import Lux from "luxscript"`).
* it tries its best to output valid HTML, while knowing only those details of the HTML spec that it needs, that aren't big, and that are unlikely to change often (mostly only the section “[Writing HTML documents](https://html.spec.whatwg.org/multipage/syntax.html#writing)” from the WHATWG spec). for instance, luxscript knows the complete list of void elements or raw text elements, but not the complete list of HTML elements, HTML attributes, or named character references. this means luxscript may sometimes be unable to warn you about something being invalid HTML, but it shouldn't happen that you *get* invalid HTML from valid-looking source.

if you like those things, maybe give luxscript a try. worst case, you won't lose anything.
