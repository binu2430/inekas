import { useState } from 'react'
import Head from 'next/head'
import styles from '../styles/Home.module.css'
import PhotoUpload from '../components/PhotoUpload'
import PhotoThumbnails from '../components/PhotoThumbnails'
import PrintSizeSelector from '../components/PrintSizeSelector'
import PaymentButton from '../components/PaymentButton'

export default function Home() {
  const [photos, setPhotos] = useState([])
  const [selectedSize, setSelectedSize] = useState('4x6')
  const [totalPrice, setTotalPrice] = useState(0)

  const priceMap = {
    '4x6': 1.5,
    '5x7': 3,
    '8x10': 5
  }

  const calculateTotalPrice = (photoCount, size) => {
    return photoCount * priceMap[size]
  }

  const handlePhotosUpload = (newPhotos) => {
    // If newPhotos is a function (from the callback), use it
    // Otherwise, treat it as the new photos array
    if (typeof newPhotos === 'function') {
      setPhotos(prevPhotos => {
        const updatedPhotos = newPhotos(prevPhotos)
        setTotalPrice(calculateTotalPrice(updatedPhotos.length, selectedSize))
        return updatedPhotos
      })
    } else {
      setPhotos(newPhotos)
      setTotalPrice(calculateTotalPrice(newPhotos.length, selectedSize))
    }
  }

  const handleSizeChange = (size) => {
    setSelectedSize(size)
    setTotalPrice(calculateTotalPrice(photos.length, size))
  }

  const handleRemovePhoto = (index) => {
    const newPhotos = photos.filter((_, i) => i !== index)
    setPhotos(newPhotos)
    setTotalPrice(calculateTotalPrice(newPhotos.length, selectedSize))
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Photo Printing Service</title>
        <meta name="description" content="Print your photos online" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Photo Printing Service</h1>
        
        <div className={styles.content}>
          <div className={styles.uploadSection}>
            <PhotoUpload 
              onPhotosUpload={handlePhotosUpload} 
              maxPhotos={5}
              currentPhotosCount={photos.length}
            />
          </div>

          {photos.length > 0 && (
            <>
              <div className={styles.thumbnailsSection}>
                <PhotoThumbnails 
                  photos={photos} 
                  onRemovePhoto={handleRemovePhoto}
                />
              </div>

              <div className={styles.controlsSection}>
                <PrintSizeSelector 
                  selectedSize={selectedSize}
                  onSizeChange={handleSizeChange}
                  priceMap={priceMap}
                />
                
                <div className={styles.totalSection}>
                  <h3>Total: AED {totalPrice.toFixed(2)}</h3>
                  <p>{photos.length} photos × {selectedSize}</p>
                </div>

                <PaymentButton 
                  totalPrice={totalPrice}
                  photoCount={photos.length}
                />
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}