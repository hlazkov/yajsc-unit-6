// import { toQueryString } from './queryHelpers';
import { getTestData } from './testData.js';

const testData = getTestData(100);
// ________________________________________________________________________________________________________________________________________________________________


/*
Робота з об'єктами в масиві 
Приклади мап
пояснити більше як працює filter()
*/

/*
1. Методи String-ів:
• indexOf()
• includes()
• trim() - не змінює основну строку, а повертає нову
• toUpper/LowerCase - не змінює основну строку, а повертає нову
• split()
• replace() - не змінює основну строку, а повертає нову
2. Методи Array-ів:
• isArray
• concat() - повертає новий масив не змінивши основний (показати [...arr1, ...arr2] )
• join()
• push() - не повертає масив, а повертає змінену довжину існуючого (змінює основний масив)
• reverse()
• forEach
• map
• filrer
• reduce - просто показати простий приклад в кінці
*/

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

 - groupBy([{type:"a"}, {type:"b"}, {type:"a"}], "type"); // { a: [{type:"a"}, {type:"a"}], b: [{type:"b"}] }

 - mostFrequentChar("hello world"); // "l"

 - isAnagram("Listen", "Silent"); // true

 - extractHashtags("Hello #js world #coding"); // ["#js", "#coding"]

 - parseQuery("name=John&age=20&city=New%20York"); // { name: "John", age: "20", city: "New York" }
*/

//_______String:___________________________________________________________________________________________________________________________________
// const googleSheetURL = 'https://docs.google.com/spreadsheets/d/1y4YyodEQMbB8BlgwPTYuUS61yokl3y6tPRtHwS49bhw/edit?gid=1952960991#gid=1952960991';
// const splitResult = googleSheetURL.split('?');
// const url = splitResult[0];
// const query = splitResult[1];
// console.log('URL + query: ', url, query);

// const includesResult = googleSheetURL.includes('.com');
// console.log('includesResult', includesResult);

// console.log('full: ', testData.words);
// console.log('sliced:', testData.words.slice(10));

// console.log('Replaced: ', googleSheetURL.replaceAll('/', '\\'));

// console.log('Lowercased: ', googleSheetURL.toLowerCase());

// Arrays top:
//     filter
//     includes vs find vs some
//     map
//     reduce
//     forEach

const peopleWIthMiddleName = testData.people.filter(person => person.name.split(' ').length === 3);

const copied = [...peopleWIthMiddleName];

const changedPeopleArr = peopleWIthMiddleName.map(person => {
    let isMedicalDoctor = false;
    if (person.name.includes('MD')) {
        isMedicalDoctor = true;
    }
    return {
        ...person,
        isMedicalDoctor: isMedicalDoctor,
    };
});

const someDoctor = changedPeopleArr.find(person => {
    return person.isMedicalDoctor === true;
})
console.log('With MD: ', changedPeopleArr.filter(person => {
    return person.isMedicalDoctor === true;
}));
console.log('[INCLUDES] MD: ', changedPeopleArr.includes(someDoctor));
console.log('[FIND] MD: ', changedPeopleArr.find(person => {
    return person.isMedicalDoctor === true;
}));
console.log('[SOME] MD: ', changedPeopleArr.some(person => {
    return person.isMedicalDoctor === true;
}));

const wordsSplitted = testData.withHashTags.split(' '); // Array<string>

const wordsStartingWithHashTag = wordsSplitted.filter(word => word.startsWith('#')) // Array<string>

const stringWithHashTagsGathered1 = wordsStartingWithHashTag.reduce((previousValue, currentValue, currentIndex, array) => {
    return previousValue + currentValue + ' ';
}, 'Our hash tags: '); // string

const stringWithHashTagsGathered2 = 'Our hash tags: ' + wordsStartingWithHashTag.join(' '); // word1 + ' ' + word2 + .....

const stringWithHashTagsGathered3 = 'Our hash tags: ' + wordsStartingWithHashTag
    .map(word => word.slice(1))
    .join(' ');

let stringWithHashTagsGathered4 = 'Our hash tags:';

for (const word of wordsStartingWithHashTag) {
    stringWithHashTagsGathered4 += ' ' + word.slice(1);
}


console.log('reduceResult1: ', stringWithHashTagsGathered1);

console.log('reduceResult2: ', stringWithHashTagsGathered2);

console.log('reduceResult3: ', stringWithHashTagsGathered3);

console.log('reduceResult4: ', stringWithHashTagsGathered4);

console.log('_____________________________________________________________________________');

// isAnagram("Listen", "Silent"); // true

function isAnagram(word, test) {
    const wordLetters = word.toLowerCase().split(''); // 'Listen' => ['l', 'i', 's'...]
    const testLetters = test.toLowerCase().split(''); // 'Listen' => ['s', 'i', 'l'...]

    const letterSet1 = wordLetters.sort().join('');
    const letterSet2 = testLetters.sort().join('');
    
    return letterSet1 === letterSet2;
}

console.log('isAnagram("Listenn", "Silent"): ', isAnagram("Listen", "Silent"));