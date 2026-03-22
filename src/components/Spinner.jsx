const Spinner = ({ text = 'Chargement...' }) => (
  <div className="loading-page">
    <div className="spinner" />
    <p>{text}</p>
  </div>
)

export default Spinner