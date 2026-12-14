function createDOMElement<K extends keyof HTMLElementTagNameMap>({
  kind,
  classes = [],
  type = "",
  text = "",
  id = "",
}: {
  kind: K;
  classes?: string[];
  type?: string;
  text?: string;
  id?: string;
}): HTMLElement {
  const element = document.createElement(kind);

  if (type) element.setAttribute("type", type);
  if (classes.length !== 0) element.classList.add(...classes);
  if (text) element.textContent = text;
  if (id) element.id = id;

  return element;
}

function formatMoney(amount: number): string {
  return Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
  }).format(amount);
}

function capitalize(strng: string) {
  return strng[0].toUpperCase() + strng.slice(1).toLowerCase();
}

export { createDOMElement, formatMoney, capitalize };
