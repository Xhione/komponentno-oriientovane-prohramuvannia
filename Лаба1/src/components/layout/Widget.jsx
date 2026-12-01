// Універсальна "рамка" віджета: заголовок + довільний вміст (композиція через children).
function Widget({ title, wide = false, className = '', children }) {
  const classes = ['widget', wide && 'widget--wide', className].filter(Boolean).join(' ');

  return (
    <section className={classes}>
      {title && <h2 className="widget__title">{title}</h2>}
      {children}
    </section>
  );
}

export default Widget;
