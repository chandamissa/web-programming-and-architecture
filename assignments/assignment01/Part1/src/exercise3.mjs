"use strict"

export function partitionBy(array, predicate) {
	return array.reduce((acc, elem) => {
		if(predicate(elem))
			acc[0].push(elem);
		else {
			acc[1].push(elem);
		}
		return acc;
	}, [[], []]);
}
