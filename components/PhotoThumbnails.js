import styles from '../styles/Home.module.css'

const PhotoThumbnails = ({ photos, onRemovePhoto }) => {
  return (
    <div className={styles.thumbnailsContainer}>
      <h3>Selected Photos ({photos.length})</h3>
      <div className={styles.thumbnailsGrid}>
        {photos.map((photo, index) => (
          <div key={photo.id} className={styles.thumbnailWrapper}>
            <img
              src={photo.preview}
              alt={`Uploaded ${index + 1}`}
              className={styles.thumbnail}
            />
            <button
              className={styles.removeButton}
              onClick={() => onRemovePhoto(index)}
              aria-label="Remove photo"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PhotoThumbnails