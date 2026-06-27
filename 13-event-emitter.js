const EventEmitter = require('events')

const customEmitter = new EventEmitter()

//“Whenever an event named response is emitted, run this function.”

customEmitter.on('response', (name, age) => {
  console.log(`data received user ${name} with age ${age}`)
})

customEmitter.on('response', () => {
  console.log('some other logic here')
})

//This triggers all .on('response') listeners.

// customEmitter.emit('response')
customEmitter.emit('response', 'john', 34)

// 1.Multiple listeners-> can be added
// 2.Order matters -> first added listener will be executed first  ,first listen the event and then execute
// 3. One event can have multiple listeners
