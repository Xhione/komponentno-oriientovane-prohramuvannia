import { cx } from '../../utils/cx.js';
import './Grid.css';

/**
 * Примітив розкладки (layout). Прибирає потребу в "магічних" відступах у застосунку.
 * @param direction    'auto' (адаптивна сітка) | 'row' | 'column'
 * @param minItemWidth 'sm' | 'md' | 'lg' — мінімальна ширина колонки для direction="auto"
 * @param gap          крок шкали відступів: '1' | '2' | '3' | '4' | '6' | '8'
 * @param align        'start' | 'center' | 'end' | 'stretch'
 * @param justify      'start' | 'center' | 'end' | 'between'
 * @param fullWidth    розтягнути на всю ширину батьківської Grid-сітки
 */
function Grid({
  direction = 'auto',
  minItemWidth = 'md',
  gap = '4',
  align,
  justify,
  fullWidth = false,
  as: Component = 'div',
  className,
  children,
  ...rest
}) {
  return (
    <Component
      className={cx(
        'ds-grid',
        `ds-grid--${direction}`,
        direction === 'auto' && `ds-grid--min-${minItemWidth}`,
        `ds-grid--gap-${gap}`,
        align && `ds-grid--align-${align}`,
        justify && `ds-grid--justify-${justify}`,
        fullWidth && 'ds-span-full',
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

export default Grid;
