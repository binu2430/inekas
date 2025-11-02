import { useCallback } from 'react'
import styles from '../styles/Home.module.css'

const PhotoUpload = ({ onPhotosUpload, maxPhotos, currentPhotosCount }) => {
  const handleFileChange = useCallback((event) => {
    const files = Array.from(event.target.files)
    const remainingSlots = maxPhotos - currentPhotosCount
    
    if (files.length > remainingSlots) {
      alert(`You can only upload ${remainingSlots} more photos. Maximum ${maxPhotos} photos allowed.`)
      return
    }

    const photoPromises = files.map(file => {
      return new Promise((resolve) => {
        const reader = new FileReader()
        reader.onload = (e) => {
          resolve({
            id: Date.now() + Math.random(),
            file: file,
            preview: e.target.result,
            name: file.name,
            size: file.size
          })
        }
        reader.readAsDataURL(file)
      })
    })

    Promise.all(photoPromises).then(newPhotos => {
      // Get existing photos from parent component and combine with new ones
      onPhotosUpload((prevPhotos) => [...prevPhotos, ...newPhotos])
    })
    
    // Reset the file input so same file can be selected again
    event.target.value = ''
  }, [onPhotosUpload, maxPhotos, currentPhotosCount])

  const remainingPhotos = maxPhotos - currentPhotosCount

  return (
    <div className={styles.uploadContainer}>
      <h2>Upload Your Photos</h2>
      <p className={styles.uploadInfo}>
        You can upload up to {maxPhotos} photos. {remainingPhotos} remaining.
      </p>
      
      <label className={styles.uploadButton}>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          disabled={remainingPhotos === 0}
          style={{ display: 'none' }}
        />
        <span>Choose Photos</span>
      </label>
      
      {remainingPhotos === 0 && (
        <p className={styles.maxReached}>Maximum photos reached</p>
      )}
    </div>
  )
}

export default PhotoUpload