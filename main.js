// 1-chi masala: Map
Array.prototype.myMap = function(callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }
  return result;
};
// Map misoli:
const arr = [1, 2, 3, 4, 5, 6];
console.log("1-chi masala: myMap (x2):", arr.myMap(x => x * 2)); // [2,4,6,8,10,12]



// 2-chi masala: Filter
Array.prototype.myFilter = function(callback, thisArg) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (callback.call(thisArg, this[i], i, this)) {
        result.push(this[i]);
      }
    }
  }
  return result;
};
// Filter misoli:
console.log("2-chi masala: myFilter (juft):", arr.myFilter(x => x % 2 === 0)); // [2,4,6]




// 3-chi masala: Some
Array.prototype.mySome = function(callback, thisArg) {
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (callback.call(thisArg, this[i], i, this)) {
        return true;
      }
    }
  }
  return false;
};
// Some misoli:
console.log("3-chi masala: mySome (>4):", arr.mySome(x => x > 4)); // true








// 4-chi masala: Reduce
Array.prototype.myReduce = function(callback, initialValue) {
  if (typeof callback !== 'function') {
    throw new TypeError(callback + ' is not a function');
  }
  let i = 0;
  let acc;
  const len = this.length;
  if (arguments.length > 1) {
    acc = initialValue;
  } else {
    while (i < len && !(i in this)) i++;
    if (i >= len) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
    acc = this[i++];
  }
  for (; i < len; i++) {
    if (i in this) {
      acc = callback(acc, this[i], i, this);
    }
  }
  return acc;
};
// Reduce misoli:
console.log("4-chi masala: myReduce (yig'indi):", arr.myReduce((acc, x) => acc + x, 0)); // 21








// 5-chi masala: Every
Array.prototype.myEvery = function(callback, thisArg) {
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (!callback.call(thisArg, this[i], i, this)) {
        return false;
      }
    }
  }
  return true;
};
// Every misoli:
console.log("5-chi masala: myEvery (<10):", arr.myEvery(x => x < 10)); // true




// 6-chi masala: Find
Array.prototype.myFind = function(callback, thisArg) {
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      if (callback.call(thisArg, this[i], i, this)) {
        return this[i];
      }
    }
  }
  return undefined;
};
// Find misoli:
console.log("6-chi masala: myFind (==3):", arr.myFind(x => x === 3)); // 3// Ob'ektli arrayda ishlatish misollari
const users = [
  {id: 1, name: "Ali"},
  {id: 2, name: "Vali"},
  {id: 3, name: "Sami"},
];

// lanati map
console.log("users.myMap (name):", users.myMap(u => u.name)); // ["Ali", "Vali", "Sami"]
// Filter
console.log("users.myFilter (id>1):", users.myFilter(u => u.id > 1)); // [{id:2,name:"Vali"}, ...]
// Some
console.log("users.mySome (id==2):", users.mySome(u => u.id === 2)); // true
// Reduce
console.log("users.myReduce (id yig'indi):", users.myReduce((sum, u) => sum + u.id, 0)); // 6
// Every
console.log("users.myEvery (name bor):", users.myEvery(u => !!u.name)); // true
// Find
console.log("users.myFind (name==='Sami'):", users.myFind(u => u.name === "Sami")); // {id:3, name:"Sami"}