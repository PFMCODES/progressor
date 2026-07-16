import Progressor from "../esm/index.mjs";

const i = new Progressor();

i.mark(67);
i.increment(2);
console.log(i.get());