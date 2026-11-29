// Builds one element. Every piece of text goes in through textContent, so the browser
// treats it as words and never as markup. This one helper is why text from a user or
// from a lesson cannot add anything to the page.
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name === 'text') {
      node.textContent = value;
    } else {
      node.setAttribute(name, value);
    }
  }
  node.append(...children);
  return node;
}