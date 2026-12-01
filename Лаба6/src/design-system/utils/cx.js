// Склеює CSS-класи, відкидаючи falsy-значення: cx('a', cond && 'b') → 'a b'.
export const cx = (...classes) => classes.filter(Boolean).join(' ');
