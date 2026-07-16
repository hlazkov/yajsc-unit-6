// import { toQueryString } from './queryHelpers';
import { getTestData } from './testData.js';

const testData = getTestData(10);
// ________________________________________________________________________________________________________________________________________________________________
const myObj = {
    slice: () => console.log('I\'m a method'),
};
const myArr = ['string', 1, true];
const myStr = '';

myObj.slice();
myArr.slice('');
myStr.slice('');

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
    to..Case // toLowerCase / toUpperCase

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
console.log(testData);

const filterTest = testData.phrases.filter((phrase) => {
    return phrase.length > 25;
});

const engineer = testData.people.find(person => {
    return person.bio.includes('engineer');
});
// console.log(engineer);

const peopleNames = testData.fullNames.map(fullName => {
    const splitted = fullName.split(' '); // ['Jerome','Ryan','Kertzmann']
    return {
        firstName: splitted[0],
        midlleName: splitted[1],
        lastName: splitted[2],
    };
});
// console.log(peopleNames);

peopleNames.forEach(fullName => {
    // console.log(`My name is ${fullName.firstName}, :)`);
});

const bioReduced = testData.people.reduce((acc, person) => {

    const thisPersonsBio = person.bio.replaceAll(',', '').split(' ');

    let hobbies = '';
    thisPersonsBio.forEach(el => {

        if (!acc.includes(el)){
            hobbies = hobbies + el + ' ';
        } else console.log('We already have this ' + el);

    });

    return acc + hobbies;
}, 'I con do stuff like ');

console.log(bioReduced);

const age = testData.people.reduce((acc, person) => {
    return Number(acc) + Number(person.age);
}, '0');

console.log(age);

const myAngelina = 'Angelina Royal Metz';

// const everySymbolArray = myAngelina.split('');
// everySymbolArray.forEach((s, i) => console.log(`${i}: ${s}`));

console.log(myAngelina.toUpperCase());
console.log(myAngelina.toLowerCase());

// isAnagram("Listen", "Silent"); // true

const isAnagram = (word1, word2) => {
    const w1 = word1.toLowerCase().split(''); // l, i, s, t, e, n
    const w2 = word2.toLowerCase().split(''); // s, i, l, e, n, t
    const w1sorted = w1.sort().join('');
    const w2sorted = w2.sort().join('');
    return w1sorted === w2sorted;
}
console.log(`my result = ${isAnagram("Listen", "Silent")}`);
