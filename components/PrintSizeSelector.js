import styles from '../styles/Home.module.css'

const PrintSizeSelector = ({ selectedSize, onSizeChange, priceMap }) => {
  const sizes = [
    { value: '4x6', label: '4×6 inches', price: priceMap['4x6'] },
    { value: '5x7', label: '5×7 inches', price: priceMap['5x7'] },
    { value: '8x10', label: '8×10 inches', price: priceMap['8x10'] }
  ]

  return (
    <div className={styles.sizeSelector}>
      <h3>Select Print Size</h3>
      <div className={styles.sizeOptions}>
        {sizes.map((size) => (
          <label key={size.value} className={styles.sizeOption}>
            <input
              type="radio"
              name="printSize"
              value={size.value}
              checked={selectedSize === size.value}
              onChange={() => onSizeChange(size.value)}
            />
            <span className={styles.sizeLabel}>
              {size.label} - AED {size.price.toFixed(2)}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}

export default PrintSizeSelector