import { faker } from '@faker-js/faker';

export const getTestData = (length) => ({
// [
//   'strictly whispered thunderbolt',
//      ...
//   'stealthily enraged label'
// ]
    phrases: Array.from({length}).map(() => `${faker.word.adverb()} ${faker.word.adjective()} ${faker.word.noun()}`), 
// [
//   'Cleta Robin Pouros',
//      ...
//   'Elizabeth Micah Fisher'
// ]
    fullNames: Array.from({length}).map(() => `${faker.person.firstName()} ${faker.person.middleName()} ${faker.person.lastName()}`),
// 'immediately intrigue rigidly um preside whitewash blah ack a recompense cautiously gulp ack widow packaging blah white accessorise mild...'
    words: faker.word.words(40),
// 'charlatan misreport concerning once bump however provider terraform ha boohoo knowledgeably sweetly darling #yowza #mechanic #mmm inferior creator...'
    withHashTags: faker.word.words(40).split(' ').map(w => faker.datatype.boolean({probability: 0.1}) ? '#' + w : w).join(' '),
//
    people: Array.from({length}).map(() => ({
        name: faker.person.fullName(),
        sex: faker.person.sex(),
        age: faker.number.int({min: 1, max: 99}),
        bio: faker.person.bio(),
    })), // .map(toQueryString),
});