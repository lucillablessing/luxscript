import Lux, { $, forward } from "@lux/luxscript";



export const
b:      Lux.Component = (_, lux) => $("b",      ...forward(lux)),
body:   Lux.Component = (_, lux) => $("body",   ...forward(lux)),
br:     Lux.Component = (_, lux) => $("br",     ...forward(lux)),
div:    Lux.Component = (_, lux) => $("div",    ...forward(lux)),
h1:     Lux.Component = (_, lux) => $("h1",     ...forward(lux)),
html:   Lux.Component = (_, lux) => $("html",   ...forward(lux)),
i:      Lux.Component = (_, lux) => $("i",      ...forward(lux)),
input:  Lux.Component = (_, lux) => $("input",  ...forward(lux)),
myH1:   Lux.Component = (_, lux) => $("my-h1",  ...forward(lux)),
output: Lux.Component = (_, lux) => $("output", ...forward(lux)),
p:      Lux.Component = (_, lux) => $("p",      ...forward(lux));
