// Small fills for features older browsers lack. Loaded before anything else so that a visitor
// on an out-of-date Mac or phone gets the site rather than a blank page.
// pdf.js (legacy build) brings its own fills for what it needs; these cover our code.

if (typeof Promise.withResolvers !== 'function') {
  Promise.withResolvers = function withResolvers() {
    let resolve;
    let reject;
    const promise = new this((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };
}

if (typeof Array.prototype.at !== 'function') {
  Array.prototype.at = function at(index) {
    const i = Math.trunc(index) || 0;
    const k = i < 0 ? this.length + i : i;
    return k >= 0 && k < this.length ? this[k] : undefined;
  };
}

if (typeof Object.hasOwn !== 'function') {
  Object.hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(Object(object), key);
}

if (typeof Element !== 'undefined' && typeof Element.prototype.replaceChildren !== 'function') {
  Element.prototype.replaceChildren = function replaceChildren(...nodes) {
    while (this.lastChild) this.removeChild(this.lastChild);
    this.append(...nodes);
  };
}
