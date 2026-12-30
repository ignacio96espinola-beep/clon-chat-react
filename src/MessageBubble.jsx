function MessageBubble({ mensaje }) {
  return (
    <div className={`mensaje ${mensaje.autor}`}>
      {mensaje.texto}
    </div>
  );
}

export default MessageBubble;