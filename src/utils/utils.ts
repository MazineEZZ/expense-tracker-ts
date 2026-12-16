function formatMoney(amount: number): string {
  return Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
  }).format(amount);
}

function capitalize(strng: string): string {
  return strng[0].toUpperCase() + strng.slice(1).toLowerCase();
}

function capitalizeStatic(strng: string): string {
  return strng[0].toUpperCase() + strng.slice(1);
}

export { formatMoney, capitalize, capitalizeStatic };
