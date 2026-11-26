import Lux from "luxscript";



export class LoggerTraverser extends Lux.Traverser<string[]> {
	constructor() {
		super([], "normal");
	}

	run: Lux.TraverserCallback = ({ at, when }) => {
		this.state = [...this.state, `event fired ${when ?? "at"} ${at}`];
	};
}
