const definePropertyByteLength = object => {
  Object.defineProperty(object, 'byteLength', {
    get() {
      return this.value.byteLength
    }
  })
}

const definePropertyLength = object => {
  Object.defineProperty(object, 'length', {
    get() {
      return Object.keys(object).length
    }
  })
}

const definePropertyMaxByteLength = object => {
  Object.defineProperty(object, 'maxByteLength', {
    get() {
      return this.value.maxByteLength
    }
  })
}

const definePropertyMinByteLength = object => {
  Object.defineProperty(object, 'minByteLength', {
    configurable: false,
    enumerable: true,
    value: undefined,
    writable: true
  })
}

export default definePropertyLength
export {
  definePropertyByteLength,
  definePropertyMaxByteLength,
  definePropertyMinByteLength
}
