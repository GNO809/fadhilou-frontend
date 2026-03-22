import { useState } from 'react'
import { FiUpload, FiX, FiImage } from 'react-icons/fi'
import api from '../api/axios'
import { useToast } from './Toast'

const ImageUpload = ({ value, onChange, label = 'Photo principale' }) => {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview]     = useState(
    value ? `http://localhost:8000/storage/${value}` : null
  )
  const { success, error } = useToast()

  const handleFile = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Aperçu local immédiat
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target.result)
    reader.readAsDataURL(file)

    // Upload vers Laravel
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('image', file)

      const res = await api.post('/upload/image', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      onChange(res.data.path)
      success('Image uploadée avec succès !')
    } catch (err) {
      error('Erreur lors de l\'upload — max 2MB')
      setPreview(null)
    } finally {
      setUploading(false)
    }
  }

  const handleRemove = () => {
    setPreview(null)
    onChange(null)
  }

  return (
    <div>
      <label style={{
        display: 'block',
        fontSize: '14px',
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: '8px',
      }}>
        {label}
      </label>

      {preview ? (
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <img
            src={preview}
            alt="Aperçu"
            style={{
              width: '160px',
              height: '160px',
              objectFit: 'cover',
              borderRadius: '12px',
              border: '2px solid #E91E8C',
            }}
          />
          <button
            type="button"
            onClick={handleRemove}
            style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FiX size={12} />
          </button>
        </div>
      ) : (
        <label style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '160px',
          height: '160px',
          borderRadius: '12px',
          border: '2px dashed #E91E8C',
          backgroundColor: '#FDF0F7',
          cursor: uploading ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s',
          gap: '8px',
        }}>
          {uploading ? (
            <div className="spinner" style={{ width: '28px', height: '28px' }} />
          ) : (
            <>
              <FiUpload size={24} color="#E91E8C" />
              <span style={{
                fontSize: '12px',
                color: '#E91E8C',
                fontWeight: '600',
                textAlign: 'center',
              }}>
                Cliquer pour<br />uploader
              </span>
              <span style={{ fontSize: '11px', color: '#9CA3AF' }}>
                JPG, PNG, WEBP
              </span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            style={{ display: 'none' }}
            disabled={uploading}
          />
        </label>
      )}
    </div>
  )
}

export default ImageUpload