//modules

const name = require('./4-names')

const sayHi = require('./5-utils')

const data = require('./6-alternative-flavour')
console.log(data)

require('./7-mind-grenade')

sayHi('joe')
sayHi(name.john)
sayHi(name.peter)
