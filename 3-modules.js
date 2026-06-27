//modules

const name = require('./4-names')

const sayHi = require('./5-utils')

const data = require('./6-alternative-flavour')
console.log(data)
// console.log(data.singlePerson)
// console.log(data.items[1])

require('./7-mind-grenade')

sayHi('joe')
sayHi(name.john)
sayHi(name.peter)
