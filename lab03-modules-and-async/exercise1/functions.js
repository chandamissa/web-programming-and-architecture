export function filter(array, predicate) {
    let result = [];
    for (const element of array) {
        if (predicate(element)) 
            result.push(element);
    }
    console.log(result);
    return result;
}

export function map(array, transformation) {
    let result = [];
    for (const element of array) {
        result.push(transformation(element));
    }
    console.log(result);
    return result;
}
