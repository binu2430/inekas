import { useState } from 'react'
import styles from '../styles/Home.module.css'

const PaymentButton = ({ totalPrice, photoCount }) => {
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = () => {
    if (photoCount === 0) {
      alert('Please upload at least one photo')
      return
    }

    setIsProcessing(true)
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false)
      alert(`Payment successful! Order total: AED ${totalPrice.toFixed(2)}`)
    }, 2000)
  }

  return (
    <button
      className={styles.paymentButton}
      onClick={handlePayment}
      disabled={isProcessing || photoCount === 0}
    >
      {isProcessing ? 'Processing...' : `Pay Now - AED ${totalPrice.toFixed(2)}`}
    </button>
  )
}

export default PaymentButton