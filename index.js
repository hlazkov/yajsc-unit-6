// import { toQueryString } from './queryHelpers';
import { getTestData } from './testData.js';

const testData = getTestData(10);
// ________________________________________________________________________________________________________________________________________________________________

/*
Arrays top:
    filter
    includes vs find vs some
    map
    reduce
    forEach

String top:
    split('/')
    includes
    slice
    replace
    to..Case

Tasks:
 - sentence to const name: the most powerful thing => theMostPowerfulThing

 - initials("John Doe"); // "J.D."

 - wordsStartingWith("big black bear Big Black Bear bites", "b"); // ["big", "black", "bear", "bites"]

[v]groupBy([{type:"a"}, {type:"b"}, {type:"a"}]"type"); // { a: [{type:"a"}, {type:"a"}], b: [{type:"b"}] }

 - mostFrequentChar("hello world"); // "l"

 - isAnagram("Listen", "Silent"); // true

 - extractHashtags("Hello #js world #coding"); // ["#js", "#coding"]

 - parseQuery("name=John&age=20&city=New%20York"); // { name: "John", age: "20", city: "New York" }
*/

//  - isAnagram("Listen", "Silent"); // true
const isAnagram = (word1, word2) => {
    const chars1 = word1.split('').map(c => c.toLowerCase()).sort(); // ['l', 'i', 's', 't', 'e', 'n']
    const chars2 = word2.split('').map(c => c.toLowerCase()).sort(); // ['s', 'i', 'l', ...]
    return chars1.join('') === chars2.join('');
}
console.log(isAnagram("Listen", "Silent"));

// sort чи змінює ( Змінює скотиняка)
console.log(JSON.stringify(testData.people.map(p => p.age)));
const ageSorted = testData.people.sort((p1, p2) => p1.age > p2.age ? -1 : 1);
console.log(JSON.stringify(testData.people.map(p => p.age)));

// console.log(JSON.stringify(testData.withHashTags));
// console.log('______________________________');
const withoutHashTags = testData.withHashTags.replaceAll('#', '');

const groupBy = (arr, keyName) => {
    const result = {};
    arr.reduce((acc, p) => {
        if (Object.keys(acc).includes(p[keyName]))
            acc[p[keyName]].push(p);
        else {
            const currentKeyName = p[keyName];
            Object.assign(acc, {[currentKeyName]: [p] });
        }
        
        return acc;
    }, result)

    return result;
}
// console.log(JSON.stringify(testData.people));
// console.log('______________________________');
// const test = groupBy(testData.people, 'sex');
// console.log(JSON.stringify(test.male));
// console.log(JSON.stringify(test.female));


testData.phrases
    .map((p) => {
        const length = p.length;
        const first = p[0].toUpperCase();
        const last = p[length - 1].toUpperCase();
        return first + p.slice(1, length - 1) + last;
    })
    .forEach((p) => console.log(p));

/**
 * Capitalize fist and last..
 * @param {*} testData 
 * @returns 
 */
const myCapitalizerFOrFIrstAndLastLetter = (testData) => 
testData.phrases
    .map((p) => p.slice(0, 1).toUpperCase() + p.slice(1, -2) + p.slice(-1).toUpperCase())
    .forEach((p) => console.log(p));