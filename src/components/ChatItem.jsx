function ChatItem({ chat, activo, onSeleccionar }) {
  return (
    <button
      className={`chat-item ${activo ? 'activo' : ''}`}
      onClick={() => onSeleccionar(chat.id)}
    >
      <span className="avatar">{chat.avatar}</span>

      <span className="datos-chat">
        <strong>{chat.nombre}</strong>
        <small>{chat.estado}</small>
      </span>
    </button>
  );
}

export default ChatItem;