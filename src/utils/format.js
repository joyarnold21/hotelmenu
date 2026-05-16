export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(value);
}

export function createStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating - fullStars >= 0.5;
  const stars = [];
  for (let i = 0; i < 5; i += 1) {
    if (i < fullStars) stars.push('★');
    else if (i === fullStars && halfStar) stars.push('☆');
    else stars.push('☆');
  }
  return stars.join(' ');
}
