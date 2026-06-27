const { log } = require('console')
const _ = require('lodash')

const items = [1, [2, [3, [4]]]]
const newItems = _.flattenDeep(items)
console.log(newItems)

const numbers = [1, 2, 3, 4, 5, 5, 4]
const newNumbers = _.uniq(numbers)
console.log(newNumbers)

const even = _.filter(numbers, n => n % 2 === 0)
console.log(_.uniq(even))

console.log('hello world')
