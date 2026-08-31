export function nub   (them             )      {
	return [...new Set(them)];
}


export async function promiseReduce      (
	them                ,
	f                                       ,
	initial            ,
)             {
	let state = await initial;
	for (const it of them) {
		state = await f(state, it);
	}
	return state;
}
