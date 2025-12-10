const addNumbers = (first, second) => {
  return first + second;
}

if (typeof module !== 'undefined') {
  module.exports = {
    addNumbers
  }
}

document.querySelector('#shoot').addEventListener('input', (e) => {
  let length = e.target.value;
  document.querySelector('#rotator').style.transform = `translateX(${length}px)`;
})