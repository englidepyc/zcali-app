interface InputString {
  input_string : string
}

function NomeGeorgiano({input_string} : InputString) {
  return  (
  <div
        className="nome-georgiano-wrapper"
        style={{
          display: 'inline-block',
          marginTop: 12,
          padding: '12px 22px',
          background: 'linear-gradient(90deg, #fff9c4, #ffe082)',
          borderRadius: 12,
          boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
          fontSize: 36,
          fontWeight: 800,
          letterSpacing: 1,
          textTransform: 'uppercase',
          transition: 'transform 150ms ease, box-shadow 150ms ease'
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        {input_string}
      </div>);
}

export default NomeGeorgiano
