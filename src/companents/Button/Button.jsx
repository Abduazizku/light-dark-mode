
const Button = ({ title, onClick, dark }) => {
  const buttonStyle = {
    backgroundColor: dark ? 'white' : 'black',
    color: dark ? 'black' : 'white',
    border: '2px solid',
    borderColor: dark ? 'black' : 'white',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {title ?? 'Button'}
    </button>
  );
};

export default Button;
